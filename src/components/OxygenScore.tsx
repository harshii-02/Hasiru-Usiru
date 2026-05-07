import { useMemo } from 'react';
import { TreeData } from '../services/treeService';
import { SPECIES_LIST } from '../constants';
import { Wind, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const OxygenScore = ({ trees }: { trees: TreeData[] }) => {
  const totalScore = useMemo(() => {
    return trees.reduce((acc, tree) => {
      if (tree.type === 'pit' || tree.health === 'dead') return acc;
      const species = SPECIES_LIST.find(s => s.id === tree.speciesId);
      const factor = species?.oxygenFactor || 1.0;
      return acc + ((tree.girth || 0) * factor) / 10;
    }, 0);
  }, [trees]);

  return (
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="flex flex-col items-center group cursor-default"
    >
      <div className="w-16 h-16 bg-emerald-600 rounded-2xl rotate-45 shadow-lg shadow-emerald-200 flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-[225deg] transition-all duration-500">
        <div className="-rotate-45">
          <Wind size={28} />
        </div>
      </div>
      <div className="mt-4 text-center">
        <div className="text-[14px] font-black text-slate-800 leading-none">
          {totalScore.toFixed(0)}kg
        </div>
        <div className="text-[8px] font-bold text-emerald-600 uppercase tracking-tighter">Oxygen / Yr</div>
      </div>
    </motion.div>
  );
};
