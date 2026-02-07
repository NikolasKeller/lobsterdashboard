import {
  Brain,
  Clock,
  Zap,
  Mail,
  Calendar,
  RefreshCcw,
  MessageSquare
} from "lucide-react";
import { StatCard } from "@/components/dashboard/StatCard";

export default function Dashboard() {
  return (
    <div className="space-y-6 animate-in fade-in zoom-in duration-500">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
          <p className="text-slate-500 mt-1 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Updated 11:22 AM
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg bg-white hover:bg-orange-50 text-slate-600 hover:text-orange-900 transition-colors flex items-center gap-2 border border-slate-200 font-medium text-sm shadow-sm">
            <RefreshCcw size={16} />
            Refresh
          </button>
          <button className="px-4 py-2 rounded-lg bg-orange-600 hover:bg-orange-500 text-white transition-colors flex items-center gap-2 font-medium text-sm shadow-lg shadow-orange-500/20">
            <MessageSquare size={16} />
            Chat
          </button>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Memory Files"
          value="13"
          subtext="6 daily, 4 state"
          icon={Brain}
          colorClass="text-orange-600"
          bgIconClass="bg-orange-100"
          borderClass="border-orange-200"
        />
        <StatCard
          title="Cron Jobs"
          value="9"
          subtext="Next: attendance/check"
          icon={Clock}
          colorClass="text-red-600"
          bgIconClass="bg-red-100"
          borderClass="border-red-200"
        />
        <StatCard
          title="Skills"
          value="13"
          subtext="Custom workflows"
          icon={Zap}
          colorClass="text-amber-600"
          bgIconClass="bg-amber-100"
          borderClass="border-amber-200"
        />
        <StatCard
          title="Unread Emails"
          value="5"
          subtext="Last 4 hours"
          icon={Mail}
          colorClass="text-rose-600"
          bgIconClass="bg-rose-100"
          borderClass="border-rose-200"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Upcoming Schedule (Col span 2) */}
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex items-center gap-2 mb-6">
            <Calendar className="text-orange-500" size={20} />
            <h2 className="text-lg font-semibold text-slate-800">Upcoming (24h)</h2>
          </div>

          <div className="space-y-4">
            {[
              { time: "11:00 AM", title: "TWIST Live Rec ZOOM - 12pm CT / 1pm ET", attendees: 10, color: "text-orange-700" },
              { time: "12:00 PM", title: "TWIAI Social Posts", attendees: 0, color: "text-slate-700" },
              { time: "2:15 PM", title: "TWIAI Social Posts", attendees: 0, color: "text-slate-700" },
              { time: "2:30 PM", title: "Diligence Jam", attendees: 4, color: "text-red-700" },
              { time: "3:00 PM", title: "QS Party [if ITM ends early]", attendees: 12, color: "text-amber-700" },
            ].map((event, i) => (
              <div key={i} className="group flex items-start gap-4 p-3 rounded-lg hover:bg-orange-50 transition-colors border border-transparent hover:border-orange-100/50">
                <div className="min-w-[80px] font-mono text-sm font-medium text-slate-500 group-hover:text-orange-600 transition-colors pt-0.5">
                  {event.time}
                </div>
                <div className="flex-1">
                  <h3 className={`font-medium ${event.color} text-lg mb-0.5`}>{event.title}</h3>
                  {event.attendees > 0 && (
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                      {event.attendees} attendees
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions (Col span 1) */}
        <div className="glass-panel p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <Zap className="text-amber-500" size={20} />
            <h2 className="text-lg font-semibold text-slate-800">Quick Actions</h2>
          </div>

          <div className="space-y-3 flex-1">
            {[
              { label: "Email monitoring active", active: true },
              { label: "Calendar sync enabled", active: true },
              { label: "Heartbeat: every 30 min", active: false, status: "System" },
            ].map((action, i) => (
              <div key={i} className="p-4 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between group hover:bg-orange-50 hover:border-orange-100 transition-all cursor-pointer">
                <span className="text-slate-700 font-medium text-sm">{action.label}</span>
                {action.status ? (
                  <span className="text-xs text-slate-400 font-mono">{action.status}</span>
                ) : (
                  <div className={`w-8 h-4 rounded-full relative transition-colors ${action.active ? 'bg-orange-100' : 'bg-slate-200'}`}>
                    <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-current transition-all ${action.active ? 'right-0.5 text-orange-500' : 'left-0.5 text-slate-400'}`} />
                  </div>
                )}
              </div>
            ))}

            {/* Context Context Block */}
            <div className="mt-8 p-4 rounded-lg bg-orange-50 border border-orange-100">
              <h4 className="text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">Active Context</h4>
              <p className="text-sm text-slate-600 leading-relaxed">
                Currently monitoring Slack #production for "TPS Reports".
                Next summary queued for 5:00 PM.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
