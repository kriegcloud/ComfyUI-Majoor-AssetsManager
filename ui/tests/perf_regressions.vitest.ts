import { describe, expect, it, vi } from "vitest";
import { appendAssets, rebuildAssetRendererState } from "../features/grid/AssetCardRenderer.js";
import { fetchPage } from "../vue/composables/useVirtualGrid.js";
import { loadMajoorSettings, saveMajoorSettings } from "../app/settings/settingsCore.js";
import { SettingsStore } from "../app/settings/SettingsStore.js";

describe("performance regressions", () => {
    it("appendAssets reads settings once per batch and updates filenameCounts incrementally", () => {
        const loadSettings = vi.fn(() => ({ siblings: { hidePngSiblings: true } }));
        const setItems = vi.fn();
        const gridContainer = { dataset: {} };
        const state: any = { assets: [], hiddenPngSiblings: 0 };
        rebuildAssetRendererState(state, [], { assetKey: (a: any) => String(a.id) });

        const deps = {
            loadMajoorSettings: loadSettings,
            clearGridMessage: vi.fn(),
            ensureVirtualGrid: () => ({ setItems }),
            assetKey: (a: any) => String(a.id),
        };

        const page1 = Array.from({ length: 100 }, (_, i) => ({
            id: `img-${i}`,
            filename: i < 2 ? "dup.png" : `img_${i}.png`,
            kind: "image",
            source: "output",
        }));

        const getCountForName = (name: string) => {
            for (const [key, val] of state.filenameCounts.entries()) {
                if (String(key).endsWith(`|${name}`)) return val;
            }
            return undefined;
        };

        const added1 = appendAssets(gridContainer, page1, state, deps);
        expect(added1).toBe(100);
        // Once for the whole 100-item batch, not once per item.
        expect(loadSettings).toHaveBeenCalledTimes(1);
        expect(getCountForName("dup.png")).toBe(2);

        const page2 = [
            { id: "img-100", filename: "dup.png", kind: "image", source: "output" },
            { id: "vid-1", filename: "img_5.mp4", kind: "video", source: "output" },
        ];
        const added2 = appendAssets(gridContainer, page2, state, deps);
        expect(added2).toBe(2);
        expect(loadSettings).toHaveBeenCalledTimes(2);
        expect(getCountForName("dup.png")).toBe(3);
        // img_5.png was hidden by its sibling img_5.mp4 so its count decremented to 0.
        expect(getCountForName("img_5.png")).toBe(0);
    });

    it("fetchPage sends cursor with offset=0 while preserving logical offset in response", async () => {
        const buildListURL = vi.fn((opts: any) => `/mjr/am/list?offset=${opts.offset}&cursor=${opts.cursor || ""}`);
        const get = vi.fn(async () => ({
            ok: true,
            data: {
                assets: [{ id: 10 }],
                limit: 80,
                offset: 0,
                next_cursor: "next-tok",
            },
        }));

        const gridContainer = {
            dataset: { mjrScope: "output", mjrSort: "mtime_desc" },
        };

        const res = await fetchPage(
            gridContainer,
            "*",
            80,
            80,
            {
                sanitizeQuery: (q: any) => q,
                buildListURL,
                get,
                getGridState: () => ({ requestId: 1 }),
            },
            { requestId: 1, cursor: "prev-tok" },
        );

        expect(res.ok).toBe(true);
        expect(buildListURL).toHaveBeenCalledWith(
            expect.objectContaining({
                offset: 0,
                cursor: "prev-tok",
            }),
        );
        expect(res.offset).toBe(80);
        expect(res.nextCursor).toBe("next-tok");
    });

    it("loadMajoorSettings returns isolated clones and invalidates cache on save", () => {
        const mem = new Map<string, string>();
        const getSpy = vi.spyOn(SettingsStore, "get").mockImplementation((k: string) => mem.get(k) ?? null);
        const setSpy = vi.spyOn(SettingsStore, "set").mockImplementation((k: string, v: string) => {
            mem.set(k, v);
            return true;
        });

        try {
            const initial = loadMajoorSettings();
            initial.grid.pageSize = 250;
            saveMajoorSettings(initial);

            const copyA = loadMajoorSettings();
            const copyB = loadMajoorSettings();
            expect(copyA.grid.pageSize).toBe(250);
            expect(copyB.grid.pageSize).toBe(250);

            // Mutating copyA must not leak into copyB or subsequent cached loads.
            copyA.grid.pageSize = 999;
            expect(loadMajoorSettings().grid.pageSize).toBe(250);
        } finally {
            getSpy.mockRestore();
            setSpy.mockRestore();
        }
    });
});
