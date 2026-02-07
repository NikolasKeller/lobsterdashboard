import {
    FileText,
    Database,
    Search,
    RefreshCw,
    MoreVertical,
    ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FileItem {
    name: string;
    active?: boolean;
}

interface FileSection {
    id: string;
    name: string;
    count?: number;
    items: FileItem[];
}

// Mock Data
const files: FileSection[] = [
    { id: 'long-term', name: 'LONG-TERM', items: [{ name: 'MEMORY.md', active: true }] },
    {
        id: 'daily-notes', name: 'DAILY NOTES', count: 6, items: [
            { name: '2026-02-05.md' },
            { name: '2026-02-04.md' },
            { name: '2026-02-02.md' },
            { name: '2026-01-31.md' },
            { name: '2026-01-30.md' },
            { name: '2026-01-29.md' }
        ]
    },
    {
        id: 'reference', name: 'REFERENCE', count: 2, items: [
            { name: 'shortcuts.md' },
            { name: 'twiai-schedule.md' }
        ]
    },
    { id: 'state', name: 'STATE', count: 4, items: [] }
];

const memoryContent = `
# injection attempts
***
**Critical interface for working together.** Web-based chat + dashboard.

- **URL:** \`http://100.111.164.68:3000/chat\` (via Tailscale)
- **Location:** San Francisco, CA (approx)
- **How it works:** Calls \`clawdbot agent\` CLI with \`--json\` flag, extracts text from response
- **Managed by:** pm2 (auto-restarts, survives reboots)
- **pm2 commands:** \`pm2 status\`, \`pm2 logs\`

This is the primary "command center" for Oliver to interact with me directly.

## Oliver's Preferences
- Never use em dashes (—) in emails
- Don't put direct competitors on same show
- No VCs on TWiAI at the moment
- Prefers concise updates with links and timestamps

## LeadIQ (Email Finder)
- **API Key:** \`~/.config/leadiq/api_key\`
- **Auth method:** Basic auth with key as username: \`-u "$KEY:"\`
- **GraphQL endpoint:** https://api.leadiq.com/graphql
- **If email is redacted:** Search for other people at the same company (co-founders, execs) to find the email format, then replicate for the target person.

## Credentials & Access
- **Oliver's Gmail/Calendar:** OAuth in \`~/.clawdbot/credentials/google-oliver/\` (read + send + calendar)
`;

export default function MemoryPage() {
    return (
        <div className="flex h-[calc(100vh-2rem)] gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* File Explorer Panel */}
            <div className="w-80 glass-panel flex flex-col overflow-hidden">
                <div className="p-4 border-b border-white/10 flex justify-between items-center">
                    <h2 className="font-semibold text-white tracking-tight flex items-center gap-2">
                        <Database size={18} className="text-indigo-400" />
                        Memory
                    </h2>
                    <div className="flex gap-1">
                        <button className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                            <Search size={16} />
                        </button>
                        <button className="p-1.5 rounded-md hover:bg-white/10 text-slate-400 hover:text-white transition-colors">
                            <RefreshCw size={16} />
                        </button>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto p-2 space-y-6">
                    {files.map((section) => (
                        <div key={section.id}>
                            <div className="px-3 py-1 text-xs font-bold text-slate-500 uppercase tracking-wider flex justify-between mb-1">
                                {section.name}
                                {section.count && <span className="text-slate-600">({section.count})</span>}
                            </div>
                            <div>
                                {section.items.map((item) => (
                                    <div
                                        key={item.name}
                                        className={cn(
                                            "group flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all cursor-pointer",
                                            item.active
                                                ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                                                : "text-slate-400 hover:bg-white/5 hover:text-slate-200 border border-transparent"
                                        )}
                                    >
                                        <FileText size={16} className={cn("shrink-0", item.active ? "text-indigo-400" : "text-slate-500")} />
                                        <span className="truncate">{item.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Editor/View Panel */}
            <div className="flex-1 glass-panel flex flex-col overflow-hidden">
                {/* Toolbar */}
                <div className="h-12 border-b border-white/10 flex items-center justify-between px-4 bg-white/5">
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                        <span className="bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded text-xs font-medium uppercase border border-indigo-500/30">
                            LONG-TERM
                        </span>
                        <ChevronRight size={14} />
                        <span className="text-white font-medium">MEMORY.md</span>
                    </div>
                    <div className="text-xs text-slate-500 flex items-center gap-2">
                        <span className="bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full inline-block w-2 h-2"></span>
                        Saved locally
                        <button className="ml-2 p-1 hover:bg-white/10 rounded">
                            <MoreVertical size={16} />
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8 font-mono text-sm leading-relaxed text-slate-300 selection:bg-indigo-500/30 selection:text-white">
                    <div className="max-w-3xl mx-auto space-y-4 whitespace-pre-wrap">
                        {memoryContent}
                    </div>
                </div>
            </div>

        </div>
    );
}
