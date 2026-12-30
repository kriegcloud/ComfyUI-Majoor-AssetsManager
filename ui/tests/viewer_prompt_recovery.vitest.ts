// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import { ensureViewerMetadataAsset } from "../features/viewer/genInfo.js";
import { buildGenerationSectionState } from "../vue/components/panel/sidebar/generationSectionState.js";

const graph = {
    "21": { class_type: "PrimitiveStringMultiline", inputs: { value: "forest at sunrise" } },
    "23__4": { class_type: "CLIPTextEncode", inputs: { text: ["21", 0] } },
    "23__10": { class_type: "KSampler", inputs: { positive: ["23__4", 0] } },
    "13": { class_type: "SaveImage", inputs: { images: ["23__10", 0] } },
};
const stale = {
    id: 4001, filename: "fixture.png", kind: "image", source: "custom", root_id: "library",
    subfolder: "examples", metadata_raw: { geninfo: { steps: { value: 8 } } },
};
const file = { ok: true, data: { prompt: graph, geninfo: { steps: { value: 42 } }, rating: 1 } };

describe("on-open PNG prompt recovery", () => {
    it("reads only the selected file after a partial index result and reuses the viewer cache", async () => {
        const getFileMetadataScoped = vi.fn(async () => file);
        const getAssetMetadata = vi.fn(async () => ({ ok: true, data: stale }));
        const open = () => ensureViewerMetadataAsset({ id: stale.id }, { getAssetMetadata, getFileMetadataScoped });
        const full: any = await open();
        expect(buildGenerationSectionState(full).positivePrompt).toBe("forest at sunrise");
        expect(full.metadata_raw.geninfo.steps.value).toBe(8);
        expect(full.rating).toBeUndefined();
        expect(stale.metadata_raw).not.toHaveProperty("prompt");
        await open();
        const edited = { ...stale, metadata_raw: { geninfo: { positive: { value: "updated scene", confidence: "override" } } } };
        const reopened: any = await ensureViewerMetadataAsset(edited, { getAssetMetadata, getFileMetadataScoped });
        expect(buildGenerationSectionState(reopened).positivePrompt).toBe("updated scene");
        expect(getFileMetadataScoped).toHaveBeenCalledTimes(1);
        expect(getFileMetadataScoped).toHaveBeenCalledWith(expect.objectContaining({
            type: "custom", root_id: "library", subfolder: "examples", filename: "fixture.png",
        }), {});
    });

    it("skips existing graphs, overrides, complete prompts and non-PNG media", async () => {
        const getFileMetadataScoped = vi.fn(async () => file);
        for (const [index, fields] of [
            { prompt: graph }, { geninfo: { positive: { value: "saved prompt" } } },
            { geninfo: { positive: { confidence: "override", value: "" } } },
            { metadata_raw: { geninfo: { engine: { mode: "override" } } } },
            { filename: "movie.mp4" },
        ].entries()) {
            await ensureViewerMetadataAsset({ ...stale, ...fields, id: 4010 + index }, { getFileMetadataScoped });
        }
        expect(getFileMetadataScoped).not.toHaveBeenCalled();
    });

    it("does not cache a cancelled read or mutate the grid entry", async () => {
        const asset = { ...stale, id: 4030, metadata_raw: { workflow: null } };
        const controller = new AbortController();
        const getFileMetadataScoped = vi.fn(async () => {
            controller.abort();
            return file;
        });
        await ensureViewerMetadataAsset(asset, { getFileMetadataScoped, signal: controller.signal });
        const full: any = await ensureViewerMetadataAsset(asset, { getFileMetadataScoped });
        expect(getFileMetadataScoped).toHaveBeenCalledTimes(2);
        expect(buildGenerationSectionState(full).positivePrompt).toBe("forest at sunrise");
        expect(asset.metadata_raw).toEqual({ workflow: null });
    });

    it("leaves the original entry intact when the file is unavailable", async () => {
        const getFileMetadataScoped = vi.fn(async () => ({ ok: false, code: "NOT_FOUND" }));
        const asset = { ...stale, id: 4020 };
        expect(await ensureViewerMetadataAsset(asset, { getFileMetadataScoped })).toEqual(asset);
        expect(getFileMetadataScoped).toHaveBeenCalledOnce();
    });
});
