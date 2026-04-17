"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Search,
  PlusSquare,
  Heart,
  Send,
  Menu,
} from "lucide-react";
import { currentUser } from "@/lib/mockData";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

const navItems = [
  { href: "/Feed", icon: Home, label: "Home" },
  { href: "/explore", icon: Search, label: "Explore" },
  { href: "/create", icon: PlusSquare, label: "Create" },
  { href: "/messages", icon: Send, label: "Messages" },
  { href: "/activity", icon: Heart, label: "Notifications" },
];

export function DesktopSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex flex-col fixed left-0 top-0 h-full w-[72px] xl:w-[244px] border-r border-gray-200 bg-white px-3 py-8 z-50">

      {/* LOGO */}
      <div className="mb-10 px-3">
        <h1 className="hidden xl:block text-xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
          BharatDekho
        </h1>
        <div className="xl:hidden flex justify-center">
          <span className="text-2xl font-bold bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
            I
          </span>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-4 px-3 py-3 rounded-lg transition-all duration-200
              ${isActive
                ? "font-bold bg-gray-100 text-black"
                : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="hidden xl:block text-[15px]">
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* DIVIDER */}
      <div className="h-px bg-gray-200 my-3" />

      {/* PROFILE + MORE */}
      <div className="flex flex-col gap-1">

        <Link
          href="/me"
          className={`flex items-center gap-4 px-3 py-3 rounded-lg
          ${pathname === "/profile"
            ? "font-bold bg-gray-100"
            : "hover:bg-gray-100"
          }`}
        >
          <Avatar className="w-6 h-6">
            <AvatarImage src={currentUser.profile_picture} />
            <AvatarFallback>
              {currentUser.username[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <span className="hidden xl:block text-[15px]">
            Profile
          </span>
        </Link>

        <button className="flex items-center gap-4 px-3 py-3 rounded-lg text-gray-700 hover:bg-gray-100">
          <Menu className="w-6 h-6" />
          <span className="hidden xl:block text-[15px]">More</span>
        </button>
      </div>
    </aside>
  );
}