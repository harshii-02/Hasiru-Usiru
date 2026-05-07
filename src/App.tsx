import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, 
  Plus, 
  Map as MapIcon, 
  BookOpen, 
  LogOut, 
  LogIn, 
  ShieldCheck, 
  TreePine, 
  AlertCircle,
  X 
} from 'lucide-react';
import { MapContainer } from './components/Map';
import { TreeData, subscribeToTrees } from './services/treeService';
import { OxygenScore } from './components/OxygenScore';
import { TreeTagger } from './components/TreeTagger';
import { SpeciesGuide } from './components/SpeciesGuide';
import { Chatbot } from './components/Chatbot';
import { auth } from './lib/firebase';
import { subscribeToAuth, loginWithGoogle, logout } from './services/authService';
import { APP_NAME, SPECIES_LIST } from './constants';

export default function App() {
  const [trees, setTrees] = useState<TreeData[]>([]);
  const [user, setUser] = useState<any>(null);
  const [selectedTree, setSelectedTree] = useState<TreeData | null>(null);
  const [isAddingAt, setIsAddingAt] = useState<{ lat: number; lng: number } | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'map' | 'guide'>('map');

  useEffect(() => {
    const unsubAuth = subscribeToAuth((u) => {
      setUser(u);
      setAuthLoading(false);
    });

    const unsubTrees = subscribeToTrees((data) => {
      setTrees(data);
    });

    return () => {
      unsubAuth();
      unsubTrees();
    };
  }, []);

  const handleMapClick = (lat: number, lng: number) => {
    if (!user) return;
    setIsAddingAt({ lat, lng });
    setSelectedTree(null);
  };

  const handleAuth = async () => {
    try {
      if (user) {
        await logout();
      } else {
        await loginWithGoogle();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-50 font-sans text-slate-900 select-none">
      {/* Status Bar / Top Header */}
      <header className="absolute top-0 left-0 w-full z-40 p-4 pt-6 flex justify-between items-center pointer-events-none">
        <div className="flex items-center gap-3 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full shadow-sm border border-emerald-100 pointer-events-auto">
          <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white">
            <TreePine size={18} />
          </div>
          <span className="font-bold tracking-tight">{APP_NAME}</span>
        </div>
        
        <div className="pointer-events-auto">
          {user ? (
            <button 
              onClick={handleAuth}
              className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md"
            >
              <img src={user.photoURL} alt="Profile" className="w-full h-full object-cover" />
            </button>
          ) : (
            <button 
              onClick={handleAuth}
              className="bg-emerald-600 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg shadow-emerald-200"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Main Content Area */}
      <main className="absolute inset-0 z-0">
        <MapContainer 
          trees={trees} 
          onSelectTree={(t) => {
            setSelectedTree(t);
            setIsAddingAt(null);
          }} 
          onMapClick={handleMapClick}
          selectedTree={selectedTree}
        />
      </main>

      {/* Bottom Sheets and Overlays */}
      <AnimatePresence>
        {isAddingAt && (
          <TreeTagger 
            location={isAddingAt} 
            onClose={() => setIsAddingAt(null)} 
            onSuccess={() => setIsAddingAt(null)}
          />
        )}
      </AnimatePresence>

      <SpeciesGuide 
        isOpen={isGuideOpen} 
        onClose={() => {
          setIsGuideOpen(false);
          setActiveTab('map');
        }} 
      />

      <AnimatePresence>
        {selectedTree && !isAddingAt && (
          <TreeDetails 
            tree={selectedTree} 
            onClose={() => setSelectedTree(null)} 
          />
        )}
      </AnimatePresence>

      {/* Android Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white border-t border-slate-100 flex justify-around items-center py-2 px-6 z-50 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={() => {
            setActiveTab('map');
            setIsGuideOpen(false);
          }}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'map' ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <div className={`p-1 px-5 rounded-full transition-all ${activeTab === 'map' ? 'bg-emerald-100' : ''}`}>
            <MapIcon size={24} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tight">Audit Map</span>
        </button>

        {/* Floating Action Button Design for Oxygen Score */}
        <div className="relative -top-6">
           <OxygenScore trees={trees} />
        </div>

        <button 
          onClick={() => {
            setActiveTab('guide');
            setIsGuideOpen(true);
          }}
          className={`flex flex-col items-center gap-1 transition-all ${activeTab === 'guide' ? 'text-emerald-600' : 'text-slate-400'}`}
        >
          <div className={`p-1 px-5 rounded-full transition-all ${activeTab === 'guide' ? 'bg-emerald-100' : ''}`}>
            <BookOpen size={24} />
          </div>
          <span className="text-[10px] font-bold uppercase tracking-tight">Species</span>
        </button>
      </nav>

      {/* Helper Prompt */}
      <Chatbot />
      <AnimatePresence>
        {!user && !authLoading && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed top-24 left-1/2 -translate-x-1/2 z-40 w-[90%] max-w-sm"
          >
            <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-4">
              <AlertCircle size={24} className="text-emerald-400 shrink-0" />
              <p className="text-xs font-medium">To tag trees or mark empty pits, please sign in with your Google account.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TreeDetails({ tree, onClose }: { tree: TreeData; onClose: () => void }) {
  const species = SPECIES_LIST.find(s => s.id === tree.speciesId);

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed bottom-0 left-0 w-full max-h-[70vh] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-[100] flex flex-col border-t border-slate-100"
    >
      <div className="flex justify-center p-3">
        <div className="w-12 h-1 bg-slate-200 rounded-full" />
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        {tree.type === 'tree' ? (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="text-4xl">🌳</div>
              <h3 className="text-xl font-black text-slate-900">{species?.nameEn || 'Unknown Species'}</h3>
              <p className="text-emerald-600 font-bold">{species?.nameKn}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-slate-50 rounded-2xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Health</span>
                <p className="font-black text-slate-800 capitalize leading-relaxed">{tree.health}</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Girth</span>
                <p className="font-black text-slate-800 leading-relaxed">{tree.girth} <span className="text-xs font-normal">cm</span></p>
              </div>
            </div>

            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 uppercase">Est. Oxygen Yield</span>
                <p className="text-2xl font-black text-emerald-900 leading-tight">
                  {(((tree.girth || 0) * (species?.oxygenFactor || 1)) / 10).toFixed(1)} <span className="text-xs font-normal">kg/yr</span>
                </p>
              </div>
              <AlertCircle size={20} className="text-emerald-300" />
            </div>

            {tree.note && (
              <div className="p-4 border border-slate-100 rounded-2xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Auditor Notes</span>
                <p className="text-sm text-slate-600 mt-1 italic">"{tree.note}"</p>
              </div>
            )}
          </div>
        ) : (
          <div className="p-6 space-y-6">
            <div className="text-center space-y-2">
              <div className="text-4xl">🕳️</div>
              <h3 className="text-xl font-black text-slate-900 uppercase tracking-tighter">Planting Required</h3>
              <p className="text-rose-600 font-bold">ಖಾಲಿ ಗುಂಡಿ (Empty Pit)</p>
            </div>
            
            <div className="p-6 bg-rose-50 border border-rose-100 rounded-2xl text-center">
              <p className="text-sm text-rose-800 leading-relaxed">
                This location has been marked as a viable planting spot. Planting a native tree here like <b>Neem</b> or <b>Peepal</b> would contribute significantly to the urban canopy.
              </p>
            </div>

            {tree.note && (
              <div className="p-4 border border-slate-100 rounded-2xl">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Auditor Notes</span>
                <p className="text-sm text-slate-600 mt-1 italic">"{tree.note}"</p>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="p-4 pt-0">
        <button 
          onClick={onClose}
          className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl font-bold transition-all"
        >
          Close Record
        </button>
      </div>
    </motion.div>
  );
}



