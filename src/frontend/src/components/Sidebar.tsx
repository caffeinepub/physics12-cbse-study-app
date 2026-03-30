import {
  Atom,
  BookOpen,
  FileText,
  HelpCircle,
  LayoutDashboard,
  LifeBuoy,
  Sigma,
  TrendingUp,
} from "lucide-react";
import type { NavPage } from "../App";

const navItems: {
  id: NavPage;
  label: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "ncert", label: "NCERT Solutions", icon: BookOpen },
  { id: "revision", label: "Revision Notes", icon: FileText },
  { id: "pyq", label: "PYQ Bank", icon: HelpCircle },
  { id: "formulas", label: "Formulas", icon: Sigma },
  { id: "progress", label: "Progress", icon: TrendingUp },
];

interface SidebarProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
}

export default function Sidebar({ activePage, onNavigate }: SidebarProps) {
  return (
    <aside className="w-64 flex-shrink-0 bg-sidebar flex flex-col h-full">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-sidebar-border">
        <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center flex-shrink-0">
          <Atom className="w-5 h-5 text-white" />
        </div>
        <div>
          <span className="text-sidebar-foreground font-bold text-lg leading-tight">
            PhysicsPro
          </span>
          <p className="text-sidebar-foreground/50 text-xs">Class 12 CBSE</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1" aria-label="Main navigation">
        {navItems.map((item) => {
          const isActive = activePage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              data-ocid={`nav.${item.id}.link`}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              }`}
            >
              <item.icon className="w-4 h-4 flex-shrink-0" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Support */}
      <div className="px-3 pb-4 border-t border-sidebar-border pt-4">
        <button
          type="button"
          data-ocid="nav.support.link"
          className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium text-sidebar-foreground/50 hover:bg-sidebar-accent hover:text-sidebar-foreground transition-colors"
        >
          <LifeBuoy className="w-4 h-4" />
          Support
        </button>
        <p className="text-center text-sidebar-foreground/30 text-xs mt-3 px-2">
          &copy; {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-sidebar-foreground/60"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
