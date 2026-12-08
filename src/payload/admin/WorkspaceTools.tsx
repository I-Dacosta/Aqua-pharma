"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, Maximize2, Minimize2, Monitor, MessageSquarePlus } from "lucide-react";
import {
    BulkUploadProvider,
    BulkUploadDrawer,
    useBulkUpload,
    useDocumentInfo,
    useForm,
    useFormModified,
    useListDrawer,
    useLivePreviewContext,
    useLocale,
    useModal,
} from "@payloadcms/ui";
import { actionLabels, type ActionKey } from "../action-labels";
import { sitePages } from "../site-pages";

const subscribeHeader = () => () => {};
const getHeader = () => document.querySelector(".doc-header__header");
const mediaField =
    /^(image|heroImage|teamImage|fishImage|shrimpImage|quickNav(Fish|Shrimp|Systems)Image|treatmentVideo)$/;
const mediaSlot = (el: Element) => el.closest<HTMLElement>("[data-visual-field]")?.dataset.visualField;
type Selection = { type: "note"; target: string } | { type: "label"; key: ActionKey };
export function WorkspaceTools() {
    return (
        <BulkUploadProvider drawerSlugPrefix="ap-preview">
            <Workspace />
            <BulkUploadDrawer />
        </BulkUploadProvider>
    );
}

function Workspace() {
    const { iframeRef, isLivePreviewing, loadedURL, setZoom, setBreakpoint } = useLivePreviewContext();
    const { globalSlug, collectionSlug, id } = useDocumentInfo();
    const { dispatchFields, getDataByPath, setModified } = useForm();
    const modified = useFormModified();
    const locale = useLocale().code;
    const identity = globalSlug ?? [collectionSlug, id ?? "new"].join("/");
    const [noteMode, setNoteMode] = useState(false);
    const [full, setFull] = useState(false);
    const [hd, setHd] = useState(false);
    const [width, setWidth] = useState(36);
    const [selected, select] = useState<Selection | null>(null);
    const [value, setValue] = useState("");
    const [status, setStatus] = useState("");
    const [busy, setBusy] = useState(false);
    const backHost = useSyncExternalStore(subscribeHeader, getHeader, () => null);
    const dragSource = useRef({ field: "", image: null as HTMLImageElement | null });
    const mediaPath = useRef("");
    const toolsRef = useRef<HTMLDivElement>(null);
    const { openModal } = useModal();
    const bulk = useBulkUpload();
    const [Library, , drawer] = useListDrawer({ collectionSlugs: ["media"], uploads: true });
    const assign = (path: string, asset: string | number) => {
        dispatchFields({ type: "UPDATE", path, value: asset });
        setModified(true);
    };
    const navigate = (href: string) => {
        if ((!modified && !value) || window.confirm("Leave this editor and discard unsaved changes?"))
            window.location.assign(href);
    };
    useEffect(() => {
        if (!isLivePreviewing) return;
        const frame = iframeRef.current;
        const box = frame?.closest<HTMLElement>(".live-preview-window");
        if (!box) return;
        const parent = box.parentElement!;
        parent.style.setProperty("--ap-preview-width", full ? "100%" : 100 - width + "%");
        parent.toggleAttribute("data-ap-expanded", full);
        if (hd) setBreakpoint("responsive");
        const fit = () => {
            if (hd && box.clientWidth) setZoom(Math.min(1, box.clientWidth / 1920));
        };
        fit();
        const observer = new ResizeObserver(fit);
        observer.observe(box);
        return () => {
            observer.disconnect();
            parent.style.removeProperty("--ap-preview-width");
            parent.removeAttribute("data-ap-expanded");
        };
    }, [isLivePreviewing, iframeRef, loadedURL, width, full, hd, setZoom, setBreakpoint]);

    useEffect(() => {
        const root = iframeRef.current?.contentDocument?.documentElement;
        root?.toggleAttribute("data-ap-note-mode", noteMode);
        return () => root?.removeAttribute("data-ap-note-mode");
    }, [noteMode, iframeRef, loadedURL]);

    const handlers = useRef<{
        click: (e: MouseEvent) => void;
        drag: (e: DragEvent) => void;
        over: (e: DragEvent) => void;
        drop: (e: DragEvent) => void;
    }>({ click: () => {}, drag: () => {}, over: () => {}, drop: () => {} });
    useEffect(() => {
        // Event targets belong to the iframe realm; do not use the parent window's instanceof Element.
        const target = (ev: Event) => (ev.target as Element | null)?.closest?.("*");
        const cancel = (ev: Event) => {
            ev.preventDefault();
            ev.stopImmediatePropagation();
        };
        const display = (item: Selection, initial = "") => {
            select(item);
            setValue(initial);
            setStatus("");
            setFull(false);
            requestAnimationFrame(() => toolsRef.current?.scrollIntoView({ block: "nearest" }));
        };
        const dragging = dragSource.current;
        const getAsset = async (field: string, img: HTMLImageElement | null) => {
            const existing = getDataByPath(field);
            if (typeof existing === "number" || (typeof existing === "string" && existing)) return existing;
            if (!img) throw Error("Choose an image from the library first.");
            let url = new URL(img.currentSrc || img.src, location.origin);
            if (url.origin === location.origin && url.pathname === "/_next/image")
                url = new URL(url.searchParams.get("url") || "/", location.origin);
            if (url.origin !== location.origin || !url.pathname.startsWith("/images/"))
                throw Error("Choose a library image before swapping this slot.");
            const res = await fetch(url);
            if (!res.ok) throw Error("Could not read the original image.");
            const file = await res.blob();
            if (!file.type.startsWith("image/")) throw Error("The original file is not an image.");
            const body = new FormData();
            body.append("file", file, url.pathname.split("/").pop());
            body.append("_payload", JSON.stringify({ alt: img.alt || "Page image" }));
            const upload = await fetch("/api/media?locale=" + locale, { method: "POST", body });
            if (!upload.ok) throw Error("Could not import the default image into the library.");
            return (await upload.json()).doc.id as number;
        };
        handlers.current = {
            click(e) {
                const el = target(e);
                if (!el) return;
                const button = el.closest("a,button");
                const action =
                    el.closest<HTMLElement>("[data-action-label]") ??
                    button?.querySelector<HTMLElement>("[data-action-label]");
                const key = action?.dataset.actionLabel;
                if (noteMode) {
                    cancel(e);
                    const container = el.closest("section[id],header,footer,nav");
                    const targetName = el.closest(".map-section")
                        ? "Global presence map"
                        : button?.getAttribute("aria-label") ||
                          button?.textContent?.trim() ||
                          el.closest("h1,h2,h3")?.textContent ||
                          el.tagName.toLowerCase();
                    display({
                        type: "note",
                        target: [container?.id || container?.tagName.toLowerCase(), targetName]
                            .filter(Boolean)
                            .join(" / ")
                            .slice(0, 200),
                    });
                    setNoteMode(false);
                    return;
                }
                if (key && Object.hasOwn(actionLabels, key)) {
                    cancel(e);
                    display({ type: "label", key: key as ActionKey }, action!.textContent ?? "");
                    return;
                }
                const field = mediaSlot(el);
                if (field && mediaField.test(field)) {
                    cancel(e);
                    setFull(false);
                    mediaPath.current = field;
                    drawer.setCollectionSlugs([field === "treatmentVideo" ? "videos" : "media"]);
                    drawer.openDrawer();
                    return;
                }
                if (el.closest("[data-visual-field]")) {
                    setFull(false);
                    return;
                }
                const anchor = el.closest("a");
                if (anchor && !anchor.getAttribute("href")?.startsWith("#")) {
                    cancel(e);
                    const url = new URL(anchor.href, location.href);
                    const page = url.origin === location.origin && sitePages.find((p) => p.path === url.pathname);
                    if (url.origin === location.origin && /^\/events-news\/\d+$/.test(url.pathname))
                        navigate("/admin/collections" + url.pathname + "?visualEdit=1&locale=" + locale);
                    else if (page) navigate("/admin/globals/" + page.slug + "?locale=" + locale + "&visualEdit=1");
                }
            },
            drag(e) {
                const el = target(e);
                if (!el || !e.dataTransfer) return;
                const f = mediaSlot(el);
                if (!f || !mediaField.test(f) || f === "treatmentVideo") return;
                dragging.field = f;
                dragging.image = el.closest("img") ?? el.querySelector("img");
                e.dataTransfer.setData("application/x-aqua-image", f);
                e.dataTransfer.effectAllowed = "move";
            },
            over(e) {
                const el = target(e);
                if (
                    el &&
                    mediaField.test(mediaSlot(el) ?? "") &&
                    (e.dataTransfer?.types.includes("Files") ||
                        e.dataTransfer?.types.includes("application/x-aqua-image"))
                )
                    e.preventDefault();
            },
            async drop(e) {
                const el = target(e);
                if (!el || !e.dataTransfer) return;
                const to = mediaSlot(el);
                if (!to || !mediaField.test(to)) return;
                cancel(e);
                setFull(false);
                if (e.dataTransfer.files.length) {
                    const video = to === "treatmentVideo",
                        files = e.dataTransfer.files;
                    if (
                        files.length !== 1 ||
                        !(video ? /^(video\/mp4|video\/webm)$/ : /^image\//).test(files[0].type)
                    ) {
                        setStatus(video ? "Drop one MP4 or WebM video." : "Drop one image.");
                        return;
                    }
                    const transfer = new DataTransfer();
                    transfer.items.add(files[0]);
                    const collection = video ? "videos" : "media";
                    bulk.setCollectionSlug(collection);
                    bulk.setSelectableCollections([collection]);
                    bulk.setMaxFiles(1);
                    bulk.setInitialFiles(transfer.files);
                    bulk.setOnSuccess((forms) => {
                        if (forms[0]?.doc.id) assign(to, forms[0].doc.id);
                    });
                    openModal(bulk.drawerSlug);
                    return;
                }
                if (
                    !dragging.field ||
                    e.dataTransfer.getData("application/x-aqua-image") !== dragging.field ||
                    dragging.field === to ||
                    to === "treatmentVideo"
                )
                    return;
                const from = dragging.field;
                try {
                    const [a, b] = await Promise.all([
                        getAsset(from, dragging.image),
                        getAsset(to, el.closest("img") ?? el.querySelector("img")),
                    ]);
                    assign(from, b);
                    assign(to, a);
                    setStatus("Images swapped. Save the page to keep the change.");
                } catch (error) {
                    setStatus(error instanceof Error ? error.message : "Image swap failed.");
                }
            },
        };
    });
    useEffect(() => {
        if (!isLivePreviewing) return;
        const frame = iframeRef.current;
        if (!frame) return;
        let detach = () => {};
        const attach = () => {
            detach();
            const win = frame.contentWindow;
            if (!win || !frame.contentDocument || !win.location.pathname.startsWith("/editor-preview/")) return;
            const click = (e: MouseEvent) => handlers.current.click(e),
                drag = (e: DragEvent) => handlers.current.drag(e),
                over = (e: DragEvent) => handlers.current.over(e),
                drop = (e: DragEvent) => handlers.current.drop(e);
            win.addEventListener("click", click, true);
            win.addEventListener("dragstart", drag, true);
            win.addEventListener("dragover", over, true);
            win.addEventListener("drop", drop, true);
            detach = () => {
                win.removeEventListener("click", click, true);
                win.removeEventListener("dragstart", drag, true);
                win.removeEventListener("dragover", over, true);
                win.removeEventListener("drop", drop, true);
            };
        };
        attach();
        frame.addEventListener("load", attach);
        return () => {
            detach();
            frame.removeEventListener("load", attach);
        };
    }, [iframeRef, isLivePreviewing, loadedURL]);
    async function saveSelection() {
        if (!selected || busy) return;
        setBusy(true);
        setStatus("");
        try {
            const note = selected.type === "note";
            const res = await fetch(note ? "/api/design-notes" : "/api/globals/interface-copy?locale=" + locale, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(
                    selected.type === "note"
                        ? { page: identity, locale, target: selected.target, note: value.trim() }
                        : { [selected.key]: value.trim() },
                ),
            });
            if (!res.ok) throw Error("Save failed. Check your session and try again.");
            if (selected.type === "label")
                iframeRef.current?.contentWindow?.postMessage(
                    { type: "aqua-shared-label", key: selected.key, value: value.trim() },
                    location.origin,
                );
            setStatus(note ? "Private note saved for developers." : "Shared label saved.");
            select(null);
            setValue("");
        } catch (error) {
            setStatus(error instanceof Error ? error.message : "Save failed.");
        } finally {
            setBusy(false);
        }
    }
    const back = (
        <button type="button" className="ap-button ap-back" onClick={() => navigate("/admin")}>
            <ArrowLeft size={15} />
            Dashboard
        </button>
    );
    return (
        <>
            {backHost && createPortal(back, backHost)}
            {isLivePreviewing && (
                <>
                    <div className="ap-workspace" ref={toolsRef}>
                        <div className="ap-visual-editor-label">
                            <label>
                                Visual editor{" "}
                                <select
                                    aria-label="Page to edit"
                                    value={globalSlug ?? ""}
                                    onChange={(e) =>
                                        navigate("/admin/globals/" + e.target.value + "?visualEdit=1&locale=" + locale)
                                    }
                                >
                                    {!globalSlug && <option value="">Event or news</option>}
                                    {sitePages.map((p) => (
                                        <option key={p.slug} value={p.slug}>
                                            {p.title}
                                        </option>
                                    ))}
                                </select>
                            </label>
                        </div>
                        <div className="ap-workspace__tools">
                            <button
                                title="Fit a 1920px desktop viewport"
                                aria-pressed={hd}
                                type="button"
                                onClick={() => {
                                    if (hd) setZoom(1);
                                    setHd(!hd);
                                }}
                            >
                                <Monitor size={15} />
                                HD fit
                            </button>
                            <button type="button" onClick={() => setFull(true)}>
                                <Maximize2 size={15} />
                                Full width
                            </button>
                            <button
                                type="button"
                                aria-pressed={noteMode}
                                onClick={() => {
                                    setNoteMode(!noteMode);
                                    setStatus(noteMode ? "" : "Select an element in the preview.");
                                }}
                            >
                                <MessageSquarePlus size={15} />
                                Add note
                            </button>
                        </div>
                        <label className="ap-panel-size">
                            Panel width{" "}
                            <input
                                type="range"
                                min="22"
                                max="55"
                                value={width}
                                onChange={(e) => setWidth(Number(e.target.value))}
                            />
                        </label>
                        {selected && (
                            <div className="ap-selection">
                                <label>
                                    {selected.type === "note"
                                        ? "Developer note: " + selected.target
                                        : "Shared button: " + actionLabels[selected.key]}
                                    <textarea
                                        value={value}
                                        maxLength={selected.type === "note" ? 4000 : 200}
                                        onChange={(e) => setValue(e.target.value)}
                                    />
                                </label>
                                <button
                                    type="button"
                                    disabled={busy || (selected.type === "note" && !value.trim())}
                                    onClick={saveSelection}
                                >
                                    {selected.type === "note" ? "Save private note" : "Save shared label"}
                                </button>{" "}
                                <button
                                    type="button"
                                    onClick={() => {
                                        select(null);
                                        setValue("");
                                    }}
                                >
                                    Cancel
                                </button>
                            </div>
                        )}
                        <span role="status">{status}</span>{" "}
                        <a
                            className="ap-notes-link"
                            href={"/admin/collections/design-notes?where[page][equals]=" + encodeURIComponent(identity)}
                            target="_blank"
                            rel="noreferrer"
                        >
                            View page notes
                        </a>
                    </div>
                    {full &&
                        createPortal(
                            <button type="button" className="ap-restore" onClick={() => setFull(false)}>
                                <Minimize2 size={16} />
                                Show editor
                            </button>,
                            document.body,
                        )}
                    <Library
                        allowCreate
                        onSelect={({ doc }) => {
                            if (mediaField.test(mediaPath.current)) assign(mediaPath.current, doc.id);
                            drawer.closeDrawer();
                        }}
                    />
                </>
            )}
        </>
    );
}
