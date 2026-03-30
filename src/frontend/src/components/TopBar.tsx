import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Bell, Search } from "lucide-react";

interface TopBarProps {
  searchQuery: string;
  onSearchChange: (v: string) => void;
  onSearchSubmit: () => void;
}

export default function TopBar({
  searchQuery,
  onSearchChange,
  onSearchSubmit,
}: TopBarProps) {
  return (
    <header className="bg-white border-b border-border px-6 py-3 flex items-center gap-4 flex-shrink-0">
      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          data-ocid="topbar.search_input"
          placeholder="Search questions, topics…"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSearchSubmit();
          }}
          className="pl-9 bg-background border-border text-sm"
        />
      </div>
      <div className="flex items-center gap-3 ml-auto">
        <button
          type="button"
          data-ocid="topbar.notification.button"
          className="w-9 h-9 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted transition-colors"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
        </button>
        <Avatar className="w-9 h-9">
          <AvatarFallback className="bg-primary text-primary-foreground text-sm font-semibold">
            S
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
