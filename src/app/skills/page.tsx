import { Zap, Code, Terminal, Workflow } from "lucide-react";

const skills = [
    { name: "Email Monitoring", description: "Scans inbox for high-priority emails daily.", active: true },
    { name: "Calendar Sync", description: "Syncs Google Calendar events with internal schedule.", active: true },
    { name: "Slack Summarizer", description: "Summarizes channel activity every 4 hours.", active: true },
    { name: "Competitor Tracking", description: "Checks competitor websites for changes.", active: false },
];

export default function SkillsPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-white tracking-tight">Skills</h1>
                    <p className="text-slate-400 mt-1">Manage automated workflows and capabilities.</p>
                </div>
                <button className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition-colors flex items-center gap-2 font-medium text-sm">
                    <Zap size={16} />
                    New Skill
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {skills.map((skill, i) => (
                    <div key={i} className="glass-panel p-6 flex flex-col justify-between hover:bg-white/5 transition-colors group">
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                                    <Workflow size={24} />
                                </div>
                                <div className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${skill.active ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-700 text-slate-400'}`}>
                                    {skill.active ? 'Active' : 'Inactive'}
                                </div>
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{skill.name}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed group-hover:text-slate-300">
                                {skill.description}
                            </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center">
                            <span className="text-xs text-slate-500 font-mono">v1.0.2</span>
                            <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">Configure</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
