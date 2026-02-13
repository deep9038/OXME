"use client";

import { useRouter } from "next/navigation";
import { useAdmin, useAdminUser } from "@/lib/hooks/useAdmin";
import { Button, MenuIcon, LogoutIcon, UserIcon } from "@/components/ui";

interface AdminHeaderProps {
  onMenuClick?: () => void;
}

export function AdminHeader({ onMenuClick }: AdminHeaderProps) {
  const router = useRouter();
  const { logout } = useAdmin();
  const user = useAdminUser();

  const handleLogout = async () => {
    await logout();
    router.push("/admin/login");
  };

  return (
    <header className="h-16 bg-surface-card border-b border-white/10 flex items-center justify-between px-4 md:px-6">
      {/* Left side */}
      <div className="flex items-center gap-4">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="md:hidden p-2 -ml-2 text-text-secondary hover:text-text-primary"
        >
          <MenuIcon size={24} />
        </button>

        <h1 className="text-lg font-semibold text-text-primary hidden sm:block">
          Admin Portal
        </h1>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {/* User info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-rose-gold/20 flex items-center justify-center">
            <UserIcon size={16} className="text-rose-gold" />
          </div>
          <span className="text-sm text-text-secondary hidden sm:block">
            {user?.name || "Admin"}
          </span>
        </div>

        {/* Logout button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="text-text-muted hover:text-red-400"
        >
          <LogoutIcon size={18} />
          <span className="ml-2 hidden sm:inline">Logout</span>
        </Button>
      </div>
    </header>
  );
}
