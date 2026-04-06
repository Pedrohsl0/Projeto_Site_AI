import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  Zap, 
  Activity, 
  Cloud, 
  ShieldCheck, 
  Moon, 
  Sun, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [ping, setPing] = useState(12);
  const [traffic, setTraffic] = useState(0.8);
  const [syncProgress, setSyncProgress] = useState(0);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState('');

  // Toggle Theme
  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.body.classList.toggle('light-theme', newTheme === 'light');
  };

  // Simulation: Network Stats
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * 5) + 10);
      setTraffic(Number((Math.random() * (1.5 - 0.5) + 0.5).toFixed(2)));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  // Simulation: Cloud Sync
  const startCloudSync = () => {
    if (isSyncing) return;
    setIsSyncing(true);
    setSyncProgress(0);
    setSyncStatus('INITIALIZING ENCRYPTION...');

    const interval = setInterval(() => {
      setSyncProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          setSyncStatus('STORAGE REPLICATED IN 3 REGIONS');
          return 100;
        }
        const next = prev + Math.random() * 5;
        setSyncStatus(`UPLOADING SHARDS: ${Math.floor(next)}%`);
        return next;
      });
    }, 100);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      {/* Header */}
      <header className="sticky top-0 z-50 mb-12">
        <nav className="neu-flat max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shadow-[0_0_15px_var(--accent)]">
              <Zap className="w-5 h-5 text-bg" />
            </div>
            <span className="logo tracking-[0.2em] font-black text-accent">AETHERGRID</span>
          </div>
          
          <div className="flex gap-4">
            <button 
              onClick={toggleTheme}
              className="neu-flat-sm p-3 text-accent hover:scale-105 active:scale-95 transition-transform"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button 
              onClick={() => document.getElementById('storage')?.scrollIntoView({ behavior: 'smooth' })}
              className="neu-flat-sm px-6 py-2 text-accent font-bold text-sm hidden sm:block hover:scale-105 active:scale-95 transition-transform"
            >
              STORAGE
            </button>
          </div>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto space-y-16">
        {/* Hosting Section */}
        <section id="hosting" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 className="text-4xl md:text-5xl font-serif italic text-text-main">Global Edge</h2>
              <p className="text-text-dim mt-2">Real-time infrastructure monitoring across 24 edge locations.</p>
            </div>
            <div className="flex items-center gap-2 text-xs font-mono text-accent/60">
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              LIVE TELEMETRY
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard 
              icon={<Globe className="w-5 h-5" />}
              label="REGION"
              value="SA-EAST-1"
            />
            <StatCard 
              icon={<Activity className="w-5 h-5" />}
              label="LATENCY"
              value={`${ping}ms`}
              accent
            />
            <StatCard 
              icon={<Zap className="w-5 h-5" />}
              label="TRAFFIC"
              value={`${traffic} Gbps`}
            />
          </div>
        </section>

        {/* Storage Section */}
        <section id="storage" className="pt-8">
          <div className="neu-inset p-8 md:p-12 text-center space-y-8 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-accent/10" />
            
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-accent/10 text-accent text-xs font-bold border border-accent/20">
                <Cloud className="w-3 h-3" />
                CLOUD BUCKET
              </div>
              <h2 className="text-3xl font-bold">
                Architecture_<span className="text-accent">Final</span>
              </h2>
              <p className="text-text-dim max-w-lg mx-auto">
                End-to-end encrypted storage for massive architectural projects. 
                Distributed across multiple availability zones.
              </p>
            </div>

            <div className="flex flex-col items-center gap-6">
              <button 
                onClick={startCloudSync}
                disabled={isSyncing}
                className={`neu-flat px-10 py-4 text-accent font-black tracking-widest text-sm flex items-center gap-3 group transition-all
                  ${isSyncing ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 active:scale-95'}
                `}
              >
                {isSyncing ? 'SYNCING...' : 'SYNC TO STORAGE'}
                <ArrowRight className={`w-4 h-4 transition-transform ${isSyncing ? 'animate-spin' : 'group-hover:translate-x-1'}`} />
              </button>

              <div className="w-full max-w-md space-y-3">
                <AnimatePresence>
                  {(isSyncing || syncProgress > 0) && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3"
                    >
                      <div className="h-3 w-full bg-shadow-dark rounded-full overflow-hidden p-[2px]">
                        <motion.div 
                          className="h-full bg-accent rounded-full shadow-[0_0_15px_var(--accent)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${syncProgress}%` }}
                          transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
                        />
                      </div>
                      <p className="text-[10px] font-mono tracking-tighter text-text-dim flex justify-between uppercase">
                        <span>{syncStatus}</span>
                        <span className="text-accent font-bold">{Math.floor(syncProgress)}%</span>
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-shadow-dark/50">
              <Feature icon={<ShieldCheck />} label="AES-256" />
              <Feature icon={<Globe />} label="Multi-AZ" />
              <Feature icon={<Zap />} label="0ms TTL" />
              <Feature icon={<CheckCircle2 />} label="Verified" />
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="mt-24 py-12 border-t border-shadow-dark/30 text-center space-y-6">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1a3a1a] text-[#00ff00] text-[10px] font-bold border border-[#00ff00]/20">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00ff00] animate-pulse" />
          ALL SYSTEMS OPERATIONAL
        </div>
        <div className="space-y-2">
          <p className="text-text-dim text-sm font-medium">AetherGrid 2026</p>
          <p className="text-[10px] text-text-dim/50 tracking-widest uppercase">Deployment via CI/CD Pipeline • Edge v4.2.1</p>
        </div>
      </footer>
    </div>
  );
}

function StatCard({ icon, label, value, accent = false }: { icon: React.ReactNode, label: string, value: string, accent?: boolean }) {
  return (
    <div className="card neu-flat p-8 flex flex-col items-center gap-4 group hover:scale-[1.02] transition-transform">
      <div className={`p-3 rounded-xl neu-inset ${accent ? 'text-accent' : 'text-text-dim'} group-hover:text-accent transition-colors`}>
        {icon}
      </div>
      <div className="text-center">
        <h3 className="text-[10px] font-bold tracking-[0.2em] text-text-dim uppercase mb-1">{label}</h3>
        <p className={`text-2xl font-black ${accent ? 'text-accent' : 'text-text-main'}`}>{value}</p>
      </div>
    </div>
  );
}

function Feature({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <div className="flex items-center justify-center gap-2 text-text-dim">
      <div className="w-4 h-4 text-accent/40">{icon}</div>
      <span className="text-[10px] font-bold tracking-widest uppercase">{label}</span>
    </div>
  );
}
