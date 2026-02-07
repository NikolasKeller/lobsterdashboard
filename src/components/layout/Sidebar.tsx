"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    MessageSquare,
    Dna,
    Brain,
    Zap,
    Clock,
    Calendar,
    Target,
    CheckSquare,
    ListOrdered,
    Settings,
    LayoutDashboard
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Chat', href: '/chat', icon: MessageSquare },
    { name: 'DNA', href: '/dna', icon: Dna },
    { name: 'Memory', href: '/memory', icon: Brain },
    { name: 'Skills', href: '/skills', icon: Zap },
    { name: 'Cron Jobs', href: '/cron-jobs', icon: Clock },
    { name: 'Schedule', href: '/schedule', icon: Calendar },
    { name: 'Goals', href: '/goals', icon: Target },
    { name: 'To-Do List', href: '/todo', icon: CheckSquare },
    { name: 'Mission Queue', href: '/missions', icon: ListOrdered },
    { name: 'Settings', href: '/settings', icon: Settings },
];

export function Sidebar() {
    const pathname = usePathname();

    return (
        <div className="flex h-screen w-64 flex-col bg-white border-r border-orange-100/50 m-0 overflow-hidden shadow-sm">
            {/* Header */}
            <div className="flex h-16 shrink-0 items-center px-6 border-b border-orange-50">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-500 to-red-600 mr-3 shadow-orange-200 shadow-lg" />
                <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-orange-600 to-red-600">
                    OpenClaw
                </span>
            </div>

            {/* Online Status */}
            <div className="px-6 py-4 flex items-center space-x-2 text-xs font-medium text-emerald-600">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>Online</span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 overflow-y-auto px-4 py-2 space-y-1">
                {navigation.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200",
                                isActive
                                    ? "bg-orange-50 text-orange-700 shadow-sm border border-orange-100"
                                    : "text-slate-500 hover:bg-orange-50/50 hover:text-orange-900"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                                    isActive ? "text-orange-500" : "text-slate-400 group-hover:text-orange-400"
                                )}
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* Bottom User Profile or Version */}
            <div className="p-4 border-t border-orange-50 bg-orange-50/30">
                <div className="flex items-center">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center text-xs font-bold text-orange-700 border border-orange-200">
                        U
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-medium text-slate-800">Ultron Instance</p>
                        <p className="text-xs text-slate-500">v2.4.0 (Stable)</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
