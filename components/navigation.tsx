"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Features", href: "/features" },
  { name: "Planner", href: "/planner" },
  { name: "Assistant", href: "/assistant" },
  { name: "Progress", href: "/progress" },
  { name: "Reports", href: "/reports" },
  { name: "Team", href: "/team" },
  { name: "Contact", href: "/contact" },
];

interface NavigationProps {
  className?: string;
  onLinkClick?: () => void;
}

export function Navigation({ className, onLinkClick }: NavigationProps) {
  const pathname = usePathname();

  return (
    <nav className={cn("flex items-center gap-6", className)}>
      {navLinks.map((link) => {
        const isActive = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onLinkClick}
            className={cn(
              "text-sm font-medium transition-colors hover:text-primary",
              isActive && "text-primary"
            )}
          >
            {link.name}
          </Link>
        );
      })}
    </nav>
  );
}

