import { SPECIES_LIST } from '../constants';
import { motion, AnimatePresence } from 'motion/react';
import { X, Info, Leaf } from 'lucide-react';

interface SpeciesGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SpeciesGuide = ({ isOpen, onClose }: SpeciesGuideProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 w-full h-[90vh] bg-white shadow-[0_-20px_50px_rgba(0,0,0,0.15)] z-[100] flex flex-col rounded-t-[40px] overflow-hidden"
        >
          <div className="flex justify-center p-3 bg-white">
            <div className="w-12 h-1 bg-slate-200 rounded-full" />
          </div>
          <div className="px-6 py-4 flex justify-between items-center bg-white border-b border-slate-100">
            <div>
              <h2 className="text-xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                <Leaf size={20} className="text-emerald-500" /> Species Manual
              </h2>
              <p className="text-xs text-slate-400 font-medium">Native Trees of Karnataka</p>
            </div>
            <button onClick={onClose} className="p-2 bg-slate-50 text-slate-400 hover:bg-slate-100 rounded-full">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-8 pb-32">
            {SPECIES_LIST.map((s) => (
              <div key={s.id} className="group flex flex-col gap-3 p-4 rounded-2xl bg-slate-50 hover:bg-emerald-50 transition-colors border border-transparent hover:border-emerald-100">
                <img 
                  src={s.imageUrl} 
                  alt={s.nameEn} 
                  className="w-full h-40 object-cover rounded-xl shadow-md"
                />
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-bold text-slate-900">{s.nameEn}</h3>
                    <span className="text-[10px] px-2 py-1 bg-emerald-100 text-emerald-700 rounded-full font-bold uppercase">
                      x{s.oxygenFactor} Factor
                    </span>
                  </div>
                  <p className="text-sm font-medium text-emerald-600 mb-2">{s.nameKn}</p>
                  <p className="text-xs italic text-slate-500 mb-3">{s.scientificName}</p>
                  
                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">English</span>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.descriptionEn}</p>
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">ಕನ್ನಡ (Kannada)</span>
                      <p className="text-xs text-slate-600 leading-relaxed">{s.descriptionKn}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 italic text-[10px] text-slate-400">
            * Oxygen factors are simulated based on typical sequestration rates of native Karnataka species.
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
