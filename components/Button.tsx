import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "secondary";
  className?: string;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2";
  const variants = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "border border-slate-300 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-600",
  };

  if (href) {
    return (
      <Link href={href} className={`${baseClasses} ${variants[variant]} ${className}`.trim()}>
        {children}
      </Link>
    );
  }

  return <button className={`${baseClasses} ${variants[variant]} ${className}`.trim()}>{children}</button>;
}
