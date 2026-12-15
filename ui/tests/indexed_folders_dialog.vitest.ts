// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";

import {
    applyValidation,
    openIndexedFoldersDialog,
    parsePastedPaths,
} from "../features/panel/indexedFoldersDialog.js";
import {
    createCustomRootsController,
    customRootDisplayName,
    ensureCustomRootIdentity,
} from "../features/panel/controllers/customRootsController.js";

const ENDPOINTS = {
    CUSTOM_ROOTS: "/roots",
    CUSTOM_ROOTS_REMOVE: "/remove",
    CUSTOM_ROOTS_VALIDATE: "/validate",
    CUSTOM_ROOTS_BATCH: "/batch",
    CUSTOM_ROOTS_CONFIRM: "/confirm",
    LIST_DIRS: "/list-dirs",
    BROWSE_FOLDER: "/browse",
};

const flush = async (ms = 5) => {
    await new Promise((r) => setTimeout(r, ms));
};

/** Minimal backend double that classifies like the server for these cases. */
function makePost(overrides: Record<string, (body: any) => any> = {}) {
    const calls: Array<[string, any]> = [];
    const post = vi.fn(async (url: string, body: any) => {
        calls.push([url, body]);
        if (overrides[url]) return overrides[url](body);
        if (url === "/list-dirs") {
            return {
                ok: true,
                data: {
                    path: "/media",
                    parent: "/",
                    entries: [
                        { name: "a", path: "/media/a" },
                        { name: "b", path: "/media/b" },
                    ],
                    shortcuts: [{ label: "Home", path: "/home/u" }],
                },
            };
        }
        if (url === "/validate") {
            const seen = new Set<string>();
            return {
                ok: true,
                data: body.items.map((item: any) => {
                    const path = String(item.path).replace(/\/$/, "");
                    if (path.startsWith("/missing")) return { path, status: "not_found", message: "Directory not found" };
                    if (path === "/registered") return { path, status: "already_registered", label: "registered" };
                    if (seen.has(path)) return { path, status: "duplicate_in_selection", label: path.split("/").pop() };
                    seen.add(path);
                    return { path, status: "ok", label: path.split("/").pop() };
                }),
            };
        }
        if (url === "/batch") {
            return {
                ok: true,
                data: {
                    added: body.items.map((item: any, i: number) => ({ id: `id-${i}`, path: item.path, label: item.label })),
                    results: [],
                },
            };
        }
        return { ok: false, code: "UNEXPECTED" };
    });
    return { post, calls };
}

const $ = (sel: string) => document.querySelector(sel) as HTMLElement | null;
const $$ = (sel: string) => Array.from(document.querySelectorAll(sel)) as HTMLElement[];

afterEach(() => {
    document.body.replaceChildren();
});

describe("indexed folders helpers", () => {
    it("parses pasted paths, dropping blanks and quotes", () => {
        expect(parsePastedPaths(' /a \n\n"/b c"\r\n\'/d\'\n')).toEqual(["/a", "/b c", "/d"]);
    });

    it("keeps user-edited labels when validation returns", () => {
        const rows = [
            { key: 1, input: "/a", path: "/a", label: "Mine", labelEdited: true, status: "pending", message: "" },
            { key: 2, input: "/b", path: "/b", label: "", labelEdited: false, status: "pending", message: "" },
        ] as any;
        const out = applyValidation(rows, [
            { path: "/a", label: "a", status: "ok" },
            { path: "/b", label: "b", status: "weird" },
        ]);
        expect(out.map((r) => [r.label, r.status])).toEqual([
            ["Mine", "ok"],
            ["b", "invalid"],
        ]);
    });

    it("names offline and unconfirmed roots", () => {
        expect(customRootDisplayName({ label: "Pics", offline: true })).toBe("Pics (offline)");
        expect(customRootDisplayName({ label: "Pics", offline: true, needs_confirmation: true })).toBe(
            "Pics (confirm drive)",
        );
        expect(customRootDisplayName({ path: "/p" })).toBe("/p");
    });
});

describe("indexed folders dialog", () => {
    it("cancel sends no registration request", async () => {
        const { post, calls } = makePost();
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/media/a\n/media/b";
        $(".mjr-if-paste-add")!.click();
        await flush();
        $(".mjr-if-cancel")!.click();
        await expect(pending).resolves.toBeNull();
        expect(calls.map(([url]) => url)).not.toContain("/batch");
        expect($(".mjr-if-backdrop")).toBeNull();
    });

    it("escape cancels too", async () => {
        const { post, calls } = makePost();
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        await expect(pending).resolves.toBeNull();
        expect(calls.some(([url]) => url === "/batch")).toBe(false);
    });

    it("shows conflicts and submits only valid folders with edited labels", async () => {
        const { post, calls } = makePost();
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        await flush();
        // Browse: check two subfolders.
        const boxes = $$(".mjr-if-entry input[type=checkbox]") as HTMLInputElement[];
        expect(boxes).toHaveLength(2);
        for (const box of boxes) {
            box.checked = true;
            box.dispatchEvent(new Event("change"));
        }
        $(".mjr-if-add-checked")!.click();
        // Paste: a duplicate, a missing folder and an already indexed one.
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/media/a/\n/missing/x\n/registered";
        $(".mjr-if-paste-add")!.click();
        await flush(20);

        const statuses = $$(".mjr-if-row").map((row) => row.dataset.status);
        expect(statuses).toEqual(["ok", "ok", "duplicate_in_selection", "not_found", "already_registered"]);
        const submit = $(".mjr-if-submit") as HTMLButtonElement;
        expect(submit.disabled).toBe(false);
        expect(submit.textContent).toContain("2");

        const label = $$(".mjr-if-label")[0] as HTMLInputElement;
        label.value = "Alpha";
        label.dispatchEvent(new Event("input"));
        submit.click();
        const result = await pending;
        const batch = calls.find(([url]) => url === "/batch");
        expect(batch?.[1].items).toEqual([
            { path: "/media/a", label: "Alpha" },
            { path: "/media/b", label: "b" },
        ]);
        expect(result?.added).toHaveLength(2);
    });

    it("falls back gracefully when the desktop picker is unavailable or cancelled", async () => {
        let browseCode = "TKINTER_UNAVAILABLE";
        const { post, calls } = makePost({ "/browse": () => ({ ok: false, code: browseCode }) });
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        await flush();
        $(".mjr-if-native")!.click();
        await flush();
        expect($(".mjr-if-status")!.textContent).toMatch(/unavailable/i);
        browseCode = "CANCELLED";
        $(".mjr-if-native")!.click();
        await flush();
        expect($(".mjr-if-status")!.textContent).toBe("");
        expect($$(".mjr-if-row")).toHaveLength(0);
        $(".mjr-if-cancel")!.click();
        await pending;
        expect(calls.some(([url]) => url === "/batch")).toBe(false);
    });

    it("ignores Cancel, Escape and backdrop while the registration request is in flight", async () => {
        let release: (value: any) => void = () => {};
        const { post, calls } = makePost({
            "/batch": (body: any) =>
                new Promise((resolve) => {
                    release = () =>
                        resolve({
                            ok: true,
                            data: { added: body.items.map((it: any) => ({ id: "x", path: it.path, label: "a" })), results: [] },
                        });
                }),
        });
        let settled: unknown = "pending";
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 }).then((value) => {
            settled = value;
            return value;
        });
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/media/a";
        $(".mjr-if-paste-add")!.click();
        await flush(20);
        $(".mjr-if-submit")!.click();
        await flush();
        expect(calls.filter(([url]) => url === "/batch")).toHaveLength(1);
        expect(($(".mjr-if-cancel") as HTMLButtonElement).disabled).toBe(true);

        $(".mjr-if-cancel")!.click();
        document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
        $(".mjr-if-backdrop")!.dispatchEvent(new MouseEvent("mousedown", { bubbles: true }));
        await flush();
        expect(settled).toBe("pending");
        expect($(".mjr-if-dialog")).not.toBeNull();

        release(null);
        const result = await pending;
        expect(result?.added).toEqual([{ id: "x", path: "/media/a", label: "a" }]);
    });

    it("sends no registration when cancelled during the pre-submit check", async () => {
        let releaseValidate: () => void = () => {};
        let holdValidate = false;
        const base = makePost();
        const { post, calls } = makePost({
            "/validate": (body: any) => {
                if (!holdValidate) return base.post("/validate", body);
                return new Promise((resolve) => {
                    releaseValidate = () => resolve(base.post("/validate", body));
                });
            },
        });
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 50 });
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/media/a";
        $(".mjr-if-paste-add")!.click();
        await flush(80);
        expect(($(".mjr-if-submit") as HTMLButtonElement).disabled).toBe(false);
        // A new path schedules another check; Add runs it immediately and waits.
        holdValidate = true;
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/media/b";
        $(".mjr-if-paste-add")!.click();
        ($(".mjr-if-submit") as HTMLButtonElement).disabled = false;
        $(".mjr-if-submit")!.click();
        await flush();
        $(".mjr-if-cancel")!.click();
        expect(await pending).toBeNull();
        releaseValidate();
        await flush(20);
        expect(calls.some(([url]) => url === "/batch")).toBe(false);
    });

    it("submit stays disabled when nothing is valid", async () => {
        const { post } = makePost();
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        (document.querySelector(".mjr-if-paste") as HTMLTextAreaElement).value = "/missing/a";
        $(".mjr-if-paste-add")!.click();
        await flush(20);
        expect(($(".mjr-if-submit") as HTMLButtonElement).disabled).toBe(true);
        $(".mjr-if-cancel")!.click();
        await pending;
    });
});

describe("drive confirmation", () => {
    it("asks before using an unconfirmed drive and stops on refusal", async () => {
        const post = vi.fn(async () => ({ ok: true }));
        const comfyToast = vi.fn();
        const root = {
            id: "r1",
            path: "/mnt/d",
            label: "D",
            needs_confirmation: true,
            identity_status: "uncertain",
            identity_token: "tok-1",
            confirmable: true,
        };
        const refuse = await ensureCustomRootIdentity(root, {
            post,
            ENDPOINTS,
            comfyConfirm: vi.fn(async () => false),
            comfyToast,
        });
        expect(refuse).toBe(false);
        expect(post).not.toHaveBeenCalled();
        const comfyConfirm = vi.fn(async () => true);
        const accept = await ensureCustomRootIdentity(root, { post, ENDPOINTS, comfyConfirm, comfyToast });
        expect(accept).toBe(true);
        expect(post).toHaveBeenCalledWith("/confirm", { id: "r1", expected_token: "tok-1", expected_status: "uncertain" });
        const prompt = String((comfyConfirm.mock.calls[0] as unknown[])[0]);
        expect(prompt).toMatch(/cannot verify/);
        expect(prompt).toMatch(/ratings and tags are kept/);
        expect(await ensureCustomRootIdentity({ id: "r2" }, { post, ENDPOINTS })).toBe(true);
    });

    it("never offers to confirm a different drive and says the index is kept", async () => {
        const post = vi.fn(async () => ({ ok: true }));
        const comfyConfirm = vi.fn(async () => true);
        const comfyToast = vi.fn();
        const root = { id: "r1", path: "/mnt/d", label: "D", needs_confirmation: true, identity_status: "changed", confirmable: false };
        expect(await ensureCustomRootIdentity(root, { post, ENDPOINTS, comfyConfirm, comfyToast })).toBe(false);
        expect(comfyConfirm).not.toHaveBeenCalled();
        expect(post).not.toHaveBeenCalled();
        expect(String(comfyToast.mock.calls[0][0])).toMatch(/different drive.*kept/);
        expect(customRootDisplayName(root)).toBe("D (different drive)");
    });

    it("names the legacy state and reports a drive swapped before the click", async () => {
        const post = vi.fn(async () => ({ ok: false, code: "IDENTITY_MOVED", error: "moved" }));
        const comfyConfirm = vi.fn(async () => true);
        const comfyToast = vi.fn();
        const root = { id: "r1", path: "/mnt/d", label: "D", needs_confirmation: true, identity_status: "legacy", identity_token: "t", confirmable: true };
        expect(await ensureCustomRootIdentity(root, { post, ENDPOINTS, comfyConfirm, comfyToast })).toBe(false);
        expect(String((comfyConfirm.mock.calls[0] as unknown[])[0])).toMatch(/before Majoor checked drives/);
        expect(String(comfyToast.mock.calls[0][0])).toMatch(/changed after it was shown/);
    });

    it("controller add button opens the dialog and a cancel changes nothing", async () => {
        setActivePinia(createPinia());
        const { post, calls } = makePost();
        const get = vi.fn(async () => ({ ok: true, data: [] }));
        const reloadGrid = vi.fn(async () => ({}));
        const customSelect = document.createElement("select");
        const customRemoveBtn = document.createElement("button");
        const customAddBtn = document.createElement("button");
        const controller = createCustomRootsController({
            state: {},
            customSelect,
            customRemoveBtn,
            comfyConfirm: vi.fn(),
            comfyPrompt: vi.fn(),
            comfyToast: vi.fn(),
            get,
            post,
            ENDPOINTS,
            reloadGrid,
        });
        controller.bind({ customAddBtn, customRemoveBtn });
        customAddBtn.click();
        await flush();
        expect($(".mjr-if-dialog")).not.toBeNull();
        $(".mjr-if-cancel")!.click();
        await flush();
        expect(reloadGrid).not.toHaveBeenCalled();
        expect(calls.some(([url]) => url === "/batch" || url === "/roots")).toBe(false);
    });
});

describe("folder browser ordering", () => {
    it("ignores a slower earlier listing", async () => {
        const resolvers: Array<(v: any) => void> = [];
        const post = vi.fn((url: string, body: any) => {
            if (url === "/list-dirs") {
                return new Promise((resolve) => resolvers.push(() => resolve({
                    ok: true,
                    data: { path: body.path || "/home", parent: "/", entries: [{ name: body.path ? "x" : "home-child", path: "/p" }] },
                })));
            }
            return Promise.resolve({ ok: true, data: [] });
        });
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        const input = document.querySelector(".mjr-if-browse-path") as HTMLInputElement;
        input.value = "/typed";
        input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
        resolvers[1]();
        await flush();
        resolvers[0]();
        await flush();
        expect(input.value).toBe("/typed");
        expect(document.querySelector(".mjr-if-open")?.textContent).toBe("x");
        (document.querySelector(".mjr-if-cancel") as HTMLElement).click();
        await pending;
    });
});

describe("folder browser typing", () => {
    it("a late initial listing does not overwrite a path being typed", async () => {
        let resolveHome: (v: any) => void = () => {};
        const post = vi.fn((url: string) => {
            if (url === "/list-dirs") {
                return new Promise((resolve) => {
                    resolveHome = resolve;
                });
            }
            return Promise.resolve({ ok: true, data: [] });
        });
        const pending = openIndexedFoldersDialog({ post, ENDPOINTS, validateDelayMs: 0 });
        const input = document.querySelector(".mjr-if-browse-path") as HTMLInputElement;
        input.value = "/typed/partial";
        input.dispatchEvent(new Event("input"));
        resolveHome({ ok: true, data: { path: "/home", parent: "/", entries: [] } });
        await flush();
        expect(input.value).toBe("/typed/partial");
        (document.querySelector(".mjr-if-cancel") as HTMLElement).click();
        await pending;
    });
});
