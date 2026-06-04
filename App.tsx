import React, { useState, useEffect } from 'react';
import { 
  AlertCircle, 
  ShieldAlert, 
  Search,
  BarChart3, 
  CheckCircle2, 
  Mail, 
  FileText, 
  ChevronRight,
  Activity,
  Download,
  User,
  ExternalLink,
  CheckSquare,
  Square,
  History,
  PieChart as PieChartIcon,
  ShieldCheck,
  AlertTriangle,
  Link as LinkIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { Alert, DiagnosisData, SOPContent, EmailTemplate, Artifact, SOPStep } from './types';

// --- Components ---

const Sidebar = ({ onSelect, selectedId }: { onSelect: (alert: Alert) => void, selectedId?: string }) => {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/alerts')
      .then(res => res.json())
      .then(data => {
        setAlerts(data);
        setLoading(false);
      });
  }, []);

  return (
    <aside className="w-80 border-r border-slate-800 bg-brand-secondary flex flex-col h-screen sticky top-0 shadow-2xl z-50">
      <div className="p-6 border-b border-slate-800/50">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-brand-primary to-brand-accent rounded-xl flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <ShieldAlert className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="font-black text-white tracking-tight text-lg">IA Portal</h1>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Security Operations</p>
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-xl p-4 border border-slate-800/50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 border border-slate-700 shadow-sm">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-bold text-white">Rahul Jain</p>
              <p className="text-[10px] text-slate-500">ID: RJ-99210</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <div className="flex items-center justify-between px-2">
          <h2 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Active Queue</h2>
          <span className="text-[10px] font-bold px-2 py-0.5 bg-brand-primary/20 text-brand-accent rounded-full border border-brand-primary/30">{alerts.length}</span>
        </div>
        
        {loading ? (
          <div className="p-4 text-center text-xs text-slate-500">Loading queue...</div>
        ) : (
          <div className="space-y-2">
            {alerts.map((alert) => (
              <button
                key={alert.id}
                onClick={() => onSelect(alert)}
                className={`w-full p-4 rounded-xl border transition-all text-left group relative overflow-hidden ${
                  selectedId === alert.id 
                    ? 'bg-brand-primary border-brand-accent text-white shadow-xl shadow-brand-primary/20' 
                    : 'bg-slate-900/30 border-slate-800 text-slate-400 hover:border-slate-600 hover:bg-slate-800/50'
                }`}
              >
                {selectedId === alert.id && (
                  <div className="absolute top-0 right-0 w-16 h-16 bg-brand-accent/20 rounded-full -mr-8 -mt-8 blur-2xl" />
                )}
                <div className="flex items-center justify-between mb-1 relative z-10">
                  <span className={`text-[10px] font-bold uppercase ${selectedId === alert.id ? 'text-white/70' : 'text-slate-500'}`}>
                    {alert.id}
                  </span>
                  <span className={`text-[8px] font-black px-1.5 py-0.5 rounded uppercase ${
                    alert.severity === 'High' 
                      ? (selectedId === alert.id ? 'bg-white/20 text-white' : 'bg-red-900/20 text-red-400 border border-red-900/30')
                      : (selectedId === alert.id ? 'bg-white/20 text-white' : 'bg-brand-accent/20 text-brand-accent border border-brand-accent/30')
                  }`}>
                    {alert.severity}
                  </span>
                </div>
                <p className={`text-xs font-bold truncate relative z-10 ${selectedId === alert.id ? 'text-white' : 'text-slate-200'}`}>
                  {alert.type}
                </p>
                <p className={`text-[10px] relative z-10 ${selectedId === alert.id ? 'text-white/80' : 'text-slate-500'}`}>
                  {alert.details.merchant}
                </p>
                {alert.previousAlerts && alert.previousAlerts.length > 0 && (
                  <div className={`mt-2 flex items-center gap-1 text-[9px] font-black uppercase tracking-tighter ${selectedId === alert.id ? 'text-brand-accent' : 'text-brand-accent/70'}`}>
                    <LinkIcon className="w-2.5 h-2.5" />
                    {alert.previousAlerts.length} Previous Alerts
                  </div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

const AlertBanner = ({ alert }: { alert: Alert }) => (
  <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm mb-6 relative overflow-hidden group">
    <div className="absolute top-0 right-0 opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity">
      <Activity className="w-64 h-64 -mr-20 -mt-20 text-brand-primary" />
    </div>
    <div className="relative z-10">
      <div className="flex items-center gap-2 mb-6">
        <span className="px-2 py-1 bg-brand-primary/10 text-brand-primary text-[10px] font-black rounded uppercase tracking-widest border border-brand-primary/20">
          {alert.details.attackTaxonomy}
        </span>
        <span className="text-slate-300 text-xs">•</span>
        <span className="text-slate-400 text-xs font-bold tracking-tight">{alert.id}</span>
        <div className="ml-auto flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-brand-success animate-pulse" />
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Investigation</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8">
        {[
          { label: 'Issuer Name', value: alert.details.issuerName },
          { label: 'CAID', value: alert.details.caid },
          { label: 'Merchant Name', value: alert.details.merchant },
          { label: 'Acquirer Bank', value: alert.details.acquirerBank },
          { label: 'Issuer Country', value: alert.details.issuerCountry },
          { label: 'Merchant Country', value: alert.details.merchantCountry },
          { label: 'BIN', value: alert.details.bin },
        ].map((item, i) => (
          <div key={i}>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">{item.label}</p>
            <p className="text-sm font-black text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SOPNudge = ({ title, tips }: { title: string; tips: string[] }) => (
  <motion.div 
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    className="bg-brand-primary/[0.03] border border-brand-primary/10 p-5 rounded-2xl mb-8 flex gap-4 shadow-sm"
  >
    <div className="w-10 h-10 bg-brand-primary/10 rounded-xl flex items-center justify-center shrink-0">
      <ShieldCheck className="text-brand-primary w-5 h-5" />
    </div>
    <div>
      <h4 className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-2">{title}</h4>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1.5">
        {tips.map((tip, i) => (
          <li key={i} className="text-xs text-slate-600 font-bold flex items-start gap-2.5">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-primary/40 mt-1.5 shrink-0" />
            {tip}
          </li>
        ))}
      </ul>
    </div>
  </motion.div>
);

const DiagnosisTab = ({ alertId }: { alertId: string }) => {
  const [data, setData] = useState<DiagnosisData | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    fetch(`/api/diagnosis/${alertId}`)
      .then(res => res.json())
      .then(setData);
  }, [alertId]);

  if (!data) return <div className="p-12 text-center text-slate-400">Loading diagnosis...</div>;

  const COLORS = ['#1E3A8A', '#3B82F6', '#000000', '#64748B', '#94A3B8'];

  return (
    <div className="space-y-8">
      <SOPNudge 
        title="Analysis Guidance" 
        tips={[
          "Validate Transaction Activity: Verify FVR surge start time and peak volume against merchant baseline.",
          "Attack Taxonomy Review: Check for shifts in POS Entry Mode (EMV vs Keyed) and amount concentration."
        ]} 
      />
      {/* Attack Taxonomy Section */}
      <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 bg-brand-warning/10 rounded-lg flex items-center justify-center">
            <AlertTriangle className="text-brand-warning w-4 h-4" />
          </div>
          <h3 className="font-black text-slate-900">Attack Taxonomy & Activity Shift</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: 'POS Entry Mode Shift', value: data.attackTaxonomyDetails.posEntryModeShift },
            { label: 'Concentration Amount', value: data.attackTaxonomyDetails.concentrationAmount },
            { label: 'Historical Activity', value: data.attackTaxonomyDetails.historicalActivity },
          ].map((item, i) => (
            <div key={i} className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/80">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">{item.label}</p>
              <p className="text-xs text-slate-700 font-black leading-relaxed">{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-slate-900 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-brand-primary" />
              4-Hour Velocity (FVR)
            </h3>
            <span className="text-[10px] font-black px-2 py-1 bg-brand-danger/10 text-brand-danger rounded-full border border-brand-danger/10 uppercase tracking-widest">
              Critical Surge
            </span>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.fvrData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="txns" stroke="#1E3A8A" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="fraud" stroke="#EF4444" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-black text-slate-900 flex items-center gap-2">
              <Activity className="w-4 h-4 text-brand-success" />
              6-Month Trend Analysis
            </h3>
            <span className="text-[10px] font-black px-2 py-1 bg-slate-100 text-slate-500 rounded-full border border-slate-200/60 uppercase tracking-widest">
              Historical Baseline
            </span>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.sixMonthTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                <Line type="monotone" dataKey="txns" stroke="#10B981" strokeWidth={3} dot={false} />
                <Line type="monotone" dataKey="fraud" stroke="#3B82F6" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Historical Review Segment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <History className="text-brand-primary w-4 h-4" />
            </div>
            <h3 className="font-black text-slate-900">Historical Performance (Approvals vs Declines)</h3>
          </div>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.historicalPerformance}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 8, fill: '#94a3b8', fontWeight: 600 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 600 }} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderRadius: '12px', border: '1px solid #e2e8f0' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', fontWeight: 'bold', paddingTop: '10px', textTransform: 'uppercase' }} />
                <Bar dataKey="approvals" fill="#1E3A8A" radius={[4, 4, 0, 0]} />
                <Bar dataKey="declines" fill="#000000" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 bg-brand-primary/10 rounded-lg flex items-center justify-center">
              <PieChartIcon className="text-brand-primary w-4 h-4" />
            </div>
            <h3 className="font-black text-slate-900">Response Code Breakdown</h3>
          </div>
          <div className="flex items-center h-[250px]">
            <div className="w-1/2 h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.responseCodeBreakdown}
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {data.responseCodeBreakdown.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="w-1/2 space-y-2.5">
              {data.responseCodeBreakdown.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-2.5 bg-slate-50/50 rounded-xl border border-slate-100/80">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }} />
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest truncate max-w-[100px]">{item.description}</span>
                  </div>
                  <span className="text-xs font-black text-slate-900">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* PAN History Section */}
      <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-success/10 rounded-lg flex items-center justify-center">
              <ShieldCheck className="text-brand-success w-4 h-4" />
            </div>
            <h3 className="font-black text-slate-900">PAN History Analysis (Sample 100)</h3>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[10px] font-black px-3 py-1 bg-brand-success/10 text-brand-success rounded-full border border-brand-success/20 uppercase tracking-widest">
              {data.panHistoryList.filter(p => p.hasHistory).length}% Established History
            </span>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-[10px] font-black px-3 py-1 bg-brand-primary text-white rounded-full hover:bg-brand-primary/90 transition-all uppercase tracking-widest flex items-center gap-1"
            >
              {isExpanded ? 'Collapse' : 'Expand All'}
              <ChevronRight className={`w-3 h-3 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
            </button>
          </div>
        </div>
        <div className={`${isExpanded ? 'max-h-[400px]' : 'max-h-none'} overflow-y-auto border border-slate-100/80 rounded-xl shadow-inner bg-slate-50/30 transition-all duration-300`}>
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-white border-b border-slate-100 z-20">
              <tr>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">PAN</th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Merchant History</th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Last Txn</th>
                <th className="p-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Spend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {(isExpanded ? data.panHistoryList : data.panHistoryList.slice(0, 5)).map((pan, i) => (
                <tr key={i} className="hover:bg-white transition-colors">
                  <td className="p-4 text-xs font-mono font-bold text-slate-900">{pan.pan}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                      pan.hasHistory ? 'bg-brand-success/10 text-brand-success' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {pan.hasHistory ? 'Yes' : 'No'}
                    </span>
                  </td>
                  <td className="p-4 text-xs text-slate-500 font-medium">{pan.lastTxnDate}</td>
                  <td className="p-4 text-xs font-black text-slate-900">${pan.totalSpend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2">
            <Activity className="w-4 h-4 text-brand-primary" />
            Historical Context (6M)
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/80">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">PAN History</p>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">{data.sixMonthSummary.panHistory}</p>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/80">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Similar Transactions</p>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">{data.sixMonthSummary.similarTxns}</p>
            </div>
            <div className="p-4 bg-brand-danger/[0.03] rounded-xl border border-brand-danger/10">
              <p className="text-[10px] font-bold text-brand-danger/60 uppercase mb-1.5">MFA Status</p>
              <p className="text-xs text-brand-danger font-black">{data.sixMonthSummary.mfaStatus}</p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/60 rounded-2xl p-6 shadow-sm">
          <h3 className="font-black text-slate-900 mb-6 flex items-center gap-2">
            <Search className="w-4 h-4 text-brand-primary" />
            Pattern Identification
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/80">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-3">Identified Patterns</p>
              <ul className="space-y-2">
                {data.sixMonthSummary.patterns.map((p, i) => (
                  <li key={i} className="text-xs text-slate-700 font-medium flex items-start gap-2.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-warning mt-1.5 shrink-0" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-slate-50/50 rounded-xl border border-slate-100/80">
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-1.5">Decline Analysis</p>
              <p className="text-xs text-slate-700 font-medium leading-relaxed">{data.sixMonthSummary.declineAnalysis}</p>
            </div>
            <div className="p-4 bg-brand-danger/[0.03] rounded-xl border border-brand-danger/10">
              <p className="text-[10px] font-bold text-brand-danger/60 uppercase mb-1.5">Velocity Retries</p>
              <p className="text-xs text-brand-danger font-black">{data.sixMonthSummary.velocityRetries}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-brand-primary/[0.03] border border-brand-primary/10 rounded-2xl p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-black text-brand-primary text-lg">Final Recommendation</h3>
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-sm ${
            data.recommendation === 'True Positive' ? 'bg-brand-secondary text-white' : 'bg-brand-success text-white'
          }`}>
            {data.recommendation}
          </span>
        </div>
        <div className="bg-white rounded-2xl p-6 border border-brand-primary/10 shadow-sm">
          <p className="text-base text-slate-700 font-bold leading-relaxed italic">
            "{data.summary}"
          </p>
        </div>
      </div>

      {data.recommendation === 'True Positive' && data.recommendedBlockRule && (
        <div className="bg-white border-2 border-brand-primary/10 rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <ShieldAlert className="text-brand-primary w-5 h-5" />
            <h3 className="font-black text-black">Recommended Block Rule</h3>
          </div>
          <div className="bg-brand-secondary rounded-xl p-4 border border-slate-800 font-mono text-xs text-brand-accent mb-4 leading-relaxed shadow-inner">
            {data.recommendedBlockRule.rule}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Variables Involved</p>
              <div className="flex flex-wrap gap-2">
                {data.recommendedBlockRule.variables.map((v, i) => (
                  <span key={i} className="px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded border border-slate-200">
                    {v}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase mb-2">Rule Impact</p>
              <p className="text-xs text-slate-500 font-medium">{data.recommendedBlockRule.impact}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const GuidanceTab = ({ alertId }: { alertId: string }) => {
  const [sop, setSop] = useState<SOPContent | null>(null);

  useEffect(() => {
    fetch(`/api/sop/${alertId}`)
      .then(res => res.json())
      .then(setSop);
  }, [alertId]);

  if (!sop) return <div className="p-12 text-center text-slate-400">Loading SOP...</div>;

  const sections = [
    { id: 'analysis', label: 'Analysis', icon: Search, steps: sop.analysis },
    { id: 'containment', label: 'Containment', icon: ShieldAlert, steps: sop.containment },
    { id: 'communication', label: 'Communication', icon: Mail, steps: sop.communication },
    { id: 'verification', label: 'Containment Verification', icon: CheckCircle2, steps: sop.verification },
    { id: 'postIncident', label: 'Post Incident', icon: FileText, steps: sop.postIncident },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <div className="flex items-center gap-4 mb-2">
        <div className="w-12 h-12 bg-brand-primary/10 rounded-2xl flex items-center justify-center shadow-sm">
          <FileText className="text-brand-primary w-6 h-6" />
        </div>
        <div>
          <h3 className="text-xl font-black text-slate-900">Standard Operating Procedure</h3>
          <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Protocol Version 4.2 • Updated Mar 2026</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-8">
        {sections.map((section) => (
          <div key={section.id} className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm">
            <div className="flex items-center gap-3 mb-8 pb-6 border-b border-slate-100/80">
              <section.icon className="text-brand-primary w-5 h-5" />
              <h4 className="font-black text-slate-900 uppercase tracking-widest text-sm">{section.label}</h4>
            </div>
            <div className="space-y-8">
              {section.steps.map((item, idx) => (
                <div key={idx} className="relative pl-10 border-l-2 border-slate-100/80 last:border-0 pb-8 last:pb-0">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-white border-2 border-brand-primary shadow-sm z-10" />
                  <h5 className="font-black text-slate-900 text-xs mb-3">{item.step}</h5>
                  <div className="text-xs text-slate-600 font-medium leading-relaxed bg-slate-50/50 p-5 rounded-2xl border border-slate-100/80 shadow-inner">
                    {item.guidance}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const CommsTab = ({ issuer }: { issuer: string }) => {
  const [template, setTemplate] = useState<EmailTemplate | null>(null);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    fetch(`/api/email-template/${issuer}`)
      .then(res => res.json())
      .then(setTemplate);
  }, [issuer]);

  if (!template) return <div className="p-12 text-center text-slate-400">Loading template...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <SOPNudge 
        title="Communication Protocol" 
        tips={[
          "Issuer Notification: Verify critical details (CAID, Issuer ID, Merchant Name) before sending.",
          "Acquirer Briefing: Notify the acquirer if the merchant appears compromised."
        ]} 
      />
      <div className="bg-white border border-slate-200/60 rounded-3xl p-10 shadow-sm">
        <div className="flex items-center justify-between mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-primary/10 rounded-2xl flex items-center justify-center shadow-sm">
              <Mail className="text-brand-primary w-6 h-6" />
            </div>
            <h3 className="text-2xl font-black text-slate-900">Communication Centre</h3>
          </div>
          <span className="px-4 py-1.5 bg-slate-100 text-slate-600 text-[10px] font-black rounded-full uppercase tracking-widest border border-slate-200/60">
            Issuer: {issuer}
          </span>
        </div>

        <div className="space-y-8">
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Subject Line</label>
            <div className="p-5 bg-slate-50/50 rounded-2xl border border-slate-200/60 font-black text-slate-900 shadow-inner">
              {template.subject}
            </div>
          </div>
          <div className="space-y-3">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Message Body</label>
            <div className="p-8 bg-slate-50/50 rounded-2xl border border-slate-200/60 text-sm text-slate-600 font-medium leading-relaxed whitespace-pre-wrap min-h-[350px] shadow-inner">
              {template.body}
            </div>
          </div>

          <div className="flex items-center justify-between pt-10 border-t border-slate-100/80">
            <button 
              onClick={() => setVerified(!verified)}
              className="flex items-center gap-4 group"
            >
              <div className={`w-7 h-7 rounded-xl border-2 flex items-center justify-center transition-all duration-300 ${
                verified ? 'bg-brand-success border-brand-success text-white' : 'border-slate-200 group-hover:border-brand-primary/30 bg-white shadow-sm'
              }`}>
                {verified ? <CheckCircle2 className="w-5 h-5" /> : null}
              </div>
              <span className="text-sm font-black text-slate-900">Verified Template Content</span>
            </button>

            <button 
              disabled={!verified}
              className={`px-10 py-4 rounded-2xl font-black flex items-center gap-3 transition-all duration-300 ${
                verified 
                  ? 'bg-brand-primary text-white shadow-xl shadow-brand-primary/20 hover:bg-brand-primary/90 active:scale-95' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              Send Notification <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const ArtifactsTab = ({ alertId }: { alertId: string }) => {
  const [artifacts, setArtifacts] = useState<Artifact[]>([]);

  useEffect(() => {
    fetch(`/api/artifacts/${alertId}`)
      .then(res => res.json())
      .then(setArtifacts);
  }, [alertId]);

  return (
    <div className="max-w-6xl mx-auto">
      <SOPNudge 
        title="Evidence Checklist" 
        tips={[
          "Documentation Sync: Ensure all FVR reports and MFA logs are attached to the ticket.",
          "Artifact Verification: Confirm all downloaded reports match the current investigation period."
        ]} 
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {artifacts.map((art, i) => (
        <div key={i} className="bg-white border border-slate-200/60 rounded-3xl p-8 shadow-sm hover:border-brand-primary/30 transition-all duration-300 group hover:shadow-xl hover:-translate-y-1">
          <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-brand-primary/5 transition-colors border border-slate-100/80 shadow-inner">
            <Download className="w-7 h-7 text-slate-400 group-hover:text-brand-primary transition-colors" />
          </div>
          <h4 className="font-black text-slate-900 mb-2 truncate text-lg tracking-tight">{art.name}</h4>
          <div className="flex items-center gap-3 mb-8">
            <span className="text-[10px] font-black px-2 py-1 bg-slate-100 text-slate-500 rounded-lg uppercase tracking-widest border border-slate-200/60">{art.type}</span>
            <span className="text-[10px] text-slate-400 font-bold">{art.size}</span>
          </div>
          <button className="w-full py-3.5 bg-brand-primary text-white text-xs font-black rounded-xl hover:bg-brand-primary/90 transition-all flex items-center justify-center gap-2.5 shadow-lg shadow-brand-primary/10 active:scale-95">
            Download Report <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
    </div>
  );
};

export default function App() {
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [activeTab, setActiveTab] = useState<'diagnosis' | 'guidance' | 'comms' | 'artifacts'>('diagnosis');

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-700 selection:bg-brand-primary/10">
      <Sidebar onSelect={setSelectedAlert} selectedId={selectedAlert?.id} />
      
      <main className="flex-1 p-8 overflow-y-auto bg-white">
        <AnimatePresence mode="wait">
          {selectedAlert ? (
            <motion.div
              key={selectedAlert.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AlertBanner alert={selectedAlert} />

              <div className="flex items-center gap-1 bg-slate-100/50 p-1 rounded-xl border border-slate-200/60 w-fit mb-8 shadow-sm backdrop-blur-sm">
                {[
                  { id: 'diagnosis', label: 'Alert Diagnosis', icon: BarChart3 },
                  { id: 'comms', label: 'Communication Centre', icon: Mail },
                  { id: 'artifacts', label: 'Artifacts and Data', icon: Download },
                  { id: 'guidance', label: 'Process Guidance', icon: FileText },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-black transition-all duration-200 ${
                      activeTab === tab.id 
                        ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20 border border-brand-accent/30' 
                        : 'text-slate-400 hover:bg-slate-100 hover:text-brand-primary'
                    }`}
                  >
                    <tab.icon className={`w-4 h-4 ${activeTab === tab.id ? 'text-white' : 'text-slate-400'}`} />
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="pb-20">
                {activeTab === 'diagnosis' && <DiagnosisTab alertId={selectedAlert.id} />}
                {activeTab === 'guidance' && <GuidanceTab alertId={selectedAlert.id} />}
                {activeTab === 'comms' && <CommsTab issuer={selectedAlert.details.issuerName} />}
                {activeTab === 'artifacts' && <ArtifactsTab alertId={selectedAlert.id} />}
              </div>
            </motion.div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mb-6 border border-slate-200 shadow-sm">
                <Search className="w-10 h-10 text-slate-200" />
              </div>
              <h2 className="text-2xl font-black text-black mb-2">Select an Alert</h2>
              <p className="text-slate-500 text-sm font-medium">
                Pick an anomaly from the active queue on the left to begin your investigation.
              </p>
            </div>
          )}
        </AnimatePresence>
      </main>

      {/* Status Bar */}
      <footer className="fixed bottom-0 left-80 right-0 h-10 bg-brand-secondary border-t border-slate-800 px-6 flex items-center justify-between text-[10px] font-black text-slate-500 uppercase tracking-widest z-50 shadow-[0_-1px_10px_rgba(0,0,0,0.5)]">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-success animate-pulse" />
            SOC Status: Active
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-accent" />
            Gemini 3.1 Pro Active
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-px h-4 bg-slate-800" />
          Last Sync: {new Date().toLocaleTimeString()}
        </div>
      </footer>
    </div>
  );
}
