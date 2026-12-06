"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  CalendarDays,
  ExternalLink,
  Globe2,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Smartphone,
  Sprout,
  X,
  type LucideIcon,
} from "lucide-react";
import { signOutAdmin } from "@/app/admin/actions";
import { listAdminResources } from "@/lib/admin/resources";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  events: CalendarDays,
  apps: Smartphone,
  websites: Globe2,
  "farmer-stories": Sprout,
  schemes: Landmark,
  learning: GraduationCap,
};

type NavItem = {
  href: string;
  label: string;
  icon: LucideIcon;
  exact?: boolean;
};

export function AdminShell({
  children,
  name,
  email,
  role,
}: {
  children: React.ReactNode;
  name: string;
  email: string | null;
  role: string;
}) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const resources = listAdminResources();

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: "Overview",
      items: [
        {
          href: "/admin",
          label: "Dashboard",
          icon: LayoutDashboard,
          exact: true,
        },
      ],
    },
    {
      title: "Content",
      items: resources.map((resource) => ({
        href: resource.listPath,
        label: resource.label,
        icon: iconMap[resource.slug] ?? LayoutDashboard,
      })),
    },
    {
      title: "Moderation",
      items: [{ href: "/admin/news", label: "News queue", icon: Newspaper }],
    },
  ];

  const flatItems = groups.flatMap((group) => group.items);
  const activeItem = flatItems
    .filter((item) =>
      item.exact
        ? pathname === item.href
        : pathname === item.href || pathname.startsWith(`${item.href}/`),
    )
    .sort((a, b) => b.href.length - a.href.length)[0];

  const initials = (name || email || "A")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const sidebar = (
    <div className="flex h-full flex-col bg-forest text-ivory">
      <div className="flex items-center justify-between gap-3 px-5 py-5">
        <Link
          href="/admin"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-gold">
            <Sprout className="h-5 w-5" aria-hidden />
          </span>
          <span>
            <span className="block text-sm font-semibold leading-tight">
              Mana Raithu Nestham
            </span>
            <span className="block text-[11px] uppercase tracking-wider text-ivory/60">
              Community admin
            </span>
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-md p-1.5 text-ivory/70 hover:bg-white/10 hover:text-white lg:hidden"
          aria-label="Close menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-4">
        {groups.map((group) => (
          <div key={group.title}>
            <p className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ivory/45">
              {group.title}
            </p>
            <ul className="space-y-1">
              {group.items.map((item) => {
                const active =
                  activeItem?.href === item.href &&
                  (item.exact
                    ? pathname === item.href
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`));

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition",
                        active
                          ? "bg-white/15 font-semibold text-white"
                          : "text-ivory/75 hover:bg-white/10 hover:text-white",
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" aria-hidden />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-white/10 p-3">
        <Link
          href="/en"
          target="_blank"
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ivory/65 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-3.5 w-3.5" aria-hidden />
          View public site
        </Link>
        <div className="mt-2 flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2.5">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest-dark">
            {initials}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{name}</p>
            <p className="truncate text-[11px] capitalize text-ivory/55">
              {role}
              {email ? ` · ${email}` : ""}
            </p>
          </div>
          <form action={signOutAdmin}>
            <button
              type="submit"
              className="rounded-md p-1.5 text-ivory/60 transition hover:bg-white/10 hover:text-white"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-warm-ivory">
      {mobileOpen ? (
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 z-40 bg-charcoal/50 backdrop-blur-sm lg:hidden"
          aria-label="Close menu overlay"
        />
      ) : null}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transition-transform duration-200 lg:translate-x-0",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {sidebar}
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-charcoal/10 bg-white/85 backdrop-blur">
          <div className="flex h-14 items-center gap-3 px-4 sm:px-6 lg:px-8">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-md p-2 text-charcoal/70 transition hover:bg-sand lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-charcoal">
                {activeItem?.label ?? "Admin"}
              </p>
            </div>
            <span className="hidden rounded-full border border-charcoal/10 bg-sand px-3 py-1 text-[11px] font-medium capitalize text-charcoal/65 sm:inline">
              {role}
            </span>
          </div>
        </header>

        <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}
