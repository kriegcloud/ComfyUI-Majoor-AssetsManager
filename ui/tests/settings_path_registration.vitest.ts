// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { registerAdvancedSettings } from "../app/settings/settingsAdvanced.js";
import { DEFAULT_SETTINGS } from "../app/settings/settingsCore.js";
import {
    setIndexDirectorySetting,
    setInputDirectorySetting,
    setOutputDirectorySetting,
    setWorkflowRootsSetting,
} from "../api/client.js";

vi.mock("../api/client.js", async (importOriginal) => {
    const actual = await importOriginal<typeof import("../api/client.js")>();
    const unavailable = vi.fn().mockResolvedValue({ ok: false });
    const saved = (key: string) => vi.fn(async (value: any) => ({ ok: true, data: { [key]: value } }));
    return {
        ...actual,
        getInputDirectorySetting: unavailable,
        getOutputDirectorySetting: unavailable,
        getIndexDirectorySetting: unavailable,
        getWorkflowRootsSetting: unavailable,
        getMetadataFallbackSettings: unavailable,
        getRouteLoggingSettings: unavailable,
        getStartupLoggingSettings: unavailable,
        getHuggingFaceSettings: unavailable,
        getAiLoggingSettings: unavailable,
        vectorStats: unavailable,
        setInputDirectorySetting: saved("input_directory"),
        setOutputDirectorySetting: saved("output_directory"),
        setIndexDirectorySetting: saved("index_directory"),
        setWorkflowRootsSetting: saved("workflow_roots_text"),
    };
});

vi.mock("../app/settings/settingsCore.js", async (importOriginal) => ({
    ...(await importOriginal<typeof import("../app/settings/settingsCore.js")>()),
    saveMajoorSettings: vi.fn(),
}));

vi.mock("../app/toast.js", () => ({ comfyToast: vi.fn(), recordToastHistory: vi.fn() }));
vi.mock("../app/i18n.js", () => ({
    t: (key: string, fallback?: string) => fallback || key,
    getSupportedLanguages: () => [],
    getCurrentLang: () => "en",
}));

const PATHS = {
    "Majoor.Paths.IndexDirectory": setIndexDirectorySetting,
    "Majoor.Paths.OutputDirectory": setOutputDirectorySetting,
    "Majoor.Paths.InputDirectory": setInputDirectorySetting,
    "Majoor.Paths.WorkflowRoots": setWorkflowRootsSetting,
} as const;

function register() {
    const settings = structuredClone(DEFAULT_SETTINGS);
    settings.paths = {
        ...(settings.paths || {}),
        indexDirectory: "/durable/index",
        inputDirectory: "/previous",
        outputDirectory: "/previous",
        workflowRoots: "/previous",
    };
    const definitions: any[] = [];
    registerAdvancedSettings(
        (definition) => definitions.push(definition), settings, vi.fn(),
        { ui: { settings: { setSettingValue: vi.fn() } } },
    );
    const byId = (id: string) => definitions.find((definition) => definition.id === id);
    return { settings, byId };
}

describe("Path settings on page load", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.clearAllMocks();
    });

    afterEach(() => vi.useRealTimers());

    it.each(Object.keys(PATHS))(
        "%s does not post the stored value when ComfyUI registers it",
        async (id) => {
            const { byId } = register();
            // ComfyUI's registration call: stored (possibly empty or stale) value, no old value.
            byId(id).onChange("", undefined);
            byId(id).onChange("/stale/browser/value", undefined);
            await vi.advanceTimersByTimeAsync(2000);
            expect(PATHS[id as keyof typeof PATHS]).not.toHaveBeenCalled();
        },
    );

    it("keeps a backend index override when an empty saved value is registered", async () => {
        const { settings, byId } = register();
        byId("Majoor.Paths.IndexDirectory").onChange("", undefined);
        await vi.advanceTimersByTimeAsync(2000);
        expect(setIndexDirectorySetting).not.toHaveBeenCalled();
        expect(settings.paths.indexDirectory).toBe("/durable/index");
    });

    it.each(Object.keys(PATHS))("%s still saves a user edit, including a clear", async (id) => {
        const { byId } = register();
        byId(id).onChange("", "/previous");
        await vi.advanceTimersByTimeAsync(700);
        expect(PATHS[id as keyof typeof PATHS]).toHaveBeenCalledExactlyOnceWith(
            "", expect.objectContaining({ signal: expect.any(AbortSignal) }),
        );
    });
});
