"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Search, BookOpen, User, Bell } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/workers", label: "Workers", icon: Search },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/dashboard", label: "Me", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/10 bg-white/95 backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {items.map((it) => {
          const Icon = it.icon;
          const active = pathname === it.href;
          return (
            <Link key={it.href} href={it.href}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 text-[10px] font-semibold ${active ? "text-[#D9531E]" : "text-[#6B6058]"}`}>
              <Icon className="h-5 w-5" />
              {it.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
