import type { ReactNode } from "react";
import "./preview.css";

export default function PreviewLayout({children}:{children:ReactNode}) {
    return <div className="ap-preview-page">{children}</div>;
}
