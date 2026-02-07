import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
    title: string;
    value: string | number;
    subtext: string;
    icon: LucideIcon;
    colorClass?: string; // e.g. "text-indigo-500"
    bgIconClass?: string; // e.g. "text-indigo-500/10"
    borderClass?: string; // e.g. "border-indigo-500/30"
}

export function StatCard({
    title,
    value,
    subtext,
    icon: Icon,
    colorClass = "text-orange-600",
    bgIconClass = "bg-orange-100",
    borderClass = "border-orange-200"
}: StatCardProps) {
    return (
        <div
            className="glass-panel p-6 relative overflow-hidden group hover:border-orange-300 transition-colors duration-300 min-h-[160px]"
        >
            <div className={cn(
                "absolute -right-4 -top-4 p-4 opacity-10 transform rotate-12 group-hover:scale-110 group-hover:rotate-0 transition-all duration-500",
                colorClass
            )}>
                <Icon size={100} strokeWidth={1} />
            </div>

            <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex items-center space-x-3 mb-4">
                    <div className={cn("p-2 rounded-lg border", bgIconClass, borderClass, colorClass)}>
                        <Icon size={20} />
                    </div>
                    <h3 className="text-sm font-medium text-slate-500 group-hover:text-slate-800 transition-colors">{title}</h3>
                </div>

                <div>
                    <div className="text-4xl font-bold text-slate-800 mb-1 tracking-tight">{value}</div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider group-hover:text-orange-600 transition-colors">{subtext}</p>
                </div>
            </div>

            <div className={cn("absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300", colorClass)} />
        </div>
    );
}
