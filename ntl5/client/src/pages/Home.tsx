import { useStats } from "@/hooks/use-stats";
import { Sidebar } from "@/components/Sidebar";
import { MobileNav } from "@/components/MobileNav";
import { StatsCard } from "@/components/StatsCard";
import { 
  ShieldAlert, 
  LayoutTemplate, 
  Activity, 
  Server,
  Loader2 
} from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const { data: stats, isLoading, isError } = useStats();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#313338] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <p className="text-[#949BA4] font-medium">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (isError || !stats) {
    return (
      <div className="min-h-screen bg-[#313338] flex items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <h2 className="text-xl font-bold text-white">Unable to load stats</h2>
          <p className="text-[#949BA4]">Check if the backend server is running and the database is connected.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#313338] flex flex-col md:flex-row font-body">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 md:pl-72">
        <MobileNav />
        
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto space-y-8">
            
            {/* Header Section */}
            <div className="space-y-1">
              <h1 className="text-3xl font-bold text-white font-display tracking-tight">
                Dashboard Overview
              </h1>
              <p className="text-[#949BA4]">
                Real-time statistics and monitoring for your server.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              <StatsCard
                label="Total Warnings"
                value={stats.warningCount}
                icon={ShieldAlert}
                color="danger"
                delay={0}
              />
              <StatsCard
                label="Active Panels"
                value={stats.panelCount}
                icon={LayoutTemplate}
                color="primary"
                delay={0.1}
              />
              <StatsCard
                label="Bot Status"
                value={stats.botStatus === "online" ? "Online" : "Offline"}
                icon={Activity}
                color={stats.botStatus === "online" ? "success" : "danger"}
                delay={0.2}
              />
              <StatsCard
                label="Server Region"
                value="US-East"
                icon={Server}
                color="warning"
                delay={0.3}
              />
            </div>

            {/* Recent Activity Section Placeholder */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-[#2B2D31] rounded-xl p-6 border border-[#1E1F22] shadow-sm"
            >
              <h2 className="text-xl font-bold text-white mb-4 font-display">System Status</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-[#313338] rounded-lg border border-[#1E1F22]">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                      <span className="text-white font-medium">Database Connection</span>
                    </div>
                    <span className="text-xs text-green-400 font-mono bg-green-500/10 px-2 py-1 rounded">HEALTHY</span>
                  </div>
                  <div className="flex items-center justify-between p-4 bg-[#313338] rounded-lg border border-[#1E1F22]">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                      <span className="text-white font-medium">Discord Gateway</span>
                    </div>
                    <span className="text-xs text-green-400 font-mono bg-green-500/10 px-2 py-1 rounded">CONNECTED</span>
                  </div>
                </div>
                
                <div className="p-4 bg-primary/5 rounded-lg border border-primary/10">
                  <h3 className="text-primary font-bold mb-2">Welcome Back!</h3>
                  <p className="text-[#949BA4] text-sm leading-relaxed">
                    The bot is currently running and monitoring your server. Use the sidebar to view detailed warning logs or manage ticket panels.
                    All systems are functioning normally.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </main>
      </div>
    </div>
  );
}
