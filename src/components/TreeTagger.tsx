import React, { useState } from 'react';
import { SPECIES_LIST } from '../constants';
import { TreeData, addTree } from '../services/treeService';
import { Camera, X, Plus, Trash2, TreePine as TreeIcon, MapPin } from 'lucide-react';
import { motion } from 'motion/react';

interface TreeTaggerProps {
  location: { lat: number; lng: number } | null;
  onClose: () => void;
  onSuccess: () => void;
}

export const TreeTagger = ({ location, onClose, onSuccess }: TreeTaggerProps) => {
  const [type, setType] = useState<'tree' | 'pit'>('tree');
  const [speciesId, setSpeciesId] = useState(SPECIES_LIST[0].id);
  const [health, setHealth] = useState('healthy');
  const [girth, setGirth] = useState(20);
  const [note, setNote] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) return;
    setLoading(true);
    try {
      await addTree({
        location,
        type,
        speciesId: type === 'pit' ? 'empty' : speciesId,
        health: type === 'pit' ? 'empty' : health,
        girth: type === 'pit' ? 0 : girth,
        note,
      });
      onSuccess();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!location) return null;

  return (
    <motion.div 
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed bottom-0 left-0 w-full max-h-[85vh] bg-white rounded-t-[32px] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] z-[100] flex flex-col border-t border-slate-100"
    >
      <div className="flex justify-center p-3">
        <div className="w-12 h-1 bg-slate-200 rounded-full" />
      </div>

      <div className="px-6 pb-4 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Add Green Audit Tag</h2>
          <p className="text-xs text-slate-400 font-medium lowercase">Hasiru-Usiru Auditor Tool</p>
        </div>
        <button onClick={onClose} className="p-2 bg-slate-50 text-slate-400 hover:bg-slate-100 rounded-full transition-colors">
          <X size={20} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex-1 px-6 space-y-6 overflow-y-auto pb-32">
        {/* Type Selection */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setType('tree')}
            className={`flex-1 p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
              type === 'tree' ? 'border-emerald-500 bg-emerald-50 text-emerald-700' : 'border-slate-100 text-slate-400'
            }`}
          >
            <TreeIcon size={24} />
            <span className="text-xs font-bold uppercase">Tree</span>
          </button>
          <button
            type="button"
            onClick={() => setType('pit')}
            className={`flex-1 p-3 rounded-xl border-2 flex flex-col items-center gap-2 transition-all ${
              type === 'pit' ? 'border-rose-500 bg-rose-50 text-rose-700' : 'border-slate-100 text-slate-400'
            }`}
          >
            <MapPin size={24} />
            <span className="text-xs font-bold uppercase">Empty Pit</span>
          </button>
        </div>

        {type === 'tree' && (
          <>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">Species Identification</label>
              <select 
                value={speciesId}
                onChange={(e) => setSpeciesId(e.target.value)}
                className="w-full p-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 outline-none"
              >
                {SPECIES_LIST.map(s => (
                  <option key={s.id} value={s.id}>{s.nameEn} ({s.nameKn})</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500">Health Status</label>
              <div className="grid grid-cols-2 gap-2">
                {['healthy', 'decaying', 'dead'].map((h) => (
                  <button
                    key={h}
                    type="button"
                    onClick={() => setHealth(h)}
                    className={`p-2 rounded-lg border text-sm capitalize ${
                      health === h ? 'bg-emerald-500 border-emerald-600 text-white' : 'bg-white border-slate-200 text-slate-600'
                    }`}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-500 flex justify-between">
                <span>Trunk Girth (cm)</span>
                <span className="text-emerald-600 font-bold">{girth} cm</span>
              </label>
              <input 
                type="range" 
                min="5" 
                max="300" 
                value={girth}
                onChange={(e) => setGirth(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-emerald-500" 
              />
            </div>
          </>
        )}

        {/* Note */}
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-slate-500">Field Notes</label>
          <textarea 
            className="w-full p-3 rounded-xl border border-slate-200 h-24 focus:ring-2 focus:ring-emerald-500 outline-none resize-none"
            placeholder="Condition of soil, fence needs, etc."
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        {/* Location Info (Mock accuracy) */}
        <div className="p-3 bg-blue-50 rounded-lg text-[10px] text-blue-700 flex gap-2 items-center">
          <MapPin size={14} />
          <span>Location pinned within 5m accuracy at {location.lat.toFixed(6)}, {location.lng.toFixed(6)}</span>
        </div>
      </form>

      <div className="p-4 border-t border-slate-100 bg-slate-50">
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-200 transition-all disabled:opacity-50"
        >
          {loading ? 'Submitting Audit...' : 'Register Tag'}
        </button>
      </div>
    </motion.div>
  );
};
