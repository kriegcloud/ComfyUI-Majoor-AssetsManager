/**
 * Indexed folders end to end (D22-D24).
 *
 * Run only against a throwaway ComfyUI with a disposable index and placeholder
 * media, never a real gallery:
 *
 *   MJR_E2E_EXT_DIR=/abs/ext MJR_E2E_OUTPUT_DIR=/abs/base/output \
 *   COMFYUI_SKIP_WEBSERVER=1 COMFYUI_PORT=8288 npx playwright test indexed-folders
 *
 * MJR_E2E_EXT_DIR must contain the subfolders alpha/, beta/ and beta/sub/.
 * The spec registers alpha and beta; the caller removes the index afterwards.
 */
import { expect, test, type Page } from "@playwright/test";

const EXT = process.env.MJR_E2E_EXT_DIR || "";
const OUTPUT = process.env.MJR_E2E_OUTPUT_DIR || "";
const SIDEBAR_TAB_ID = "majoor-assets";

test.skip(!EXT || !OUTPUT, "set MJR_E2E_EXT_DIR and MJR_E2E_OUTPUT_DIR for a disposable instance");

async function openMajoor(page: Page) {
    await page.goto("/");
    await page.waitForFunction(() => Boolean((window as any).app), null, { timeout: 60_000 });
    // A fresh profile opens the template browser; close it so it cannot cover the panel.
    const closeTemplates = page.getByRole("button", { name: "Close dialog" });
    try {
        await closeTemplates.click({ timeout: 5_000 });
    } catch {
        /* no first-run dialog */
    }
    await page.keyboard.press("Escape");
    await page.evaluate((tabId) => {
        const w = window as any;
        const manager = w.app?.extensionManager || w.app?.ui?.extensionManager;
        const sidebar = manager?.sidebarTab || manager?.sidebarTabStore || manager?.workspaceStore?.sidebarTab;
        for (const host of [manager, sidebar].filter(Boolean)) {
            for (const method of ["activateSidebarTab", "toggleSidebarTab", "openSidebarTab"]) {
                if (typeof host?.[method] === "function") {
                    host[method](tabId);
                    return;
                }
            }
        }
    }, SIDEBAR_TAB_ID);
    await expect(page.locator(".mjr-am-header")).toBeVisible({ timeout: 30_000 });
}

async function customRoots(page: Page) {
    return page.evaluate(async () => (await (await fetch("/mjr/am/custom-roots")).json()).data);
}

test("add indexed folders from every tab; cancel leaves the index unchanged; submit adds valid folders", async ({
    page,
}) => {
    if (process.env.MJR_E2E_DEBUG) {
        page.on("request", (r) => r.url().includes("list-dirs") && console.log("REQ", r.postData()));
        page.on("response", async (r) => r.url().includes("list-dirs") && console.log("RES", r.status(), (await r.text()).slice(0, 160)));
    }
    await openMajoor(page);
    const addBtn = page.locator(".mjr-add-indexed-folder-btn");

    for (const scope of ["all", "input", "output", "custom"]) {
        await page.locator(`.mjr-tab[data-scope="${scope}"]`).click();
        await expect(addBtn, `button visible on ${scope}`).toBeVisible();
    }

    // Cancel path: pick and paste, then cancel.
    const batchRequests: string[] = [];
    page.on("request", (req) => {
        if (req.url().includes("/mjr/am/custom-roots/batch") || /\/mjr\/am\/custom-roots$/.test(req.url())) {
            if (req.method() === "POST") batchRequests.push(req.url());
        }
    });
    await addBtn.click();
    const dialog = page.locator(".mjr-if-dialog");
    await expect(dialog).toBeVisible();
    await expect(page.locator(".mjr-if-shortcut").first()).toBeVisible();
    await page.locator(".mjr-if-browse-path").fill(EXT);
    await page.locator(".mjr-if-browse-path").press("Enter");
    await expect(page.locator(".mjr-if-entry")).toHaveCount(3);
    await page.locator(".mjr-if-entry", { hasText: "alpha" }).locator("input").check();
    await page.locator(".mjr-if-add-checked").click();
    await expect(page.locator(".mjr-if-row")).toHaveCount(1);
    await page.locator(".mjr-if-cancel").click();
    await expect(dialog).toHaveCount(0);
    expect(batchRequests).toEqual([]);
    expect(await customRoots(page)).toEqual([]);

    // Submit path with conflicts shown before submission.
    await addBtn.click();
    await page.locator(".mjr-if-browse-path").fill(EXT);
    await page.locator(".mjr-if-browse-path").press("Enter");
    await page.locator(".mjr-if-entry", { hasText: "alpha" }).locator("input").check();
    await page.locator(".mjr-if-entry", { hasText: "beta" }).locator("input").check();
    await page.locator(".mjr-if-add-checked").click();
    await page
        .locator(".mjr-if-paste")
        .fill([`${EXT}/alpha/`, `${EXT}/beta/sub`, OUTPUT, `${EXT}/does-not-exist`].join("\n"));
    await page.locator(".mjr-if-paste-add").click();
    const rows = page.locator(".mjr-if-row");
    await expect(rows).toHaveCount(6);
    await expect
        .poll(async () => rows.evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.status)))
        .toEqual(["ok", "ok", "duplicate_in_selection", "overlap_in_selection", "overlap_builtin", "not_found"]);
    await page.locator(".mjr-if-label").first().fill("Alpha set");
    const submit = page.locator(".mjr-if-submit");
    await expect(submit).toHaveText(/2/);
    await submit.click();
    await expect(dialog).toHaveCount(0);

    const roots = await customRoots(page);
    expect(roots.map((r: any) => r.label).sort()).toEqual(["Alpha set", "beta"]);
    expect(roots.every((r: any) => r.identity_status === "verified" && !r.offline)).toBe(true);

    // The background scan indexes the new folder.
    const alpha = roots.find((r: any) => r.label === "Alpha set");
    await expect
        .poll(
            async () =>
                page.evaluate(async (id) => {
                    const res = await (
                        await fetch(`/mjr/am/list?scope=custom&custom_root_id=${encodeURIComponent(id)}&limit=50`)
                    ).json();
                    return (res?.data?.assets || []).length;
                }, alpha.id),
            { timeout: 30_000 },
        )
        .toBe(2);
});
