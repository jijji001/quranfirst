import { Link, useRouterState } from "@tanstack/react-router";
import { Home, BookOpen, MessageCircle, Compass, Sparkles, Heart } from "lucide-react";
import type { ReactNode } from "react";

export function AppShell({ children, hideNav, hideFooter }: { children: ReactNode; hideNav?: boolean; hideFooter?: boolean }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="min-h-screen flex flex-col max-w-md mx-auto relative">
      <main className={`flex-1 ${hideNav ? "" : "pb-20"}`}>{children}</main>
      {!hideFooter && (
        <footer className="py-3 text-center">
          <p className="text-[11px] text-muted-foreground inline-flex items-center gap-1">
            Created with <Heart className="h-3 w-3 text-destructive fill-current" /> by JIJJI
          </p>
        </footer>
      )}
      {!hideNav && (
        <nav className="fixed bottom-0 inset-x-0 z-40 max-w-md mx-auto border-t border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
          <ul className="grid grid-cols-5 text-xs">
            <NavItem to="/" icon={<Home className="h-5 w-5" />} label="Home" active={pathname === "/"} />
            <NavItem to="/quran" icon={<BookOpen className="h-5 w-5" />} label="Quran" active={pathname.startsWith("/quran")} />
            <NavItem to="/assistant" icon={<Sparkles className="h-5 w-5" />} label="AI" active={pathname.startsWith("/assistant")} />
            <NavItem to="/qibla" icon={<Compass className="h-5 w-5" />} label="Qibla" active={pathname.startsWith("/qibla")} />
            <NavItem to="/more" icon={<MessageCircle className="h-5 w-5" />} label="More" active={pathname.startsWith("/more")} />
          </ul>
        </nav>
      )}
    </div>
  );
}

function NavItem({
  to,
  icon,
  label,
  active,
}: {
  to: string;
  icon: ReactNode;
  label: string;
  active: boolean;
}) {
  return (
    <li>
      <Link
        to={to}
        className={`flex flex-col items-center gap-1 py-2.5 transition-colors ${
          active ? "text-primary" : "text-muted-foreground hover:text-foreground"
        }`}
      >
        {icon}
        <span className="text-[10px] font-medium">{label}</span>
      </Link>
    </li>
  );
}

export function PageHeader({
  title,
  subtitle,
  back,
}: {
  title: string;
  subtitle?: string;
  back?: string;
}) {
  return (
    <header className="px-5 pt-8 pb-4 flex items-start gap-3">
      {back && (
        <Link
          to={back}
          className="mt-1 -ml-1 h-8 w-8 grid place-items-center rounded-full hover:bg-accent"
          aria-label="Back"
        >
          ←
        </Link>
      )}
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        {subtitle && <p className="text-sm text-muted-foreground mt-0.5">{subtitle}</p>}
      </div>
    </header>
  );
}
