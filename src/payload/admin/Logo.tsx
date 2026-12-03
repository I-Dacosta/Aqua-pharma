// Login and "create first user" screen logo.
export function Logo() {
    return (
        <div className="ap-admin-logo">
            {/* eslint-disable-next-line @next/next/no-img-element -- static brand asset inside the Payload admin */}
            <img src="/Aqua-Pharma-white.svg" alt="Aqua Pharma" width={180} height={56} />
            <span>Content admin</span>
        </div>
    );
}
