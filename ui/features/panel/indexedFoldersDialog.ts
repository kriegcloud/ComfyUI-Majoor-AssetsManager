/**
 * Add indexed folders dialog (D22/D23).
 *
 * One dialog to pick or paste one or more folders, edit their labels and see
 * duplicates or overlaps before an explicit "Add valid folders" submission.
 * Cancelling never sends a registration request: only the read-only validate
 * and list-dirs endpoints are called before the user submits. Once the
 * registration request is in flight, Cancel, Escape and a backdrop click are
 * ignored until it settles, so the dialog never reports a cancel for folders
 * the server has registered.
 */
import { t } from "../../app/i18n.js";

export type CandidateStatus =
    | "pending"
    | "ok"
    | "duplicate_in_selection"
    | "overlap_in_selection"
    | "already_registered"
    | "overlap_existing"
    | "overlap_builtin"
    | "not_found"
    | "not_a_directory"
    | "invalid"
    | "added";

export interface CandidateRow {
    key: number;
    input: string;
    path: string;
    label: string;
    labelEdited: boolean;
    status: CandidateStatus;
    message: string;
}

export interface IndexedFoldersDialogDeps {
    post: (url: string, body: unknown) => Promise<any>;
    ENDPOINTS: Record<string, string>;
    doc?: Document;
    validateDelayMs?: number;
}

export interface IndexedFoldersDialogResult {
    added: Array<{ id: string; path: string; label: string }>;
    results: Array<Record<string, any>>;
}

const STATUS_TEXT: Record<CandidateStatus, [string, string]> = {
    pending: ["indexedFolders.status.pending", "Checking..."],
    ok: ["indexedFolders.status.ok", "Ready"],
    duplicate_in_selection: ["indexedFolders.status.duplicate", "Duplicate"],
    overlap_in_selection: ["indexedFolders.status.overlapSelection", "Overlaps selection"],
    already_registered: ["indexedFolders.status.registered", "Already indexed"],
    overlap_existing: ["indexedFolders.status.overlapExisting", "Overlaps indexed folder"],
    overlap_builtin: ["indexedFolders.status.overlapBuiltin", "Inside input/output"],
    not_found: ["indexedFolders.status.notFound", "Not found"],
    not_a_directory: ["indexedFolders.status.notDir", "Not a folder"],
    invalid: ["indexedFolders.status.invalid", "Invalid"],
    added: ["indexedFolders.status.added", "Added"],
};

export function statusText(status: CandidateStatus): string {
    const [key, fallback] = STATUS_TEXT[status] || STATUS_TEXT.invalid;
    return t(key, fallback);
}

/** Split pasted text into candidate paths: one per line, quotes and blanks removed. */
export function parsePastedPaths(text: string): string[] {
    return String(text || "")
        .split(/\r?\n/)
        .map((line) => line.trim().replace(/^(["'])(.*)\1$/, "$2").trim())
        .filter((line) => line.length > 0);
}

export function countValid(rows: CandidateRow[]): number {
    return rows.filter((row) => row.status === "ok").length;
}

/** Merge a validate response into rows (matched by position). */
export function applyValidation(rows: CandidateRow[], data: unknown): CandidateRow[] {
    const list = Array.isArray(data) ? data : [];
    return rows.map((row, index) => {
        const item = list[index] as Record<string, any> | undefined;
        if (!item) return row;
        const status = (String(item.status || "invalid") as CandidateStatus) in STATUS_TEXT
            ? (String(item.status) as CandidateStatus)
            : "invalid";
        return {
            ...row,
            path: String(item.path || row.input),
            label: row.labelEdited ? row.label : String(item.label || row.label || ""),
            status,
            message: String(item.message || ""),
        };
    });
}

function el<K extends keyof HTMLElementTagNameMap>(
    doc: Document,
    tag: K,
    props: Record<string, any> = {},
    children: Array<Node | string> = [],
): HTMLElementTagNameMap[K] {
    const node = doc.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
        if (key === "className") node.className = String(value);
        else if (key === "text") node.textContent = String(value);
        else if (key === "dataset") Object.assign(node.dataset, value);
        else if (key.startsWith("aria-") || key === "role") node.setAttribute(key, String(value));
        else (node as any)[key] = value;
    }
    for (const child of children) node.append(child);
    return node;
}

const STYLE_ID = "mjr-indexed-folders-style";
const STYLE = `
.mjr-if-backdrop{position:fixed;inset:0;z-index:10050;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center}
.mjr-if-dialog{width:min(860px,94vw);max-height:90vh;display:flex;flex-direction:column;gap:12px;padding:16px 18px;border-radius:12px;background:var(--comfy-menu-bg,#202020);color:var(--fg-color,#eee);border:1px solid rgba(255,255,255,.12);box-shadow:0 12px 40px rgba(0,0,0,.5);font-size:13px}
.mjr-if-dialog h2{margin:0;font-size:17px}
.mjr-if-cols{display:grid;grid-template-columns:1fr 1fr;gap:12px;min-height:0}
.mjr-if-pane{display:flex;flex-direction:column;gap:6px;min-height:0}
.mjr-if-pane textarea,.mjr-if-dialog input[type=text]{width:100%;box-sizing:border-box;background:rgba(0,0,0,.25);color:inherit;border:1px solid rgba(255,255,255,.15);border-radius:6px;padding:6px 8px;font:inherit}
.mjr-if-pane textarea{min-height:70px;resize:vertical;font-family:monospace}
.mjr-if-browser{border:1px solid rgba(255,255,255,.12);border-radius:6px;overflow:auto;max-height:220px;min-height:120px}
.mjr-if-entry{display:flex;align-items:center;gap:6px;padding:3px 8px}
.mjr-if-entry:hover{background:rgba(255,255,255,.06)}
.mjr-if-entry button{all:unset;cursor:pointer;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mjr-if-row-list{overflow:auto;max-height:260px;border:1px solid rgba(255,255,255,.12);border-radius:6px}
.mjr-if-row{display:grid;grid-template-columns:minmax(0,1fr) 180px 150px 28px;gap:8px;align-items:center;padding:5px 8px;border-bottom:1px solid rgba(255,255,255,.06)}
.mjr-if-path{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:monospace;font-size:12px}
.mjr-if-chip{font-size:11px;padding:2px 6px;border-radius:999px;text-align:center;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.mjr-if-chip[data-status=ok],.mjr-if-chip[data-status=added]{background:rgba(60,170,90,.25)}
.mjr-if-chip[data-status=pending]{background:rgba(255,255,255,.1)}
.mjr-if-chip:not([data-status=ok]):not([data-status=pending]):not([data-status=added]){background:rgba(220,140,40,.25)}
.mjr-if-toolbar{display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.mjr-if-dialog button.mjr-if-btn{cursor:pointer;padding:5px 10px;border-radius:6px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.06);color:inherit;font:inherit}
.mjr-if-dialog button.mjr-if-primary{background:var(--p-primary-color,#3b82f6);border-color:transparent;color:#fff}
.mjr-if-dialog button:disabled{opacity:.45;cursor:default}
.mjr-if-note{font-size:12px;opacity:.8;min-height:1em}
.mjr-if-footer{display:flex;justify-content:space-between;align-items:center;gap:8px}
`;

function ensureStyle(doc: Document): void {
    if (doc.getElementById(STYLE_ID)) return;
    const style = doc.createElement("style");
    style.id = STYLE_ID;
    style.textContent = STYLE;
    doc.head?.appendChild(style);
}

export function openIndexedFoldersDialog(deps: IndexedFoldersDialogDeps): Promise<IndexedFoldersDialogResult | null> {
    const doc = deps.doc || document;
    const { post, ENDPOINTS } = deps;
    const validateDelay = deps.validateDelayMs ?? 250;
    ensureStyle(doc);

    return new Promise((resolve) => {
        let rows: CandidateRow[] = [];
        let nextKey = 1;
        let validateTimer: ReturnType<typeof setTimeout> | null = null;
        let validateSeq = 0;
        let submitting = false;
        let closed = false;
        let browsePath = "";
        let browseSeq = 0;
        const checked = new Set<string>();

        const note = el(doc, "div", { className: "mjr-if-note mjr-if-status", role: "status" });
        const rowList = el(doc, "div", { className: "mjr-if-row-list", "aria-label": t("indexedFolders.selection", "Selected folders") });
        const addBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-primary mjr-if-submit", type: "button", disabled: true });
        const cancelBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-cancel", type: "button", text: t("btn.cancel", "Cancel") });
        const pasteArea = el(doc, "textarea", {
            className: "mjr-if-paste",
            placeholder: t("indexedFolders.pastePlaceholder", "/path/to/folder\n/another/folder"),
            "aria-label": t("indexedFolders.pasteLabel", "Paste folder paths, one per line"),
        });
        const pasteBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-paste-add", type: "button", text: t("indexedFolders.addPasted", "Add pasted paths") });
        const browseInput = el(doc, "input", { type: "text", className: "mjr-if-browse-path", "aria-label": t("indexedFolders.browsePath", "Folder to browse") });
        const upBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-up", type: "button", text: t("indexedFolders.up", "Up") });
        const shortcuts = el(doc, "div", { className: "mjr-if-toolbar mjr-if-shortcuts" });
        const browser = el(doc, "div", { className: "mjr-if-browser", role: "list" });
        const addCheckedBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-add-checked", type: "button", text: t("indexedFolders.addChecked", "Add checked"), disabled: true });
        const addCurrentBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-add-current", type: "button", text: t("indexedFolders.addCurrent", "Add this folder") });
        const nativeBtn = el(doc, "button", { className: "mjr-if-btn mjr-if-native", type: "button", text: t("indexedFolders.desktopPicker", "Desktop picker...") });

        const dialog = el(doc, "div", { className: "mjr-if-dialog", role: "dialog", "aria-modal": "true", "aria-label": t("indexedFolders.title", "Add indexed folders") }, [
            el(doc, "h2", { text: t("indexedFolders.title", "Add indexed folders") }),
            el(doc, "div", { className: "mjr-if-cols" }, [
                el(doc, "div", { className: "mjr-if-pane" }, [
                    el(doc, "strong", { text: t("indexedFolders.browse", "Browse") }),
                    el(doc, "div", { className: "mjr-if-toolbar" }, [browseInput, upBtn]),
                    shortcuts,
                    browser,
                    el(doc, "div", { className: "mjr-if-toolbar" }, [addCheckedBtn, addCurrentBtn, nativeBtn]),
                ]),
                el(doc, "div", { className: "mjr-if-pane" }, [
                    el(doc, "strong", { text: t("indexedFolders.paste", "Paste paths") }),
                    pasteArea,
                    el(doc, "div", { className: "mjr-if-toolbar" }, [pasteBtn]),
                ]),
            ]),
            rowList,
            el(doc, "div", { className: "mjr-if-footer" }, [note, el(doc, "div", { className: "mjr-if-toolbar" }, [cancelBtn, addBtn])]),
        ]);
        const backdrop = el(doc, "div", { className: "mjr-if-backdrop" }, [dialog]);

        const setNote = (text: string) => {
            note.textContent = text;
        };

        // Cancel is honoured only while nothing has been sent for registration.
        const requestCancel = () => {
            if (submitting) return;
            finish(null);
        };

        const finish = (value: IndexedFoldersDialogResult | null) => {
            if (closed) return;
            closed = true;
            if (validateTimer) clearTimeout(validateTimer);
            doc.removeEventListener("keydown", onKey, true);
            backdrop.remove();
            resolve(value);
        };

        const renderRows = () => {
            rowList.replaceChildren();
            if (!rows.length) {
                rowList.append(el(doc, "div", { className: "mjr-if-note", style: "padding:10px", text: t("indexedFolders.empty", "No folders selected yet.") }));
            }
            for (const row of rows) {
                const label = el(doc, "input", { type: "text", value: row.label, className: "mjr-if-label", "aria-label": t("indexedFolders.label", "Label") });
                label.addEventListener("input", () => {
                    row.label = label.value;
                    row.labelEdited = true;
                });
                const remove = el(doc, "button", { className: "mjr-if-btn mjr-if-remove", type: "button", text: "x", title: t("indexedFolders.remove", "Remove from selection") });
                remove.addEventListener("click", () => {
                    rows = rows.filter((r) => r.key !== row.key);
                    renderRows();
                    scheduleValidate();
                });
                const chip = el(doc, "span", { className: "mjr-if-chip", dataset: { status: row.status }, text: statusText(row.status), title: row.message || statusText(row.status) });
                rowList.append(
                    el(doc, "div", { className: "mjr-if-row", dataset: { status: row.status } }, [
                        el(doc, "span", { className: "mjr-if-path", text: row.path || row.input, title: row.message || row.path || row.input }),
                        label,
                        chip,
                        remove,
                    ]),
                );
            }
            const valid = countValid(rows);
            addBtn.disabled = submitting || valid === 0;
            cancelBtn.disabled = submitting;
            addBtn.textContent = valid === 1
                ? t("indexedFolders.addOne", "Add 1 valid folder")
                : t("indexedFolders.addMany", `Add ${valid} valid folders`, { count: valid });
        };

        const validateNow = async () => {
            const seq = ++validateSeq;
            if (!rows.length) {
                renderRows();
                return;
            }
            const snapshot = rows.map((row) => ({ path: row.input, label: row.labelEdited ? row.label : "" }));
            try {
                const res = await post(ENDPOINTS.CUSTOM_ROOTS_VALIDATE, { items: snapshot });
                if (seq !== validateSeq || closed) return;
                if (res?.ok) {
                    rows = applyValidation(rows, res.data);
                } else {
                    setNote(String(res?.error || t("indexedFolders.validateFailed", "Could not check folders")));
                }
            } catch (e) {
                console.debug?.(e);
                setNote(t("indexedFolders.validateFailed", "Could not check folders"));
            }
            renderRows();
        };

        function scheduleValidate() {
            if (validateTimer) clearTimeout(validateTimer);
            for (const row of rows) if (row.status !== "added") row.status = "pending";
            renderRows();
            validateTimer = setTimeout(() => {
                validateTimer = null;
                void validateNow();
            }, validateDelay);
        }

        const addPaths = (paths: string[]) => {
            const clean = paths.map((p) => String(p || "").trim()).filter(Boolean);
            if (!clean.length) return;
            for (const input of clean) {
                rows.push({ key: nextKey++, input, path: input, label: "", labelEdited: false, status: "pending", message: "" });
            }
            setNote("");
            scheduleValidate();
        };

        const renderBrowser = (data: any) => {
            browsePath = String(data?.path || "");
            browseInput.value = browsePath;
            upBtn.disabled = !data?.parent;
            upBtn.dataset.parent = String(data?.parent || "");
            browser.replaceChildren();
            checked.clear();
            addCheckedBtn.disabled = true;
            const entries = Array.isArray(data?.entries) ? data.entries : [];
            if (!entries.length) {
                browser.append(el(doc, "div", { className: "mjr-if-note", style: "padding:8px", text: t("indexedFolders.noSubfolders", "No subfolders") }));
            }
            for (const entry of entries) {
                const path = String(entry?.path || "");
                const box = el(doc, "input", { type: "checkbox", "aria-label": String(entry?.name || path) });
                box.addEventListener("change", () => {
                    if (box.checked) checked.add(path);
                    else checked.delete(path);
                    addCheckedBtn.disabled = checked.size === 0;
                });
                const open = el(doc, "button", { type: "button", className: "mjr-if-open", text: String(entry?.name || path), title: path });
                open.addEventListener("click", () => void browseTo(path));
                browser.append(el(doc, "div", { className: "mjr-if-entry", role: "listitem" }, [box, open]));
            }
            if (data?.truncated) {
                browser.append(el(doc, "div", { className: "mjr-if-note", style: "padding:8px", text: t("indexedFolders.truncated", "List truncated; type a path to narrow it.") }));
            }
            if (!shortcuts.childElementCount && Array.isArray(data?.shortcuts)) {
                for (const sc of data.shortcuts) {
                    const btn = el(doc, "button", { className: "mjr-if-btn mjr-if-shortcut", type: "button", text: String(sc?.label || sc?.path), title: String(sc?.path || "") });
                    btn.addEventListener("click", () => void browseTo(String(sc?.path || "")));
                    shortcuts.append(btn);
                }
            }
        };

        async function browseTo(path: string) {
            const seq = ++browseSeq;
            try {
                const res = await post(ENDPOINTS.LIST_DIRS, { path });
                // Ignore a slower earlier listing (for example the initial home folder).
                if (closed || seq !== browseSeq) return;
                if (res?.ok) {
                    renderBrowser(res.data);
                    return;
                }
                setNote(String(res?.error || t("indexedFolders.browseFailed", "Cannot open that folder")));
            } catch (e) {
                console.debug?.(e);
                setNote(t("indexedFolders.browseUnavailable", "Folder browsing is unavailable; paste paths instead."));
            }
        }

        const onKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                event.preventDefault();
                event.stopPropagation();
                requestCancel();
            }
        };

        pasteBtn.addEventListener("click", () => {
            addPaths(parsePastedPaths(pasteArea.value));
            pasteArea.value = "";
        });
        // Typing a path supersedes any listing still in flight, so a late
        // response cannot overwrite what the user is entering.
        browseInput.addEventListener("input", () => {
            browseSeq++;
        });
        browseInput.addEventListener("keydown", (event) => {
            if (event.key === "Enter") void browseTo(browseInput.value);
        });
        upBtn.addEventListener("click", () => {
            const parent = upBtn.dataset.parent || "";
            if (parent) void browseTo(parent);
        });
        addCheckedBtn.addEventListener("click", () => addPaths([...checked]));
        addCurrentBtn.addEventListener("click", () => {
            if (browsePath) addPaths([browsePath]);
        });
        nativeBtn.addEventListener("click", async () => {
            nativeBtn.disabled = true;
            setNote(t("indexedFolders.pickerOpen", "Waiting for the desktop folder picker..."));
            try {
                const res = await post(ENDPOINTS.BROWSE_FOLDER, {});
                if (closed) return;
                if (res?.ok && res?.data?.path) {
                    addPaths([String(res.data.path)]);
                    setNote("");
                } else if (res?.code === "CANCELLED") {
                    setNote("");
                } else {
                    setNote(t("indexedFolders.pickerUnavailable", "Desktop picker unavailable; browse or paste paths here."));
                }
            } catch (e) {
                console.debug?.(e);
                setNote(t("indexedFolders.pickerUnavailable", "Desktop picker unavailable; browse or paste paths here."));
            } finally {
                nativeBtn.disabled = false;
            }
        });
        cancelBtn.addEventListener("click", requestCancel);
        backdrop.addEventListener("mousedown", (event) => {
            if (event.target === backdrop) requestCancel();
        });
        addBtn.addEventListener("click", async () => {
            if (submitting || closed) return;
            if (validateTimer) {
                clearTimeout(validateTimer);
                validateTimer = null;
                await validateNow();
            }
            // The user may have cancelled while the last check was running.
            if (closed) return;
            const valid = rows.filter((row) => row.status === "ok");
            if (!valid.length || submitting) return;
            submitting = true;
            renderRows();
            try {
                const res = await post(ENDPOINTS.CUSTOM_ROOTS_BATCH, {
                    items: valid.map((row) => ({ path: row.path, label: row.label.trim() || undefined })),
                });
                if (!res?.ok) {
                    setNote(String(res?.error || t("toast.failedAddFolder", "Failed to add folders")));
                    submitting = false;
                    await validateNow();
                    return;
                }
                finish({ added: res.data?.added || [], results: res.data?.results || [] });
            } catch (e) {
                console.debug?.(e);
                setNote(t("toast.failedAddFolder", "Failed to add folders"));
                submitting = false;
                renderRows();
            }
        });

        doc.addEventListener("keydown", onKey, true);
        doc.body.appendChild(backdrop);
        renderRows();
        void browseTo("");
        try {
            pasteArea.focus();
        } catch {
            /* focus is best-effort */
        }
    });
}
