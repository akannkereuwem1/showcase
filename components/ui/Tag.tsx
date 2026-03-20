import React from "react";

interface TagProps {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
  style?: React.CSSProperties;
}

export default function Tag({
  children,
  active = false,
  onClick,
  size = "md",
  style,
}: TagProps) {
  const fontSize = size === "sm" ? "0.65rem" : "0.72rem";
  const padding = size === "sm" ? "2px 8px" : "3px 10px";

  return (
    <span
      className={`tag ${active ? "active" : ""}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => { if (e.key === "Enter" || e.key === " ") onClick(); }
          : undefined
      }
      style={{ fontSize, padding, cursor: onClick ? "pointer" : "default", ...style }}
    >
      {children}
    </span>
  );
}
