import {
    RefreshCcw,
    MessageSquare,
    ChevronRight,
    BrainCircuit,
    Mail,
    Users,
    Megaphone,
    Bell,
    LucideIcon
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
    name: string;
    description: string;
    time: string;
    schedule: string; // e.g., "Mon-Fri"
    nextRun: string; // e.g., "in 26m"
    id: string;
}

interface ScheduleGroup {
    id: string;
    title: string;
    taskCount: number;
    icon: LucideIcon;
    colorClass: string;
    bgClass: string;
    tasks?: Task[];
    expanded?: boolean;
}

const scheduleGroups: ScheduleGroup[] = [
    {
        id: 'self-opt',
        title: 'Self-Optimization',
        taskCount: 2,
        icon: BrainCircuit,
        colorClass: 'text-orange-600',
        bgClass: 'bg-orange-100'
    },
    {
        id: 'daily-briefings',
        title: 'Daily Briefings',
        taskCount: 2,
        icon: Mail,
        colorClass: 'text-red-500',
        bgClass: 'bg-red-50'
    },
    {
        id: 'guest-mgmt',
        title: 'Guest Management',
        taskCount: 1,
        icon: Users,
        colorClass: 'text-amber-600',
        bgClass: 'bg-amber-100'
    },
    {
        id: 'newsletter',
        title: 'Newsletter',
        taskCount: 1,
        icon: Mail,
        colorClass: 'text-orange-500',
        bgClass: 'bg-orange-50'
    },
    {
        id: 'sales',
        title: 'Sales & Sponsors',
        taskCount: 1,
        icon: Megaphone,
        colorClass: 'text-amber-500',
        bgClass: 'bg-amber-50'
    },
    {
        id: 'attendance',
        title: 'Attendance',
        taskCount: 2,
        icon: Bell,
        colorClass: 'text-orange-700',
        bgClass: 'bg-orange-100',
        expanded: true,
        tasks: [
            {
                id: 'sod-att',
                name: 'SOD Attendance',
                description: 'Check who posted their Start of Day update in #launch-team',
                time: '12:00 PM',
                schedule: 'Mon-Fri',
                nextRun: 'Next: in 26m'
            },
            {
                id: 'eod-att',
                name: 'EOD Attendance',
                description: 'Check who posted their End of Day update (yesterday)',
                time: '2:00 PM',
                schedule: 'Mon-Fri',
                nextRun: 'Next: in 2h'
            }
        ]
    }
];

export default function SchedulePage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Schedule</h1>
                    <p className="text-slate-500 mt-1">
                        Leon&apos;s automated tasks and reminders
                    </p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg bg-white hover:bg-orange-50 text-slate-600 hover:text-orange-900 transition-colors flex items-center gap-2 border border-slate-200 font-medium text-sm shadow-sm">
                        <RefreshCcw size={16} />
                        Refresh
                    </button>
                    <button className="p-2 rounded-lg bg-white hover:bg-orange-50 text-slate-600 hover:text-orange-900 transition-colors border border-slate-200 shadow-sm">
                        <MessageSquare size={16} />
                    </button>
                </div>
            </div>

            {/* Schedule List */}
            <div className="space-y-4 max-w-5xl">
                {scheduleGroups.map((group) => (
                    <div key={group.id} className="glass-panel overflow-hidden transition-all duration-300">
                        {/* Group Header */}
                        <div className={cn(
                            "p-4 flex items-center justify-between cursor-pointer hover:bg-orange-50/50 transition-colors",
                            group.expanded ? "bg-orange-50/50 border-b border-orange-100" : ""
                        )}>
                            <div className="flex items-center gap-4">
                                <div className={cn("p-2 rounded-lg border border-transparent", group.bgClass, group.colorClass)}>
                                    <group.icon size={20} />
                                </div>
                                <div>
                                    <h3 className="text-base font-semibold text-slate-900">{group.title}</h3>
                                    <p className="text-xs text-slate-500 font-medium">{group.taskCount} {group.taskCount === 1 ? 'task' : 'tasks'}</p>
                                </div>
                            </div>
                            <ChevronRight
                                size={18}
                                className={cn(
                                    "text-slate-400 transition-transform duration-300",
                                    group.expanded ? "rotate-90 text-orange-500" : ""
                                )}
                            />
                        </div>

                        {/* Expanded Tasks */}
                        {group.expanded && group.tasks && (
                            <div className="divide-y divide-orange-100 bg-orange-50/30">
                                {group.tasks.map((task) => (
                                    <div key={task.id} className="p-4 pl-[72px] hover:bg-orange-50 transition-colors flex items-center justify-between group">
                                        <div className="flex-1">
                                            <div className="flex items-baseline gap-3 mb-1">
                                                <span className="text-orange-600 font-mono text-sm font-bold">{task.time}</span>
                                                <h4 className="text-slate-800 font-medium">{task.name}</h4>
                                            </div>
                                            <div className="flex items-start gap-4">
                                                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider w-12 pt-0.5">{task.schedule}</span>
                                                <p className="text-sm text-slate-500 group-hover:text-slate-700 transition-colors flex-1">
                                                    {task.description}
                                                </p>
                                            </div>
                                            <div className="mt-2 text-xs text-orange-500 font-medium pl-[64px]">
                                                {task.nextRun}
                                            </div>
                                        </div>
                                        <ChevronRight size={16} className="text-slate-400 group-hover:text-orange-400 transition-colors" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
