import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";

// ============================================================
// AizenLogo Component
// Single Responsibility: Display brand logo
// ============================================================

interface AizenLogoProps {
  collapsed?: boolean;
  className?: string;
  showText?: boolean;
}

export function AizenLogo({ collapsed = false, className, showText = true }: AizenLogoProps) {
  return (
    <Link
      href="/dashboard"
      className={cn(
        "flex items-center gap-2 font-semibold",
        className
      )}
    >
      <Image
        src="/aizen-logo.webp"
        alt="AIzen Logo"
        width={collapsed ? 32 : 100}
        height={collapsed ? 32 : 32}
        className={cn(
          "object-contain transition-all",
          collapsed ? "w-8 h-8" : "w-auto h-8"
        )}
        priority
      />
      {!collapsed && showText && (
        <span className="sr-only">AIzen</span>
      )}
    </Link>
  );
}
