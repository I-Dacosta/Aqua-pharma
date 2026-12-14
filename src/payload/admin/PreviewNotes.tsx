"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLivePreviewContext } from "@payloadcms/ui";
import { Check, LockKeyhole, MessageSquarePlus, StickyNote, X } from "lucide-react";
import type { DesignNote } from "../../payload-types";
import { anchorAt, locateNote } from "./note-anchor";

type Item = Pick<DesignNote, "id" | "target" | "anchor" | "note" | "status">;
type Draft = Omit<Item, "id"> & { id?: number };
type Point = { left: number; top: number };

async function pageNotes(page: string, locale: string, signal: AbortSignal) {
    const query = new URLSearchParams({ "where[page][equals]": page, "where[locale][equals]": locale,
        sort: "id", limit: "100", depth: "0" });
    const items: Item[] = [];
    for (let n = 1; ; n++) {
        query.set("page", String(n));
        const res = await fetch("/api/design-notes?" + query, { signal, cache: "no-store" });
        if (!res.ok) throw Error("Could not load page notes.");
        const data = await res.json();
        items.push(...data.docs);
        if (!data.hasNextPage) return items;
    }
}

export function PreviewNotes({ page, locale }: { page: string; locale: string }) {
    const { iframeRef, loadedURL } = useLivePreviewContext();
    const [doc, setDoc] = useState<Document | null>(null);
    const [items, setItems] = useState<Item[]>([]);
    const [loaded, setLoaded] = useState(false);
    const [placing, setPlacing] = useState(false);
    const [draft, setDraft] = useState<Draft | null>(null);
    const [value, setValue] = useState("");
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);
    const [busy, setBusy] = useState(false);
    const [points, setPoints] = useState<Record<string, Point>>({});
    const add = useRef<HTMLButtonElement>(null);
    const textarea = useRef<HTMLTextAreaElement>(null);
    const dirty = draft !== null && value !== draft.note;

    useEffect(() => {
        const frame = iframeRef.current;
        if (!frame) return;
        const attach = () => {
            const next = frame.contentDocument;
            setDoc(next?.location.pathname.startsWith("/editor-preview/") ? next : null);
        };
        attach();
        frame.addEventListener("load", attach);
        return () => frame.removeEventListener("load", attach);
    }, [iframeRef, loadedURL]);

    useEffect(() => {
        const controller = new AbortController();
        pageNotes(page, locale, controller.signal).then(rows => {
            if (!controller.signal.aborted) { setItems(rows); setLoaded(true); }
        }).catch(() => { if (!controller.signal.aborted) setError("Could not load page notes."); });
        return () => controller.abort();
    }, [page, locale, retry]);

    useEffect(() => {
        if (!dirty) return;
        const protect = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
        window.addEventListener("beforeunload", protect);
        return () => window.removeEventListener("beforeunload", protect);
    }, [dirty]);

    useEffect(() => {
        if (!placing || !doc?.defaultView) return;
        const win = doc.defaultView;
        const place = (ev: MouseEvent | KeyboardEvent) => {
            const el = (ev.target as Element | null)?.closest?.("*");
            if (!el || el.closest("[data-ap-note-layer]")) return;
            if ("key" in ev && !["Enter", " ", "Escape"].includes(ev.key)) return;
            ev.preventDefault();
            ev.stopImmediatePropagation();
            setPlacing(false);
            if ("key" in ev && ev.key === "Escape") { add.current?.focus(); return; }
            const location = "clientX" in ev && ev.detail ? anchorAt(el, ev.clientX, ev.clientY) : anchorAt(el);
            setDraft({ ...location, note: "", status: "open" });
            setValue("");
            setError("");
        };
        doc.documentElement.setAttribute("data-ap-note-mode", "");
        win.addEventListener("click", place, true);
        win.addEventListener("keydown", place, true);
        return () => {
            doc.documentElement.removeAttribute("data-ap-note-mode");
            win.removeEventListener("click", place, true);
            win.removeEventListener("keydown", place, true);
        };
    }, [placing, doc]);

    useLayoutEffect(() => {
        if (!doc?.defaultView || !doc.body || (!draft && !items.some(item => item.status === "open"))) return;
        const win = doc.defaultView;
        let frame = 0;
        const measure = () => {
            frame = 0;
            const next: Record<string, Point> = {};
            const update = (id: string, item: Draft) => {
                const found = locateNote(doc, item);
                const rect = found?.el.getBoundingClientRect();
                if (found && rect?.width && rect.height) next[id] = {
                    left: Math.max(18, Math.min(doc.documentElement.clientWidth - 18, Math.round(rect.left + rect.width * found.x + win.scrollX))),
                    top: Math.round(rect.top + rect.height * found.y + win.scrollY),
                };
            };
            for (const item of items) if (item.status === "open") update(String(item.id), item);
            if (draft) {
                update("draft", draft);
                const p = next.draft ?? { left: win.scrollX + 12, top: win.scrollY + 12 };
                const width = doc.documentElement.clientWidth;
                const popup = doc.querySelector("[data-ap-note-dialog]")?.getBoundingClientRect();
                const h = popup?.height || 230;
                next.popup = { left: Math.max(8, Math.min(p.left + 18, width - Math.min(296, width - 16) - 8)),
                    top: Math.max(8, p.top + 22 + h <= win.scrollY + win.innerHeight ? p.top + 22 : p.top - h - 18) };
            }
            setPoints(prev => Object.keys(prev).length === Object.keys(next).length &&
                Object.keys(next).every(k => prev[k]?.left === next[k].left && prev[k]?.top === next[k].top) ? prev : next);
        };
        const schedule = () => { if (!frame) frame = win.requestAnimationFrame(measure); };
        const resize = new ResizeObserver(schedule);
        resize.observe(doc.body);
        const dialog = doc.querySelector("[data-ap-note-dialog]");
        if (dialog) resize.observe(dialog);
        const changes = new MutationObserver(schedule);
        const content = doc.querySelector(".ap-preview-page");
        if (content) changes.observe(content, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["hidden","class","data-visual-field"] });
        win.addEventListener("resize", schedule);
        win.addEventListener("scroll", schedule, true);
        measure();
        return () => { resize.disconnect(); changes.disconnect(); win.cancelAnimationFrame(frame);
            win.removeEventListener("resize", schedule); win.removeEventListener("scroll", schedule, true); };
    }, [doc, draft, items]);

    useEffect(() => { if (draft) textarea.current?.focus({ preventScroll: true }); }, [draft, doc]);

    function open(item: Item, scroll = false) {
        if (busy || (dirty && !window.confirm("Discard your unsaved note changes?"))) return;
        if (scroll && doc) {
            const found = locateNote(doc, item);
            if (found && doc.defaultView) {
                const win = doc.defaultView, r = found.el.getBoundingClientRect();
                win.scrollTo({top: win.scrollY + r.top + r.height * found.y - win.innerHeight / 2, behavior: "instant"});
            }
        }
        setPlacing(false); setDraft(item); setValue(item.note); setError("");
    }
    function close() {
        if (busy || (dirty && !window.confirm("Discard your unsaved note changes?"))) return;
        const pin = draft?.id && doc?.getElementById("ap-note-" + draft.id);
        setDraft(null); setError("");
        (pin || add.current)?.focus({ preventScroll: true });
    }
    async function save(status: Item["status"]) {
        if (!draft || busy || !value.trim()) return;
        setBusy(true); setError("");
        try {
            const res = await fetch("/api/design-notes" + (draft.id ? "/" + draft.id : ""), {
                method: draft.id ? "PATCH" : "POST", headers: { "Content-Type": "application/json" },
                body: JSON.stringify(draft.id ? { note: value.trim(), status } :
                    { page, locale, target: draft.target, anchor: draft.anchor, note: value.trim(), status }),
            });
            if (!res.ok) throw Error();
            const item: Item = (await res.json()).doc;
            setItems(old => [...old.filter(n => n.id !== item.id), item].sort((a,b) => a.id - b.id));
            setDraft(null); setValue("");
            requestAnimationFrame(() => (doc?.getElementById("ap-note-" + item.id) ?? add.current)?.focus({ preventScroll: true }));
        } catch { setError("Could not save this note. Your text is still here."); }
        finally { setBusy(false); }
    }
    const openItems = items.filter(n => n.status === "open");
    return <>
        <button type="button" ref={add} aria-pressed={placing} disabled={!doc || !loaded || busy}
            onClick={() => { if (dirty && !window.confirm("Discard your unsaved note changes?")) return;
                setDraft(null); setValue(""); setPlacing(!placing); }}>
            <MessageSquarePlus size={15} /> Add note
        </button>
        {!!items.length && <select className="ap-note-index" aria-label="Open a page note" value="" disabled={busy}
            onChange={e => { const item = items.find(n => n.id === Number(e.target.value)); if (item) open(item, true); }}>
            <option disabled value="">Page notes ({openItems.length} open)</option>
            {(["open","resolved"] as const).map(status => <optgroup key={status} label={status === "open" ? "Open" : "Resolved"}>
                {items.filter(n => n.status === status).map(n => <option key={n.id} value={n.id}>#{n.id} · {n.target}: {n.note.slice(0,65)}</option>)}
            </optgroup>)}
        </select>}
        {placing && <span role="status">Select a spot in the preview.</span>}
        {error && !draft && <span role="alert">{error} <button type="button" onClick={() => { setError(""); setRetry(n => n + 1); }}>Retry</button></span>}
        {doc?.body && createPortal(<div data-ap-note-layer="">
            {openItems.map(n => points[n.id] && <button key={n.id} type="button" id={"ap-note-" + n.id}
                className="ap-sticker-pin" aria-label={"Open note " + n.id} title={n.target + ": " + n.note}
                style={points[n.id]} onClick={() => open(n)}>{n.id}</button>)}
            {draft && <>
                {points.draft && !draft.id && <span className="ap-sticker-pin" style={points.draft}><StickyNote size={15} /></span>}
                <div data-ap-note-dialog="" className="ap-sticker-dialog" role="dialog" aria-label={draft.id ? "Page note " + draft.id : "New page note"}
                    style={points.popup ?? {left:8,top:(doc.defaultView?.scrollY ?? 0)+8}}
                    onKeyDown={e => { if (e.key === "Escape") {e.stopPropagation(); close();} }}>
                    <div className="ap-sticker-heading"><StickyNote size={17} /><strong>{draft.id ? "Note #" + draft.id : "New note"}</strong>
                        <button type="button" aria-label="Close note" disabled={busy} onClick={close}><X size={16}/></button></div>
                    <p>{draft.target}</p>
                    <textarea aria-label="Note" ref={textarea} maxLength={4000} value={value} onChange={e => setValue(e.target.value)} />
                    {error && <p role="alert">{error}</p>}
                    <div className="ap-sticker-actions">
                        {draft.id ? <button disabled={busy || !value.trim()} type="button" onClick={() => save(draft.status === "open" ? "resolved" : "open")}>
                            <Check size={14}/>{draft.status === "open" ? "Resolve" : "Reopen"}</button> : <small><LockKeyhole size={12}/> Editors only</small>}
                        <button type="button" disabled={busy || !value.trim()} onClick={() => save(draft.status)}>Save note</button>
                    </div>
                </div>
            </>}
        </div>, doc.body)}
    </>;
}
