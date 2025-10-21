import React, { JSX } from "react";

const footerStyle: React.CSSProperties = {
    padding: "12px 16px",
    textAlign: "center",
    fontSize: "14px",
    color: "#6b7280", // slate-500
    background: "transparent",
    borderTop: "1px solid rgba(0,0,0,0.06)",
};

const linkStyle: React.CSSProperties = {
    color: "inherit",
    textDecoration: "underline",
    marginLeft: 6,
};

export default function Footer(): JSX.Element {
    const year = new Date().getFullYear();

    return (
        <footer style={footerStyle} aria-label="Site footer">
            <div>
                Christmas Countdown — © {year}
                <a
                    href="https://web-dev-coders.vercel.app/home"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                    className="cursor-pointer"
                >
                    WEB Dev Coder
                </a>
            </div>
        </footer>
    );
}