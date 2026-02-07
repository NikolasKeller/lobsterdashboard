import { Clock, PlayCircle, FolderClock } from "lucide-react";

export default function CronJobsPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Cron Jobs</h1>
                    <p className="text-slate-400 mt-1">Scheduled tasks and automated routines.</p>
                </div>
                <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-2 font-medium text-sm">
                    <Clock size={16} />
                    Add Job
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                    <div key={i} className="glass-panel p-6 flex flex-col items-center justify-center space-y-4 hover:bg-white/5 transition-colors group cursor-pointer">
                        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 transition-colors">
                            <FolderClock size={32} />
                        </div>
                        <h3 className="text-lg font-semibold text-white">Task Name {i + 1}</h3>
                        <p className="text-sm text-slate-500 text-center">Executes daily at 9:00 AM</p>
                        <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Running
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
