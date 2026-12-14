import type { DesignNote } from "../../payload-types";

export type Anchor = { region: string; element: string; x: number; y: number };
const landmarks = "section[id],header,footer,nav,main";
const detail = ".map-section__map-shell,[data-visual-field],[data-action-label],[data-news-id]";
const fraction = (n: number) => Math.max(0, Math.min(1, n));

function detailKey(el: Element) {
    if (el.matches(".map-section__map-shell")) return "map";
    for (const attr of ["data-visual-field", "data-action-label", "data-news-id"]) {
        if (el.hasAttribute(attr)) return attr + ":" + el.getAttribute(attr);
    }
    return "";
}

function detailElement(scope: Element, key: string) {
    if (!key) return scope;
    const matches = Array.from(scope.querySelectorAll(detail)).filter(el => detailKey(el) === key);
    return matches.length === 1 ? matches[0] : null;
}

export function anchorAt(el: Element, clientX?: number, clientY?: number) {
    const doc = el.ownerDocument;
    const scope = el.closest(landmarks) ?? doc.querySelector(".ap-preview-page") ?? doc.body;
    const tag = scope.tagName.toLowerCase();
    const region = scope.id ? "#" + scope.id : scope.matches(landmarks)
        ? tag + ":" + Array.from(doc.getElementsByTagName(tag)).indexOf(scope) : "page";
    const child = el.closest(detail);
    const key = child && scope.contains(child) ? detailKey(child) : "";
    const element = key && key.length <= 240 && detailElement(scope, key) === child ? key : "";
    const rect = (element ? child! : scope).getBoundingClientRect();
    const target = element === "map" ? "Global presence map" :
        el.closest("a,button,h1,h2,h3")?.getAttribute("aria-label") ||
        el.closest("a,button,h1,h2,h3")?.textContent?.trim() ||
        child?.getAttribute("data-visual-field") || scope.id || tag;
    return {
        anchor: { region, element, x: clientX === undefined ? 0.5 : fraction((clientX - rect.left) / (rect.width || 1)),
            y: clientY === undefined ? 0.5 : fraction((clientY - rect.top) / (rect.height || 1)) },
        target: (target || "Page").slice(0, 200),
    };
}

export function locateNote(doc: Document, note: Pick<DesignNote, "anchor" | "target">) {
    const a = note.anchor;
    if (a?.region && typeof a.x === "number" && typeof a.y === "number") {
        const landmark = /^(main|header|footer|nav|section):(\d+)$/.exec(a.region);
        const scope = a.region.startsWith("#") ? doc.getElementById(a.region.slice(1)) :
            landmark ? doc.getElementsByTagName(landmark[1])[Number(landmark[2])] :
            a.region === "page" ? doc.querySelector(".ap-preview-page") : null;
        const el = scope && detailElement(scope, a.element || "");
        return el ? { el, x: fraction(a.x), y: fraction(a.y) } : null;
    }
    // The previous editor saved only a human-readable location, not a click position.
    const [region, label] = note.target.split(" / ");
    const scope = doc.getElementById(region) ?? (["nav","header","footer","main"].includes(region) ? doc.querySelector(region) : null);
    const el = label === "Global presence map" ? (scope ?? doc).querySelector(".map-section__map-shell") : scope;
    return el ? { el, x: 0.05, y: 0.05 } : null;
}
