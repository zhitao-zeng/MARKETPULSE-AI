import React from 'react';
import { ArrowUp, ArrowDown, Minus, Activity } from 'lucide-react';

interface IndexCardProps {
  name: string;
  value: string;
  change: string;
  changeType: 'up' | 'down' | 'flat';
  details?: string;
}

export const IndexCard: React.FC<IndexCardProps> = ({ name, value, change, changeType, details }) => {
  let colorClass = 'text-slate-400';
  let bgClass = 'border-slate-700';
  let Icon = Minus;

  if (changeType === 'up') {
    colorClass = 'text-emerald-400';
    bgClass = 'border-emerald-900/50 hover:border-emerald-500/30';
    Icon = ArrowUp;
  } else if (changeType === 'down') {
    colorClass = 'text-rose-400';
    bgClass = 'border-rose-900/50 hover:border-rose-500/30';
    Icon = ArrowDown;
  }

  return (
    <div className={`bg-slate-800/80 rounded-xl p-5 border ${bgClass} shadow-lg transition-colors flex flex-col justify-between h-full`}>
      <div className="flex justify-between items-start mb-3">
         <h3 className="text-slate-300 text-sm font-semibold uppercase tracking-wider">{name}</h3>
         {details && (
           <div title={details}>
             <Activity size={14} className="text-slate-600" />
           </div>
         )}
      </div>
      
      <div>
        <div className="flex items-baseline justify-between gap-2">
            <span className="text-2xl font-bold text-white tracking-tight">{value}</span>
            <div className={`flex items-center gap-1 text-base font-semibold ${colorClass}`}>
            <Icon size={16} />
            <span>{change}</span>
            </div>
        </div>
        {details && (
            <div className="mt-3 pt-3 border-t border-slate-700/50">
                <p className="text-xs text-slate-500 break-words leading-relaxed">{details}</p>
            </div>
        )}
      </div>
    </div>
  );
};