import { t } from "../../../app/i18n.js";
import { createPanelStateBridge } from "../../../stores/panelStateBridge.js";
import { openIndexedFoldersDialog } from "../indexedFoldersDialog.js";

/** Display name for an indexed folder, with its drive state when not online. */
export function customRootDisplayName(root: any): string {
    const base = String(root?.label || root?.name || root?.path || root?.id || "");
    if (root?.needs_confirmation) return `${base} (${t("label.confirmDrive", "confirm drive")})`;
    if (root?.offline) return `${base} (${t("label.offline", "offline")})`;
    return base;
}

/**
 * Ask before using a folder whose drive is unidentified or different (D24).
 * Returns true when the folder can be opened.
 */
export async function ensureCustomRootIdentity(
    root: any,
    { post, ENDPOINTS, comfyConfirm, comfyToast }: Record<string, any>,
): Promise<boolean> {
    if (!root?.needs_confirmation) return true;
    const ok = await comfyConfirm(
        t(
            "dialog.confirmDrive",
            `A different or unidentified drive is mounted at "${root.path}". Index it as "${root.label || root.path}"?`,
            { path: root.path, name: root.label || root.path },
        ),
        t("dialog.customFoldersTitle", "Majoor: Browser Folders"),
    );
    if (!ok) return false;
    const res = await post(ENDPOINTS.CUSTOM_ROOTS_CONFIRM, { id: root.id });
    if (!res?.ok) {
        comfyToast(res?.error || t("toast.confirmDriveFailed", "Could not confirm the drive"), "error");
        return false;
    }
    return true;
}

export function createCustomRootsController({
    state,
    customSelect,
    customRemoveBtn,
    comfyConfirm,
    comfyToast,
    get,
    post,
    ENDPOINTS,
    reloadGrid,
    onRootChanged = null,
}: Record<string, any>): Record<string, any> {
    const legacyState = state && typeof state === "object" ? state : {};
    const { read, write } = createPanelStateBridge(state, [
        "customRootId",
        "customRootLabel",
        "currentFolderRelativePath",
    ]);

    let knownRoots: any[] = [];

    const setCustomRootLabel = (value: any) => {
        write("customRootLabel", String(value || ""));
    };

    const refreshCustomRoots = async (preferId: string | null = null) => {
        // Show loading state
        const originalPlaceholder =
            customSelect.querySelector('option[value=""]')?.textContent ||
            t("label.selectFolder", "Select folder...");
        customSelect.innerHTML = "";

        const loadingOption = document.createElement("option");
        loadingOption.value = "";
        loadingOption.textContent = t("msg.loading");
        loadingOption.disabled = true;
        customSelect.appendChild(loadingOption);
        customSelect.disabled = true;

        try {
            const json = await get(ENDPOINTS.CUSTOM_ROOTS);
            const roots = json && json.ok && Array.isArray(json.data) ? json.data : [];
            knownRoots = roots;
            customSelect.innerHTML = "";

            const placeholder = document.createElement("option");
            placeholder.value = "";
            placeholder.textContent = originalPlaceholder;
            customSelect.appendChild(placeholder);

            roots.forEach((r: any) => {
                const opt = document.createElement("option");
                opt.value = r.id;
                opt.textContent = customRootDisplayName(r);
                customSelect.appendChild(opt);
            });

            const desired = preferId || read("customRootId", "");
            if (desired && roots.some((r: any) => r.id === desired)) {
                customSelect.value = desired;
                write("customRootId", desired);
                try {
                    const sel = customSelect.options[customSelect.selectedIndex];
                    setCustomRootLabel(String(sel?.text || "").trim());
                } catch {
                    setCustomRootLabel("");
                }
            } else {
                customSelect.value = "";
                write("customRootId", "");
                setCustomRootLabel("");
            }
            customRemoveBtn.disabled = !read("customRootId", "");
        } catch (err) {
            console.warn("Majoor: failed to load custom roots", err);
            // Show error state
            customSelect.innerHTML = "";
            const errorOption = document.createElement("option");
            errorOption.value = "";
            errorOption.textContent = t("msg.errorLoadingFolders");
            errorOption.disabled = true;
            customSelect.appendChild(errorOption);
        } finally {
            customSelect.disabled = false;
        }
    };

    /**
     * Open the Add indexed folders dialog. Cancelling sends no registration
     * request; on success the first added folder becomes the selected root.
     */
    let dialogOpen = false;
    const openAddDialog = async () => {
        if (dialogOpen) return null;
        dialogOpen = true;
        let result;
        try {
            result = await openIndexedFoldersDialog({ post, ENDPOINTS });
        } finally {
            dialogOpen = false;
        }
        if (!result || !result.added.length) return null;
        const preferredId = String(result.added[0]?.id || "").trim() || null;
        await refreshCustomRoots(preferredId);
        try {
            await onRootChanged?.(state);
        } catch (e) {
            console.debug?.(e);
        }
        await reloadGrid();
        const count = result.added.length;
        comfyToast(
            count === 1
                ? t("toast.folderAdded", "Folder added")
                : t("toast.foldersAdded", `${count} folders added; indexing started`, { count }),
            "success",
        );
        return result;
    };

    const bind = ({ customAddBtn, customRemoveBtn }: { customAddBtn: any; customRemoveBtn: any }) => {
        const disposers: any[] = [];
        const addManagedListener = (target: any, event: any, handler: any) => {
            if (!target?.addEventListener || typeof handler !== "function") return;
            try {
                target.addEventListener(event, handler);
            } catch {
                return;
            }
            disposers.push(() => {
                try {
                    target.removeEventListener(event, handler);
                } catch (e) {
                    console.debug?.(e);
                }
            });
        };

        const onCustomRootChange = async () => {
            // Only update state if not disabled (not in loading/error state)
            if (!customSelect.disabled) {
                const picked = knownRoots.find((r: any) => r?.id === customSelect.value);
                if (picked?.needs_confirmation) {
                    const confirmed = await ensureCustomRootIdentity(picked, {
                        post,
                        ENDPOINTS,
                        comfyConfirm,
                        comfyToast,
                    });
                    if (!confirmed) {
                        customSelect.value = read("customRootId", "");
                        return;
                    }
                    await refreshCustomRoots(picked.id);
                }
                write("customRootId", customSelect.value || "");
                try {
                    const sel = customSelect.options[customSelect.selectedIndex];
                    setCustomRootLabel(String(sel?.text || "").trim());
                } catch {
                    setCustomRootLabel("");
                }
                write("currentFolderRelativePath", "");
                customRemoveBtn.disabled = !read("customRootId", "");
                try {
                    await onRootChanged?.(legacyState);
                } catch (e) {
                    console.debug?.(e);
                }
                await reloadGrid();
            }
        };
        addManagedListener(customSelect, "change", onCustomRootChange);

        if (customAddBtn) {
            customAddBtn.disabled = false;
            customAddBtn.title = t("btn.add", "Add");
        }
        const onCustomAddClick = async () => {
            await openAddDialog();
        };
        addManagedListener(customAddBtn, "click", onCustomAddClick);

        const onCustomRemoveClick = async () => {
            if (!read("customRootId", "")) return;

            const selectedOption = customSelect.options[customSelect.selectedIndex];
            const folderName = selectedOption
                ? selectedOption.text
                : t("label.thisFolder", "this folder");

            const ok = await comfyConfirm(
                t("dialog.removeFolder", `Remove the browser folder "${folderName}"?`, {
                    name: folderName,
                }),
                t("dialog.customFoldersTitle", "Majoor: Browser Folders"),
            );
            if (!ok) return;

            // Show loading state
            customRemoveBtn.disabled = true;
            customRemoveBtn.textContent = t("btn.removing");

            try {
                const json = await post(ENDPOINTS.CUSTOM_ROOTS_REMOVE, {
                    id: read("customRootId", ""),
                });
                if (!json?.ok) {
                    comfyToast(
                        json?.error ||
                            t("toast.failedRemoveFolder", "Failed to remove browser folder"),
                        "error",
                    );
                    return;
                }
                comfyToast(t("toast.folderRemoved", "Folder removed"), "success");
                write("customRootId", "");
                setCustomRootLabel("");
                write("currentFolderRelativePath", "");
                await refreshCustomRoots();
                await reloadGrid();
            } catch (err) {
                console.warn("Majoor: remove custom root failed", err);
                comfyToast(
                    t(
                        "toast.errorRemovingFolder",
                        "An error occurred while removing the browser folder",
                    ),
                    "error",
                );
            } finally {
                // Re-enable button regardless of outcome
                customRemoveBtn.disabled = !read("customRootId", ""); // Keep disabled if no selection
                customRemoveBtn.textContent = t("btn.remove");
            }
        };
        addManagedListener(customRemoveBtn, "click", onCustomRemoveClick);

        return () => {
            for (const dispose of disposers.splice(0)) {
                try {
                    dispose();
                } catch (e) {
                    console.debug?.(e);
                }
            }
        };
    };

    return { refreshCustomRoots, bind, openAddDialog };
}
