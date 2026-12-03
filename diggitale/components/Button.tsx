import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "black" | "outline" | "white" | "green";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button({
  children,
  href,
  variant = "black",
  className,
  type = "button",
  disabled,
}: ButtonProps) {
  const classNameString = ["btn", variant ? `btn--${variant}` : "", className ?? ""]
    .filter(Boolean)
    .join(" ");

  const label = (
    <span className="btn__label">
      <span className="btn__labelTrack">{children}</span>
    </span>
  );

  if (href) {
    return (
      <a className={classNameString} href={href}>
        {label}
      </a>
    );
  }

  return (
    <button className={classNameString} type={type} disabled={disabled}>
      {label}
    </button>
  );
}
