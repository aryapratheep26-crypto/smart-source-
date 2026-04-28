import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Map as MapIcon, 
  LayoutDashboard, 
  PlusCircle, 
  Users, 
  Bell, 
  Search,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Info,
  ChevronRight,
  Filter,
  MoreVertical,
  X,
  User as UserIcon,
  ShieldCheck,
  Building2,
  MapPin,
  TrendingUp,
  Package,
  Activity
} from 'lucide-react';
import { AidRequest, Volunteer, NGO, Notification, Role, RequestCategory, UrgencyLevel, MatchScore, ResourceItem } from '../types';
import { cn } from '../lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line
} from 'recharts';

// --- Shared Components ---

export const Card = ({ children, className, style }: { children: React.ReactNode, className?: string, style?: React.CSSProperties, key?: React.Key }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.98 }}
    animate={{ opacity: 1, scale: 1 }}
    style={style}
    className={cn("bg-white rounded-3xl border border-slate-100 shadow-sm p-6 overflow-hidden", className)}
  >
    {children}
  </motion.div>
);

export const Badge = ({ variant = 'default', children, className }: { variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'critical', children: React.ReactNode, className?: string }) => {
  const styles = {
    default: "bg-slate-100 text-slate-700",
    success: "bg-green-50 text-green-700 border border-green-100",
    warning: "bg-yellow-50 text-yellow-700 border border-yellow-100",
    error: "bg-red-50 text-red-700 border border-red-100",
    info: "bg-blue-50 text-blue-700 border border-blue-100",
    critical: "bg-red-600 text-white animate-pulse"
  };
  return (
    <span className={cn("px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider", styles[variant], className)}>
      {children}
    </span>
  );
};

// --- Views ---

export const DashboardView = ({ requests, volunteers }: { requests: AidRequest[], volunteers: Volunteer[] }) => {
  const stats = [
    { label: 'Total Needs', value: requests.length, icon: Activity, color: 'text-blue-600', sub: 'Active Requests' },
    { label: 'Volunteers', value: volunteers.length, icon: Users, color: 'text-green-600', sub: 'Available' },
    { label: 'Resources', value: '86', icon: Package, color: 'text-orange-600', sub: 'Available' },
    { label: 'Tasks in Progress', value: '73', icon: TrendingUp, color: 'text-purple-600', sub: 'Ongoing' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-2">
        <div className="relative w-full max-w-lg">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input 
            type="text" 
            placeholder="Search anything..." 
            className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-sm outline-none focus:border-blue-400 transition-all w-full shadow-sm"
          />
        </div>
        <div className="flex gap-3">
          <button className="p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all shadow-sm">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2.5 bg-white border border-slate-200 rounded-2xl text-slate-500 hover:bg-slate-50 transition-all shadow-sm">
            <UserIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="flex flex-col gap-1 border-none shadow-md">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
            <div className="flex items-center justify-between mt-1">
              <h3 className="text-3xl font-black text-slate-900">{stat.value}</h3>
              <div className={cn("p-2 rounded-xl bg-slate-50", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tight mt-1">{stat.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 min-h-[400px] relative overflow-hidden bg-slate-50 border-none shadow-md p-0">
          <div className="p-6 pb-2">
             <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Live Needs Map</h3>
          </div>
          <div className="absolute inset-0 top-16 opacity-30 pointer-events-none">
            <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
          </div>
          <div className="relative h-full flex items-center justify-center pt-8">
            {requests.map((r, i) => (
              <motion.div 
                key={r.id}
                initial={{ scale: 0 }} animate={{ scale: 1 }}
                className="absolute w-4 h-4 rounded-full border-2 border-white shadow-lg"
                style={{ 
                  backgroundColor: r.urgency === 'Critical' ? '#ef4444' : r.urgency === 'High' ? '#f97316' : '#3B82F6',
                  top: `${30 + i * 12}%`,
                  left: `${20 + i * 18}%`
                }}
              />
            ))}
            <div className="p-6 bg-blue-600 text-white rounded-3xl shadow-xl shadow-blue-200 z-10 flex items-center gap-3">
              <MapIcon className="w-5 h-5" />
              <span className="text-sm font-black uppercase tracking-widest">Active Corridor</span>
            </div>
          </div>
        </Card>

        <Card className="border-none shadow-md">
          <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-6">Recent Needs</h3>
          <div className="space-y-4">
            {requests.slice(0, 4).map((req) => (
              <div key={req.id} className="flex items-center gap-4 group cursor-pointer hover:bg-slate-50 p-2 rounded-2xl transition-all">
                <div className={cn(
                  "w-10 h-10 rounded-2xl flex items-center justify-center shrink-0",
                  req.category === 'Food' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'
                )}>
                  {req.category === 'Food' ? <Package className="w-5 h-5" /> : <Activity className="w-5 h-5" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-black text-slate-900 truncate uppercase tracking-tight">{req.title}</p>
                  <p className="text-[10px] text-slate-400 font-bold">{req.location.address}</p>
                </div>
                <Badge variant={req.urgency.toLowerCase() as any}>{req.urgency}</Badge>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 hover:text-blue-600 transition-colors">View All Needs</button>
        </Card>
      </div>
    </div>
  );
};

export const RequestFeed = ({ 
  requests, 
  volunteers = [],
  onSelect 
}: { 
  requests: AidRequest[], 
  volunteers?: Volunteer[],
  onSelect: (req: AidRequest) => void 
}) => {
  const [selectedUrgency, setSelectedUrgency] = React.useState<string>('All');
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredRequests = requests.filter(req => {
    const matchesUrgency = selectedUrgency === 'All' || req.urgency === selectedUrgency;
    const matchesSearch = req.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          req.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesUrgency && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2 text-slate-800">
          <Activity className="w-5 h-5 text-blue-500" />
          Needs List
        </h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search needs..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs outline-none focus:border-blue-400 transition-all w-64 shadow-sm"
            />
          </div>
          <button className="p-2 border border-slate-200 rounded-xl bg-white hover:bg-slate-50 transition-all shadow-sm">
            <Filter className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-xl w-fit">
        {['All', 'High', 'Medium', 'Low'].map((u) => (
          <button 
            key={u}
            onClick={() => setSelectedUrgency(u)}
            className={cn(
              "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-lg transition-all",
              selectedUrgency === u ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            {u}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredRequests.map((req) => (
          <motion.div
            key={req.id}
            whileHover={{ y: -2 }}
            onClick={() => onSelect(req)}
            className="cursor-pointer"
          >
            <Card className="flex items-center gap-6 p-4 hover:border-blue-100 transition-all border-none shadow-sm">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                req.category === 'Food' ? 'bg-orange-50 text-orange-600' : 
                req.category === 'Medicine' ? 'bg-blue-50 text-blue-600' :
                req.category === 'Shelter' ? 'bg-purple-50 text-purple-600' : 'bg-slate-50 text-slate-600'
              )}>
                {req.category === 'Food' ? <Package className="w-6 h-6" /> : 
                 req.category === 'Medicine' ? <Activity className="w-6 h-6" /> :
                 req.category === 'Shelter' ? <Building2 className="w-6 h-6" /> : <Info className="w-6 h-6" />}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-slate-900 truncate">{req.title}</h4>
                  <Badge variant={req.urgency.toLowerCase() as any}>{req.urgency}</Badge>
                </div>
                <div className="flex items-center gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-tight">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {formatDistanceToNow(new Date(req.createdAt))} ago</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {req.location.address}</span>
                  <span className="text-blue-500">2.3 km away</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-slate-200" />
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const MapView = ({ requests, volunteers }: { requests: AidRequest[], volunteers: Volunteer[] }) => {
  return (
    <Card className="relative overflow-hidden bg-slate-50 min-h-[500px] flex items-center justify-center border-none">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        {/* Simple grid to simulate map */}
        <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
      </div>
      
      <div className="relative w-full max-w-lg aspect-square">
        {/* Simulation of locations */}
        {requests.map((req, i) => (
          <motion.div
            key={req.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute p-3 bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl border border-slate-200 flex items-center gap-2 whitespace-nowrap z-10"
            style={{ 
              top: `${20 + (i * 15)}%`, 
              left: `${15 + (i * 20)}%`
            }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-red-600 shadow-lg shadow-red-200" />
            <span className="text-[10px] font-black uppercase tracking-tight text-slate-800">{req.category}: {req.urgency}</span>
          </motion.div>
        ))}

        {volunteers.map((vol, i) => (
          <motion.div
            key={vol.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute p-2.5 bg-white/95 backdrop-blur-sm rounded-xl shadow-lg border border-slate-100 flex items-center gap-2 whitespace-nowrap"
            style={{ 
              bottom: `${20 + (i * 10)}%`, 
              right: `${15 + (i * 25)}%`
            }}
          >
            <div className="w-2 h-2 rounded-full bg-green-500 shadow-lg shadow-green-100" />
            <span className="text-[10px] font-bold text-slate-600">{vol.name} • {vol.skills[0]}</span>
          </motion.div>
        ))}

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-10 bg-blue-400/10 rounded-full border border-blue-200/50 animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 p-4 bg-blue-600 rounded-2xl shadow-2xl z-20 border-2 border-white">
          <MapPin className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="absolute top-6 left-6 flex flex-col gap-2">
        <div className="bg-white/90 backdrop-blur px-4 py-2 rounded-full shadow-lg border border-slate-200 text-[10px] font-bold flex items-center gap-3">
          📍 Region: Central Sector <span className="text-slate-300">|</span> <span className="text-green-600 uppercase tracking-widest">Live Deployment</span>
        </div>
        <div className="flex gap-2">
          <Badge variant="error">2 Urgent Emergencies</Badge>
          <Badge variant="success">14 Online</Badge>
        </div>
      </div>

      <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-gray-100 shadow-xl max-w-xs">
        <h5 className="font-bold text-sm mb-2">Live Activity</h5>
        <div className="space-y-2">
          <div className="flex gap-2 text-xs">
            <div className="w-1 h-8 bg-blue-500 rounded-full" />
            <div>
              <p className="font-bold">Matching Started</p>
              <p className="text-gray-500">Volunteers near Times Square notified.</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export const RequestDetailModal = ({ 
  request, 
  volunteers, 
  onClose 
}: { 
  request: AidRequest, 
  volunteers: Volunteer[], 
  onClose: () => void 
}) => {
  return (
    <>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
      />
      <div className="fixed inset-0 flex items-center justify-center p-4 z-[101] pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white w-full max-w-2xl rounded-[32px] shadow-2xl border border-slate-100 overflow-hidden pointer-events-auto"
        >
          <div className="relative h-40 bg-slate-50 flex items-center justify-center">
            <div className="absolute top-4 right-4 z-10">
              <button 
                onClick={onClose}
                className="p-2 bg-white/80 backdrop-blur rounded-full shadow-sm hover:bg-white transition-colors"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>
            <div className="w-full h-full opacity-10" style={{ backgroundImage: 'radial-gradient(#2563eb 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
            <div className="absolute flex flex-col items-center gap-2">
              <div className={cn(
                "p-4 rounded-3xl shadow-xl",
                request.urgency === 'Critical' ? 'bg-red-600' : request.urgency === 'High' ? 'bg-orange-500' : 'bg-blue-600'
              )}>
                <AlertTriangle className="w-8 h-8 text-white" />
              </div>
              <Badge variant={request.urgency.toLowerCase() as any}>{request.urgency} Urgency</Badge>
            </div>
          </div>

          <div className="p-8 space-y-8 max-h-[70vh] overflow-y-auto custom-scrollbar">
            <section>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-wider mb-2">
                <Info className="w-3.5 h-3.5" />
                Request Details
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">{request.title}</h2>
              <p className="text-slate-600 leading-relaxed">{request.description}</p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <section className="space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  <MapPin className="w-3.5 h-3.5" />
                  Target Location
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="font-bold text-slate-800 text-sm mb-1">{request.location.address}</p>
                  <p className="text-[10px] font-medium text-slate-400 uppercase tracking-tight">Coordinates: {request.location.lat.toFixed(4)}, {request.location.lng.toFixed(4)}</p>
                </div>
              </section>

              <section className="space-y-3">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  <Activity className="w-3.5 h-3.5" />
                  Status & Timeline
                </div>
                <div className="flex items-center gap-4">
                  <div className="px-4 py-2 bg-blue-50 text-blue-700 text-xs font-bold rounded-xl border border-blue-100">
                    {request.status.toUpperCase()}
                  </div>
                  <div className="text-[10px] font-bold text-slate-400">
                    POSTED {formatDistanceToNow(new Date(request.createdAt)).toUpperCase()} AGO
                  </div>
                </div>
              </section>
            </div>

            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                  <Users className="w-3.5 h-3.5" />
                  Relevant Responders
                </div>
                <span className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-100">SMART MATCH ACTIVE</span>
              </div>
              
              <div className="space-y-2">
                {volunteers.slice(0, 3).map((vol) => (
                  <div key={vol.id} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-2xl hover:border-slate-200 transition-colors shadow-sm">
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        <img src={vol.avatar} className="w-10 h-10 rounded-2xl" alt="vol" />
                        <div className={cn(
                          "absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white",
                          vol.availability === 'Available' ? 'bg-green-500' : 'bg-amber-500'
                        )} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">{vol.name}</p>
                        <p className="text-[10px] font-medium text-slate-400">{vol.skills.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                    <button className="px-4 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-black transition-all">Assign</button>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <div className="p-8 bg-slate-50 border-t border-slate-100 flex gap-4">
            <button className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all flex items-center justify-center gap-2">
              <Package className="w-5 h-5" />
              Dispatch Resources
            </button>
            <button 
              onClick={onClose}
              className="px-8 py-4 bg-white text-slate-500 font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
            >
              Back
            </button>
          </div>
        </motion.div>
      </div>
    </>
  );
};

export const ResourcesView = ({ resources }: { resources: ResourceItem[] }) => {
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const categories = ['All', 'Food', 'Medical', 'Tools', 'Water'];

  const filteredResources = resources.filter(item => 
    selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Package className="w-5 h-5 text-blue-500" />
          Resource Marketplace
        </h2>
        <div className="flex gap-2">
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search resources..." 
              className="pl-9 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs outline-none focus:border-blue-400 transition-all w-64 shadow-sm"
            />
          </div>
          <button className="p-2.5 border border-slate-200 rounded-2xl bg-white hover:bg-slate-50 transition-all shadow-sm">
            <Filter className="w-4 h-4 text-slate-500" />
          </button>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
        {categories.map((cat) => (
          <button 
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={cn(
              "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all",
              selectedCategory === cat ? "bg-white text-blue-600 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredResources.map((item) => (
          <motion.div key={item.id} whileHover={{ y: -4 }} transition={{ type: 'spring', stiffness: 300 }}>
            <Card className="p-0 border-none shadow-xl overflow-hidden flex flex-col sm:flex-row h-full max-h-[220px]">
              <div className="sm:w-48 h-48 sm:h-auto relative overflow-hidden bg-slate-100">
                <img 
                  src={item.image || `https://images.unsplash.com/photo-1593113598332-cd288d649433?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3`}
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
                  alt={item.name}
                />
                <div className="absolute top-2 left-2">
                  <Badge variant="info" className="bg-white/90 backdrop-blur-sm border-none shadow-sm">{item.category}</Badge>
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-black text-slate-900 leading-tight">{item.name}</h3>
                    <div className="text-right">
                      <p className="text-lg font-black text-blue-600 leading-none">{item.availableCount}</p>
                      <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Left</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 font-medium line-clamp-2 mb-4 leading-relaxed">{item.description}</p>
                </div>
                
                <div className="flex items-center justify-between border-t border-slate-50 pt-4">
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <MapPin className="w-3.5 h-3.5" />
                    {item.distanceKm} km
                  </div>
                  <button className="px-5 py-2 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-xl hover:bg-black hover:shadow-lg transition-all">
                    Dispatch
                  </button>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export const TasksView = ({ requests, volunteers }: { requests: AidRequest[], volunteers: Volunteer[] }) => {
  const [activeTab, setActiveTab] = React.useState<'assigned' | 'nearby'>('assigned');
  const [selectedTask, setSelectedTask] = React.useState<AidRequest | null>(null);
  
  const tasks = activeTab === 'assigned' ? requests.slice(1, 2) : requests.slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Activity className="w-5 h-5 text-blue-500" />
          {selectedTask ? 'Task Tracking' : 'Task Management'}
        </h2>
        {!selectedTask && (
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('assigned')}
              className={cn("px-4 py-1.5 text-xs font-bold rounded-lg transition-all", activeTab === 'assigned' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500")}
            >
              Matched Tasks
            </button>
            <button 
              onClick={() => setActiveTab('nearby')}
              className={cn("px-4 py-1.5 text-xs font-bold rounded-lg transition-all", activeTab === 'nearby' ? "bg-white text-blue-600 shadow-sm" : "text-slate-500")}
            >
              Nearby Tasks
            </button>
          </div>
        )}
      </div>

      {selectedTask ? (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto space-y-6">
          <button onClick={() => setSelectedTask(null)} className="flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-widest">
            <ChevronRight className="w-4 h-4 rotate-180" /> Back to Tasks
          </button>
          <Card className="border-none shadow-xl">
             <div className="flex items-center gap-4 mb-8">
               <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                 <Package className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="text-lg font-bold">{selectedTask.title}</h3>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TASK ID: #{selectedTask.id.slice(-6)}</p>
               </div>
               <Badge variant={selectedTask.urgency.toLowerCase() as any} className="ml-auto">{selectedTask.urgency}</Badge>
             </div>

             <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mb-4">
                    <span>Progress</span>
                    <span className="text-blue-600">On the Way</span>
                  </div>
                  <div className="relative h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="absolute h-full bg-blue-500 rounded-full transition-all duration-1000" style={{ width: '75%' }} />
                  </div>
                  <div className="flex justify-between mt-4">
                    {[
                      { l: 'Assigned', done: true },
                      { l: 'In Progress', done: true },
                      { l: 'On the Way', done: true },
                      { l: 'Completed', done: false }
                    ].map((step, i) => (
                      <div key={i} className="flex flex-col items-center gap-2">
                        <div className={cn("w-5 h-5 rounded-full flex items-center justify-center border-2 transition-all", step.done ? "bg-blue-600 border-blue-600" : "bg-white border-slate-200")}>
                           {step.done && <CheckCircle2 className="w-3 h-3 text-white" />}
                        </div>
                        <span className={cn("text-[8px] font-black uppercase tracking-tighter", step.done ? "text-blue-600" : "text-slate-300")}>{step.l}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8 border-t border-slate-50 pt-8">
                   <div className="space-y-4">
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Details</p>
                     <div className="space-y-3">
                        <div className="flex items-center gap-3">
                           <UserIcon className="w-3.5 h-3.5 text-slate-400" />
                           <p className="text-xs font-bold">Assigned to: <span className="text-slate-500">Rohit Sharma</span></p>
                        </div>
                        <div className="flex items-center gap-3">
                           <MapPin className="w-3.5 h-3.5 text-slate-400" />
                           <p className="text-xs font-bold">Distance: <span className="text-slate-500">2.1 km</span></p>
                        </div>
                     </div>
                   </div>
                   <div className="space-y-4 text-right">
                     <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Timing</p>
                     <div className="space-y-3 font-bold text-xs">
                        <p className="">Start Time: <span className="text-slate-500 font-black ml-2">10:30 AM</span></p>
                        <p className="">Estimated: <span className="text-blue-600 font-black ml-2">11:15 AM</span></p>
                     </div>
                   </div>
                </div>

                <button className="w-full py-4 bg-slate-900 text-white font-black uppercase tracking-widest rounded-2xl shadow-xl shadow-slate-200 hover:bg-black transition-all">Mark as Completed</button>
             </div>
          </Card>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {tasks.map((req) => (
            <motion.div
              key={req.id}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedTask(req)}
              className="cursor-pointer"
            >
              <Card className="flex flex-col md:flex-row gap-6 hover:border-blue-200 transition-all border-none shadow-sm">
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <Badge variant={req.urgency.toLowerCase() as any}>{req.urgency} Urgency</Badge>
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">TASK ID: #{req.id.slice(-6)}</span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">{req.title}</h3>
                  <div className="flex flex-wrap gap-4 text-[10px] font-black uppercase tracking-tight text-slate-400">
                    <div className="flex items-center gap-1.5 ">
                      <MapPin className="w-3.5 h-3.5" />
                      {req.location.address}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDistanceToNow(new Date(req.createdAt))} ago
                    </div>
                    <div className="text-blue-500">Skills: Driving, Handling</div>
                  </div>
                </div>
                
                <div className="md:w-32 flex items-center">
                  <button className="w-full py-2.5 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
                    {activeTab === 'assigned' ? 'Track' : 'Accept'}
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export const ReportsView = ({ requests }: { requests: AidRequest[] }) => {
  const categoryData = [
    { name: 'Food', value: 40, color: '#2563eb' },
    { name: 'Medical', value: 25, color: '#7c3aed' },
    { name: 'Shelter', value: 20, color: '#06b6d4' },
    { name: 'Water', value: 10, color: '#10b981' },
    { name: 'Others', value: 5, color: '#94a3b8' },
  ];

  const trendData = [
    { day: '1 May', req: 200 },
    { day: '8 May', req: 450 },
    { day: '15 May', req: 300 },
    { day: '22 May', req: 500 },
    { day: '31 May', req: 400 },
  ];

  const locationData = [
    { name: 'Indore', val: 540 },
    { name: 'Bhopal', val: 320 },
    { name: 'Jabalpur', val: 210 },
    { name: 'Gwalior', val: 180 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black tracking-tight text-slate-900 px-1">Analytics Overview</h2>
        <div className="px-4 py-2 bg-white border border-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-500 shadow-sm">
          01 May 2025 - 31 May 2025
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Requests', val: '1,356', change: '-12%', up: false },
          { label: 'Completed Tasks', val: '982', change: '+24%', up: true },
          { label: 'Active Volunteers', val: '1,245', change: '+15%', up: true },
          { label: 'Resources Used', val: '780', change: '+210%', up: true }
        ].map((s) => (
          <Card key={s.label} className="p-5">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{s.label}</p>
            <div className="flex items-end gap-3">
              <h3 className="text-2xl font-black text-slate-900 leading-none">{s.val}</h3>
              <span className={cn("text-[10px] font-black mb-0.5", s.up ? "text-green-500" : "text-red-500")}>{s.change}</span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="h-96">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Requests by Category</h4>
          <div className="flex h-64">
            <ResponsiveContainer width="60%" height="100%">
              <PieChart>
                <Pie data={categoryData} innerRadius={60} outerRadius={85} paddingAngle={5} dataKey="value">
                  {categoryData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 flex flex-col justify-center space-y-4">
              {categoryData.map((c) => (
                <div key={c.name} className="flex items-center justify-between text-xs font-bold">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />
                    <span className="text-slate-600">{c.name}</span>
                  </div>
                  <span className="text-slate-400">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="h-96">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Requests Trend</h4>
          <ResponsiveContainer width="100%" height="70%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="day" fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
              <YAxis fontSize={10} axisLine={false} tickLine={false} tick={{ fill: '#94a3b8' }} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: '1px solid #f1f5f9' }} />
              <Line type="monotone" dataKey="req" stroke="#2563eb" strokeWidth={3} dot={{ fill: '#2563eb', strokeWidth: 2, r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="h-80">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Top Locations</h4>
          <div className="space-y-6">
            {locationData.map((l) => (
              <div key={l.name} className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase text-slate-600">
                  <span>{l.name}</span>
                  <span>{l.val}</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-slate-400 transition-all duration-1000" 
                    style={{ width: `${(l.val / 600) * 100}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="h-80 flex flex-col">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-8">Volunteer Engagement</h4>
          <div className="flex-1 flex items-center justify-center gap-8">
            <ResponsiveContainer width="50%" height="100%">
              <PieChart>
                <Pie data={[{n:'Active',v:70,c:'#2563eb'}, {n:'Inactive',v:30,c:'#cbd5e1'}]} innerRadius={50} outerRadius={70} dataKey="v">
                  {[{c:'#2563eb'},{c:'#cbd5e1'}].map((e,i) => <Cell key={i} fill={e.c} />)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-600" />
                <span className="text-xs font-black text-slate-900">70% ACTIVE</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <span className="text-xs font-black text-slate-400">30% INACTIVE</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export const ProfileView = ({ user }: { user: Volunteer | NGO | null }) => {
  if (!user) return (
    <div className="flex flex-col items-center justify-center h-96 space-y-4">
      <div className="w-16 h-16 bg-slate-100 rounded-3xl flex items-center justify-center">
        <UserIcon className="w-8 h-8 text-slate-300" />
      </div>
      <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">Please sign in to view profile</p>
    </div>
  );

  const isVolunteer = user.role === 'Volunteer';
  const volunteer = user as Volunteer;

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <Card className="p-0 border-none shadow-xl overflow-hidden">
        <div className="h-32 bg-slate-900 relative">
          <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
        </div>
        <div className="px-8 pb-8 flex flex-col items-center">
          <div className="relative -mt-16 mb-4">
            <img 
              src={user.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} 
              className="w-32 h-32 rounded-[40px] border-8 border-white bg-blue-100 shadow-xl"
              alt="avatar"
            />
            <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-white rounded-full" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 lowercase tracking-tight">@{user.name.toLowerCase().replace(' ', '')}</h2>
          <div className="flex items-center gap-2 mt-1">
             <Badge variant="info">{user.role}</Badge>
             {isVolunteer && <span className="text-amber-500 flex items-center gap-1 text-xs font-black">★ 4.8 <span className="text-slate-300 font-bold">(120 tasks)</span></span>}
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="border-slate-100 shadow-sm">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Details</h4>
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-300 uppercase">Skills & Expertise</p>
              <div className="flex flex-wrap gap-2">
                {isVolunteer ? volunteer.skills.map(s => (
                  <span key={s} className="px-3 py-1 bg-slate-50 border border-slate-100 rounded-lg text-xs font-bold text-slate-600">{s}</span>
                )) : (user as NGO).focusAreas.map(s => (
                  <span key={s} className="px-3 py-1 bg-blue-50 border border-blue-100 rounded-lg text-xs font-bold text-blue-600">{s}</span>
                ))}
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-300 uppercase">Availability</p>
              <p className="text-sm font-bold text-slate-700">{isVolunteer ? 'Mon - Sun, 8:00 AM - 8:00 PM' : '24/7 Response Active'}</p>
            </div>
            <div className="space-y-1">
              <p className="text-[10px] font-black text-slate-300 uppercase">Location Basis</p>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                <MapPin className="w-4 h-4 text-slate-400" />
                {user.location?.address || 'Global Hub'}
              </div>
            </div>
          </div>
        </Card>

        <Card className="border-slate-100 shadow-sm flex flex-col justify-between">
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Recent Impact</h4>
          <div className="flex-1 flex flex-col items-center justify-center py-4">
            <div className="text-4xl font-black text-blue-600 mb-1">12</div>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Successful Missions</p>
          </div>
          <button className="w-full py-3 bg-slate-50 border border-slate-100 rounded-xl text-xs font-black text-slate-500 uppercase tracking-widest hover:bg-slate-100 transition-all">View All Activity</button>
        </Card>
      </div>
    </div>
  );
};
