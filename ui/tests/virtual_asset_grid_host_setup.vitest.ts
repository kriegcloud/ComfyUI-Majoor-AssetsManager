/* @vitest-environment happy-dom */

import { mount } from "@vue/test-utils";
import { nextTick } from "vue";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import VirtualAssetGridHost from "../vue/components/grid/VirtualAssetGridHost.vue";
import { APP_CONFIG } from "../app/config.js";

vi.mock("../api/client.js", async (original) => ({
    ...(await original<typeof import("../api/client.js")>()),
    get: vi.fn(async () => ({ ok: false })),
    getWatcherStatus: vi.fn(async () => ({ ok: false })),
}));

describe("VirtualAssetGridHost setup", () => {
    const showDetails = APP_CONFIG.GRID_SHOW_DETAILS;

    beforeEach(() => {
        class Observer {
            observe() {}
            unobserve() {}
            disconnect() {}
        }
        vi.stubGlobal("ResizeObserver", Observer);
        vi.stubGlobal("IntersectionObserver", Observer);
    });

    afterEach(() => {
        APP_CONFIG.GRID_SHOW_DETAILS = showDetails;
        vi.unstubAllGlobals();
        vi.restoreAllMocks();
    });

    it("sets up every watcher without reading a binding before it exists", async () => {
        const errors: unknown[] = [];
        const wrapper = mount(VirtualAssetGridHost, {
            props: { scrollElement: document.createElement("div") },
            global: { config: { errorHandler: (error: unknown) => errors.push(error) } },
        });
        await nextTick();

        expect(errors).toEqual([]);
        wrapper.unmount();
    });
});
