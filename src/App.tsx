import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  LayoutDashboard, 
  Map as MapIcon, 
  PlusCircle, 
  Bell, 
  Activity, 
  User as UserIcon,
  Search,
  CheckCircle2,
  AlertCircle,
  Clock,
  ChevronRight,
  ShieldCheck,
  Building2,
  Users,
  X,
  Info,
  Package,
  FileBarChart,
  Settings,
  LogOut,
  TrendingUp,
  MapPin
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Role, 
  AidRequest, 
  Volunteer, 
  NGO, 
  Notification, 
  RequestCategory, 
  UrgencyLevel 
} from './types';
import { 
  DashboardView, 
  RequestFeed, 
  MapView, 
  Card, 
  Badge,
  RequestDetailModal,
  ResourcesView,
  TasksView,
  ReportsView,
  ProfileView
} from './components/SmartSourceComponents';
import { 
  MOCK_VOLUNTEERS, 
  MOCK_NGOS, 
  INITIAL_REQUESTS, 
  MOCK_RESOURCES,
  findBestMatches, 
  generateNotification 
} from './services/mockData';
import { categorizeRequest } from './services/geminiService';
import { cn } from './lib/utils';
import { formatDistanceToNow, subHours } from 'date-fns';

type View = 'Dashboard' | 'Map' | 'Needs' | 'Post' | 'Profile' | 'Admin' | 'Resources' | 'Tasks' | 'Reports';

export default function App() {
  const [activeView, setActiveView] = useState<View>('Dashboard');
  const [currentUser, setCurrentUser] = useState<Volunteer | NGO | null>(null);
  const [requests, setRequests] = useState<AidRequest[]>(INITIAL_REQUESTS);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "n1",
      userId: "v1",
      title: "New Task Assigned",
      message: "Deliver Food Packets to Indore, MP. Action required within 2 hours.",
      type: "info",
      isRead: false,
      createdAt: subHours(new Date(), 0.1).toISOString()
    },
    {
      id: "n2",
      userId: "v1",
      title: "Task Update",
      message: "Shelter Support marked complete by NGO Global Relief.",
      type: "success",
      isRead: false,
      createdAt: subHours(new Date(), 1).toISOString()
    }
  ]);
  const [showNotificationCenter, setShowNotificationCenter] = useState(false);
  const [workflowStep, setWorkflowStep] = useState(0); 

  // Simulation logic...
  const simulateRegistration = (role: Role) => {
    if (role === 'Volunteer') {
      setCurrentUser(MOCK_VOLUNTEERS[0]);
    } else {
      setCurrentUser({ ...MOCK_NGOS[0], role: 'NGO' } as NGO);
    }
    addNotification("Welcome to SmartSource", `You've registered as a ${role}. Profile active.`, 'success');
    setWorkflowStep(1);
    setActiveView('Dashboard');
  };

  const addNotification = (title: string, message: string, type: Notification['type'] = 'info') => {
    const newNotif = generateNotification(currentUser?.id || 'guest', title, message, type);
    setNotifications(prev => [newNotif, ...prev]);
  };

  const [newRequestText, setNewRequestText] = useState("");
  const [isPosting, setIsPosting] = useState(false);
  const [categorizingResult, setCategorizingResult] = useState<any>(null);
  const [matchResults, setMatchResults] = useState<any[]>([]);
  const [selectedRequest, setSelectedRequest] = useState<AidRequest | null>(null);

  const handlePostRequest = async () => {
    if (!newRequestText.trim()) return;
    setIsPosting(true);
    setWorkflowStep(2);
    const result = await categorizeRequest(newRequestText);
    setCategorizingResult(result);
    setWorkflowStep(3);
    const newReq: AidRequest = {
      id: `req-${Date.now()}`,
      title: newRequestText.slice(0, 40) + (newRequestText.length > 40 ? '...' : ''),
      description: newRequestText,
      category: result.category,
      urgency: result.urgency,
      status: 'Matching',
      location: { lat: 40.7128, lng: -74.0060, address: "Global Citizen Hub" },
      requesterId: currentUser?.id || 'guest',
      requesterName: currentUser?.name || 'Anonymous',
      createdAt: new Date().toISOString()
    };
    setRequests(prev => [newReq, ...prev]);
    setTimeout(() => {
      const matches = findBestMatches(newReq, MOCK_VOLUNTEERS);
      setMatchResults(matches);
      setWorkflowStep(4);
      addNotification(`Match Found`, `3 volunteers for ${result.category}.`, 'info');
      setWorkflowStep(5);
      setIsPosting(false);
    }, 2000);
  };

  const resetWorkflow = () => {
    setWorkflowStep(0);
    setNewRequestText("");
    setCategorizingResult(null);
    setMatchResults([]);
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden">
      {/* Sidebar - Desktop Only */}
      <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col shrink-0">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-100">S</div>
          <h1 className="text-xl font-bold tracking-tight text-blue-900">SmartSource</h1>
        </div>
        
        <nav className="flex-1 px-4 space-y-1">
          <SidebarLink active={activeView === 'Dashboard'} onClick={() => setActiveView('Dashboard')} label="Dashboard" icon={LayoutDashboard} />
          <SidebarLink active={activeView === 'Needs'} onClick={() => setActiveView('Needs')} label="Needs" icon={Activity} badge={requests.length} />
          <SidebarLink active={activeView === 'Resources'} onClick={() => setActiveView('Resources')} label="Resources" icon={Package} />
          <SidebarLink active={activeView === 'Tasks'} onClick={() => setActiveView('Tasks')} label="Tasks" icon={TrendingUp} />
          <SidebarLink active={activeView === 'Map'} onClick={() => setActiveView('Map')} label="Live Map" icon={MapIcon} />
          <SidebarLink active={activeView === 'Reports'} onClick={() => setActiveView('Reports')} label="Reports" icon={FileBarChart} />
          <SidebarLink active={activeView === 'Admin'} onClick={() => setActiveView('Admin')} label="Settings" icon={Settings} />
        </nav>

        <div className="px-4 py-8 mt-auto border-t border-slate-100">
           <SidebarLink active={false} onClick={() => {}} label="Logout" icon={LogOut} />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 shrink-0">
          <div className="flex gap-4">
            <div className="bg-slate-100 px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 text-slate-700">
              <span className="w-2 h-2 bg-green-500 rounded-full shadow-lg shadow-green-100"></span> 
              NGO: {currentUser?.role === 'NGO' ? (currentUser as NGO).organizationName : 'Global Relief'}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex gap-2">
              <button 
                onClick={() => setShowNotificationCenter(!showNotificationCenter)}
                className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-100 transition-all relative"
              >
                <Bell className="w-4 h-4" />
                {notifications.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />}
              </button>
            </div>
            
            <div className="flex items-center gap-3 border-l border-slate-100 pl-6 cursor-pointer" onClick={() => setActiveView('Profile')}>
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{currentUser?.name || "Sign In"}</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-tight">{currentUser?.role || "Humanitarian"}</p>
              </div>
              <img 
                src={currentUser?.avatar || "https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"} 
                className="w-10 h-10 rounded-full bg-blue-100 border-2 border-white shadow-sm"
                alt="profile"
              />
            </div>
          </div>
        </header>

        <section className="p-8 flex-1 overflow-y-auto space-y-8 pb-32">
          <AnimatePresence mode="wait">
            {activeView === 'Dashboard' && (
              <motion.div key="dash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
                <DashboardView requests={requests} volunteers={MOCK_VOLUNTEERS} />
              </motion.div>
            )}

            {activeView === 'Map' && (
              <motion.div key="map" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <MapView requests={requests} volunteers={MOCK_VOLUNTEERS} />
              </motion.div>
            )}

            {activeView === 'Needs' && (
              <motion.div key="needs" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <RequestFeed 
                  requests={requests} 
                  volunteers={MOCK_VOLUNTEERS} 
                  onSelect={(req) => setSelectedRequest(req)} 
                />
              </motion.div>
            )}

            {activeView === 'Resources' && (
              <motion.div key="resources" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ResourcesView resources={MOCK_RESOURCES} />
              </motion.div>
            )}

            {activeView === 'Tasks' && (
              <motion.div key="tasks" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <TasksView requests={requests} volunteers={MOCK_VOLUNTEERS} />
              </motion.div>
            )}

            {activeView === 'Reports' && (
              <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ReportsView requests={requests} />
              </motion.div>
            )}

            {activeView === 'Profile' && (
              <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <ProfileView user={currentUser} />
              </motion.div>
            )}

            {activeView === 'Post' && (
              <motion.div key="post" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}>
                <Card className="max-w-2xl mx-auto shadow-2xl shadow-blue-900/5">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold tracking-tight mb-1">Identify a Need</h2>
                    <p className="text-slate-500 text-sm font-medium">Post a request to auto-match with responders.</p>
                  </div>
                  {workflowStep === 0 ? (
                    <div className="space-y-4">
                      <textarea 
                        value={newRequestText}
                        onChange={(e) => setNewRequestText(e.target.value)}
                        placeholder="What is needed? (e.g., 'Need medicine at Sector 7-4')"
                        className="w-full h-32 p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-blue-300 transition-all font-medium text-lg placeholder:text-slate-300"
                      />
                      <button 
                        onClick={handlePostRequest}
                        disabled={!newRequestText.trim()}
                        className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                      >
                        {isPosting ? <Activity className="w-5 h-5 animate-spin" /> : <PlusCircle className="w-5 h-5" />}
                        {isPosting ? 'Analyzing...' : 'Post Request'}
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      <div className="relative pt-8 pb-4">
                        <div className="absolute top-0 left-0 w-full h-1 bg-slate-100 rounded-full" />
                        <div className="absolute top-0 left-0 h-1 bg-blue-600 rounded-full transition-all duration-500" style={{ width: `${(workflowStep / 6) * 100}%` }} />
                        <div className="flex justify-between text-[10px] font-black uppercase text-slate-400 tracking-widest mt-2 px-2">
                           {['Post', 'Analyze', 'Categorize', 'Match', 'Notify', 'Track'].map((s, i) => (
                             <span key={s} className={cn(workflowStep >= i + 1 ? "text-blue-600" : "")}>{s}</span>
                           ))}
                        </div>
                      </div>
                      <div className="space-y-4">
                        {workflowStep >= 3 && categorizingResult && (
                           <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                             <div className="flex justify-between mb-3">
                               <h4 className="font-bold text-blue-900 text-sm flex items-center gap-2 uppercase tracking-tight">AI Diagnostic</h4>
                               <Badge variant={categorizingResult.urgency.toLowerCase() as any}>{categorizingResult.urgency}</Badge>
                             </div>
                             <div className="flex flex-wrap gap-2">
                               <span className="px-2 py-1 bg-white rounded-lg text-[10px] font-black border border-blue-100">CATEGORY: {categorizingResult.category}</span>
                               {categorizingResult.tags.map((tag: string) => (
                                 <span key={tag} className="px-2 py-1 bg-white/50 rounded-lg text-[10px] font-bold text-slate-500 border border-slate-100 uppercase">#{tag}</span>
                               ))}
                             </div>
                          </motion.div>
                        )}
                        {workflowStep >= 4 && matchResults.length > 0 && (
                          <div className="space-y-2">
                            <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Recommended Responders</h4>
                            {matchResults.map((match, i) => (
                              <div key={i} className="flex items-center gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                                <img src={MOCK_VOLUNTEERS.find(v => v.id === match.volunteerId)?.avatar} className="w-10 h-10 rounded-full shadow-md" alt="vol" />
                                <div className="flex-1">
                                  <p className="text-sm font-bold">{MOCK_VOLUNTEERS.find(v => v.id === match.volunteerId)?.name}</p>
                                  <p className="text-xs text-slate-400 font-medium">{match.distanceKm}km • {match.skillMatch.join(', ')}</p>
                                </div>
                                <span className="text-xs font-black text-green-600 uppercase tracking-tighter">{match.score}% SCORE</span>
                              </div>
                            ))}
                          </div>
                        )}
                        {workflowStep >= 5 && (
                          <div className="flex gap-4">
                            <button className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-100 hover:bg-blue-700">Send Alerts</button>
                            <button onClick={resetWorkflow} className="px-8 py-4 bg-slate-100 text-slate-500 font-bold rounded-2xl">Reset</button>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            )}

            {activeView === 'Profile' && (
              <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {!currentUser ? (
                  <Card className="max-w-md mx-auto text-center space-y-8 p-10">
                    <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center mx-auto shadow-2xl shadow-blue-200 rotate-6">
                      <ShieldCheck className="w-10 h-10 text-white" />
                    </div>
                    <div>
                      <h2 className="text-2xl font-bold tracking-tight">Identity Verification</h2>
                      <p className="text-slate-500 text-sm px-4">Secure your humanitarian credentials to start coordinating relief.</p>
                    </div>
                    <div className="flex flex-col gap-3">
                      <ProfileSelectionButton onClick={() => simulateRegistration('Volunteer')} label="Volunteer" desc="Skill-based field response" color="green" icon={Users} />
                      <ProfileSelectionButton onClick={() => simulateRegistration('NGO')} label="NGO Support" desc="Logistics & Resource orchestration" color="blue" icon={Building2} />
                    </div>
                  </Card>
                ) : (
                  <div className="max-w-4xl mx-auto space-y-8">
                     <Card className="flex items-center gap-8 p-8 relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-10 bg-blue-50/20 rounded-full blur-3xl -mr-10 -mt-10" />
                        <img src={currentUser.avatar} className="w-24 h-24 rounded-3xl border-4 border-white shadow-xl relative z-10" alt="profile" />
                        <div className="relative z-10">
                          <h2 className="text-3xl font-bold tracking-tight">{currentUser.name}</h2>
                          <div className="flex gap-2 mt-3">
                            <Badge variant="info">{currentUser.role}</Badge>
                            {currentUser.role === 'Volunteer' && (currentUser as Volunteer).verified && <Badge variant="success">Credentialed</Badge>}
                          </div>
                        </div>
                        <button onClick={() => setCurrentUser(null)} className="ml-auto px-4 py-2 text-xs font-bold text-red-500 hover:bg-red-50 rounded-xl uppercase tracking-widest relative z-10">Sign Out</button>
                     </Card>
                     <div className="grid md:grid-cols-2 gap-6">
                        <Card>
                          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 px-1 border-l-4 border-blue-500">Expertise</h4>
                          <div className="flex flex-wrap gap-2">
                             {(currentUser.role === 'Volunteer' ? (currentUser as Volunteer).skills : (currentUser as NGO).focusAreas).map(s => (
                               <span key={s} className="px-3 py-1.5 bg-slate-50 rounded-xl text-xs font-bold text-slate-700 border border-slate-100 uppercase tracking-tight">{s}</span>
                             ))}
                          </div>
                        </Card>
                        <Card>
                          <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-6 px-1 border-l-4 border-green-500">Recent Logs</h4>
                          <div className="space-y-3">
                             <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl text-xs font-bold">
                               <Clock className="w-4 h-4 text-slate-400" /> Authorized Session Initiated
                               <span className="ml-auto text-slate-300 uppercase">Now</span>
                             </div>
                          </div>
                        </Card>
                     </div>
                  </div>
                )}
              </motion.div>
            )}

            {activeView === 'Admin' && (
              <motion.div key="admin" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                <div className="grid lg:grid-cols-3 gap-8">
                   <Card className="lg:col-span-2">
                      <div className="flex justify-between items-center mb-8">
                        <h3 className="font-bold text-lg tracking-tight">Database Propagation</h3>
                        <button className="px-4 py-2 bg-blue-600 text-white text-[10px] font-black rounded-lg uppercase tracking-widest shadow-lg shadow-blue-100">Force Merge</button>
                      </div>
                      <div className="space-y-3">
                         {[
                           { name: 'Global Relief Hub', status: 'Live', count: '1.2k', color: 'bg-green-500' },
                           { name: 'Red Cross Legacy', status: 'Migrating', count: '4.8k', color: 'bg-blue-500' },
                           { name: 'Municipal Core', status: 'Idle', count: '0.9k', color: 'bg-slate-300' }
                         ].map(n => (
                           <div key={n.name} className="flex items-center gap-4 p-4 bg-slate-50/50 border border-slate-100 rounded-2xl">
                             <div className={cn("w-2 h-2 rounded-full", n.color)} />
                             <div className="flex-1"><p className="text-sm font-bold">{n.name}</p></div>
                             <div className="text-right">
                               <p className="text-sm font-black">{n.count}</p>
                               <p className="text-[10px] uppercase font-bold text-slate-400">{n.status}</p>
                             </div>
                           </div>
                         ))}
                      </div>
                   </Card>
                   <Card className="h-fit">
                      <h3 className="font-bold text-lg tracking-tight mb-4">Traffic Insights</h3>
                      <div className="flex justify-between items-end gap-2 h-32">
                        {[4,8,6,12,7,10,3,9].map((h, i) => (
                          <div key={i} className="flex-1 bg-slate-100 rounded-t-lg relative group">
                            <div 
                              className="absolute bottom-0 left-0 w-full bg-blue-600 rounded-t-lg transition-all" 
                              style={{ height: `${(h/12)*100}%` }} 
                            />
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">Inbound Req/Minute</p>
                   </Card>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>

        {/* Mobile Bottom Navigation */}
        <nav className="lg:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-sm bg-white/95 backdrop-blur-xl border border-slate-100 shadow-2xl rounded-3xl p-1.5 flex items-center justify-around z-50">
           <MobileNavTab active={activeView === 'Dashboard'} onClick={() => setActiveView('Dashboard')} icon={LayoutDashboard} label="Dash" />
           <MobileNavTab active={activeView === 'Map'} onClick={() => setActiveView('Map')} icon={MapIcon} label="Map" />
           <button 
             onClick={() => setActiveView('Post')}
             className="w-12 h-12 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center -translate-y-4"
           >
             <PlusCircle className="w-6 h-6" />
           </button>
           <MobileNavTab active={activeView === 'Needs'} onClick={() => setActiveView('Needs')} icon={Activity} label="Feed" />
           <MobileNavTab active={activeView === 'Admin'} onClick={() => setActiveView('Admin')} icon={Users} label="Admin" />
        </nav>
      </main>

      {/* Notification Center */}
      <AnimatePresence>
        {showNotificationCenter && (
          <NotificationPanel notifications={notifications} onClose={() => setShowNotificationCenter(false)} />
        )}
      </AnimatePresence>

      {/* Request Detail Modal */}
      <AnimatePresence>
        {selectedRequest && (
          <RequestDetailModal 
            request={selectedRequest} 
            volunteers={MOCK_VOLUNTEERS}
            onClose={() => setSelectedRequest(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function SidebarLink({ active, onClick, label, badge, icon: Icon }: { active: boolean, onClick: () => void, label: string, badge?: number, icon: any }) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-bold transition-all group",
        active ? "bg-blue-600 text-white shadow-lg shadow-blue-100" : "text-slate-500 hover:bg-slate-50"
      )}
    >
      <Icon className={cn("w-4 h-4 transition-all", active ? "text-white" : "text-slate-400 group-hover:text-blue-500")} />
      {label}
      {badge !== undefined && badge > 0 && (
        <span className={cn("ml-auto text-[10px] px-2 py-0.5 rounded-full font-black border", active ? "bg-blue-500 text-white border-blue-400" : "bg-red-50 text-red-600 border-red-100")}>{badge}</span>
      )}
    </button>
  );
}

function MobileNavTab({ active, onClick, icon: Icon, label }: any) {
  return (
    <button onClick={onClick} className={cn("flex flex-col items-center gap-1 p-2 rounded-2xl", active ? "text-blue-600" : "text-slate-400")}>
       <Icon className="w-5 h-5" />
       <span className="text-[8px] font-black uppercase tracking-tighter">{label}</span>
    </button>
  );
}

function ProfileSelectionButton({ onClick, label, desc, color, icon: Icon }: any) {
  const colors = {
    green: "bg-green-50 text-green-700 hover:border-green-200",
    blue: "bg-blue-50 text-blue-700 hover:border-blue-200"
  } as any;
  return (
    <button onClick={onClick} className={cn("group flex items-center gap-4 p-4 border border-slate-100 rounded-3xl transition-all text-left", colors[color])}>
       <div className={cn("p-4 rounded-2xl bg-white shadow-sm transition-transform group-hover:scale-110", color === 'green' ? 'text-green-600' : 'text-blue-600')}>
         <Icon className="w-6 h-6" />
       </div>
       <div>
         <p className="font-bold text-sm tracking-tight">{label}</p>
         <p className="text-[10px] opacity-70 font-bold uppercase tracking-widest">{desc}</p>
       </div>
       <ChevronRight className="ml-auto w-4 h-4 opacity-50" />
    </button>
  );
}

function NotificationPanel({ notifications, onClose }: any) {
  return (
    <>
      <div className="fixed inset-0 bg-slate-900/10 backdrop-blur-sm z-[60]" onClick={onClose} />
      <motion.div initial={{ x: 400 }} animate={{ x: 0 }} exit={{ x: 400 }} className="fixed top-0 right-0 h-full w-full max-w-sm bg-white shadow-2xl z-[70] p-8 flex flex-col border-l border-slate-100">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-black tracking-tight flex items-center gap-3">Alerts</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-50 rounded-full transition-colors"><X className="w-5 h-5 text-slate-400" /></button>
        </div>
        <div className="flex-1 overflow-y-auto space-y-4">
          {notifications.map((n: any) => (
            <div key={n.id} className="p-4 rounded-3xl border border-slate-100 bg-slate-50/50 flex gap-4">
               <div className="pt-1"><Info className="w-4 h-4 text-blue-500" /></div>
               <div className="flex-1">
                 <p className="text-xs font-black uppercase text-slate-900 tracking-tight">{n.title}</p>
                 <p className="text-xs text-slate-500 mt-1 font-medium leading-relaxed">{n.message}</p>
                 <p className="text-[9px] mt-3 font-black text-slate-300 uppercase tracking-widest">{formatDistanceToNow(new Date(n.createdAt))} AGO</p>
               </div>
            </div>
          ))}
        </div>
      </motion.div>
    </>
  );
}
