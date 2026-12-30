import { looksLikeComfyPromptGraph, resolveLinkedScalar } from "./comfyWorkflowParser.js";

type RecordData = Record<string, any>;

function graphFrom(value: any): RecordData | null {
    try {
        const graph = typeof value === "string" ? JSON.parse(value) : value;
        return looksLikeComfyPromptGraph(graph) ? graph : null;
    } catch {
        return null;
    }
}

// Cached geninfo may predate support for expanded subgraph IDs. Recover only
// literal strings wired to the selected sampler, never arbitrary node text.
function conditioningText(graph: RecordData, link: unknown): string | undefined {
    if (!Array.isArray(link) || link[1] !== 0) return;
    const encoder = graph[link[0]];
    if (encoder?.class_type !== "CLIPTextEncode") return;
    const text = encoder.inputs?.text;
    if (!Array.isArray(text) || text[1] !== 0) return;
    const source = graph[text[0]];
    if (!["PrimitiveString", "PrimitiveStringMultiline"].includes(source?.class_type)) return;
    const value = source.inputs?.value;
    return typeof value === "string" ? value.trim() : undefined;
}

function enabled(value: unknown) {
    return !/^(off|false|disabled|0)$/i.test(String(value));
}

// Follow the saved output, since a prompt can include multiple independent renders.
export function applyPromptModels(metadata: RecordData, asset: RecordData) {
    const graph = graphFrom(asset.prompt) ?? graphFrom(asset.metadata_raw?.prompt) ??
        graphFrom(asset.workflow?.prompt) ?? graphFrom(asset.metadata?.prompt);
    if (!graph || metadata.is_override) return;
    const output = String(asset.source_node_id ?? "");
    const saves = Object.keys(graph).filter(id => /^(SaveImage|SaveAnimatedWEBP|SaveVideo|VHS_VideoCombine)$/i.test(graph[id]?.class_type));
    const root = graph[output]?.inputs ? output : saves.length === 1 ? saves[0] : null;
    if (!root && (saves.length > 1 || asset.geninfo?.models || asset.geninfo?.loras ||
        asset.metadata_raw?.geninfo?.models || asset.metadata_raw?.geninfo?.loras)) return;
    const pending = root ? [root] : Object.keys(graph);
    const seen = new Set<string>();
    const models: RecordData = {};
    const clips = new Set<string>();
    const loras: RecordData[] = [];
    let positive: string | undefined;
    let negative: string | undefined;
    let hasLoraSlots = false;
    function addLora(name: any, model: any, clip: any, active: any) {
        hasLoraSlots = true;
        if (!enabled(active) || typeof name !== "string" || !name.trim() || /^none$/i.test(name.trim())) return;
        loras.push({
            name,
            strength_model: Array.isArray(model) ? undefined : model,
            strength_clip: Array.isArray(clip) ? undefined : clip,
        });
    }
    // Visit the nearest pass first, before traversing earlier latent stages.
    for (const id of pending) {
        if (seen.has(id)) continue;
        seen.add(id);
        const node = graph[id];
        const inputs = node?.inputs;
        if (!inputs || node.mode === 2 || node.mode === 4) continue;
        const type = String(node.class_type || "").toLowerCase();
        if (root && (type === "ksampler" || type === "ksampleradvanced" || type === "cfgguider")) {
            positive ||= conditioningText(graph, inputs.positive);
            negative ||= conditioningText(graph, inputs.negative);
        }
        if (type.includes("switch") && "on_true" in inputs && "on_false" in inputs) {
            const selected = resolveLinkedScalar(inputs.switch, graph);
            if (selected == null) return;
            const branch = selected ? inputs.on_true : inputs.on_false;
            if (Array.isArray(branch)) pending.push(String(branch[0]));
            continue;
        }
        for (const [key, value] of Object.entries(inputs)) {
            if (Array.isArray(value) && value.length === 2 && graph[value[0]]?.inputs) {
                pending.push(String(value[0]));
            }
            if (typeof value === "string" && value.trim()) {
                if (/^(clip_name_?\d*|text_encoder_name)$/.test(key)) clips.add(value);
                if (key === "vae_name") models.vae ??= value;
                if (key === "unet_name" || key === "diffusion_model") models.unet ??= value;
                if (/upscal|steppe/.test(type) && /^(model_name|upscale_model|model)$/.test(key)) models.upscaler ??= value;
            }
            if (!type.includes("lora")) continue;
            const slot = /^lora_name_(\d+)$/.exec(key)?.[1];
            if (slot) {
                addLora(value, inputs[`model_weight_${slot}`] ?? inputs[`strength_model_${slot}`],
                    inputs[`clip_weight_${slot}`] ?? inputs[`strength_clip_${slot}`], inputs[`switch_${slot}`]);
            } else if (/^lora_?\d+$/i.test(key) && value && typeof value === "object" && "lora" in value) {
                const item = value as RecordData;
                addLora(item.lora, item.strength, item.strengthTwo ?? item.strength, item.on);
            }
        }
        if (type.includes("lora") && (inputs.lora_name || typeof inputs.lora === "string")) {
            addLora(inputs.lora_name ?? inputs.lora, inputs.strength_model ?? inputs.strength ??
                inputs.model_weight ?? inputs.weight ?? inputs.lora_strength,
                inputs.strength_clip ?? inputs.clip_weight, inputs.enabled ?? inputs.switch);
        }
    }
    if (positive && (!metadata.prompt || graphFrom(metadata.prompt))) metadata.prompt = positive;
    if (negative && !metadata.negative_prompt && !metadata.negativePrompt) metadata.negative_prompt = negative;
    if (clips.size) models.clip = [...clips].map(name => name.split(/[\\/]/).pop()).join(" + ");
    if (metadata.models?.unet) delete models.unet;
    if (hasLoraSlots) metadata.loras = loras;
    if (hasLoraSlots || Object.keys(models).length) metadata.models = { ...metadata.models, ...models };
}
