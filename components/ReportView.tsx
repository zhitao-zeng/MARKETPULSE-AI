import React from 'react';
import { MarketReport } from '../types';
import { IndexCard } from './IndexCard';
import { ExternalLink, TrendingUp, Cpu, Newspaper, Eye, ShieldAlert, GraduationCap, Zap, BarChart2, Activity, BookOpen, Anchor, Target, AlertTriangle } from 'lucide-react';

interface ReportViewProps {
  report: MarketReport;
}

export const ReportView: React.FC<ReportViewProps> = ({ report }) => {
  const isUS = report.type === 'US';
  const isFinance = report.type === 'FINANCE';

  // --- Render logic for FINANCE Report (Different Layout) ---
  if (isFinance) {
    return (
      <div className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Finance Header */}
        <div className="border-b border-slate-700 pb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                  <span className="text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider bg-amber-600">
                    Finance Deep Dive
                  </span>
                  <span className="text-slate-400 text-sm">{report.generatedDate}</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">{report.title}</h2>
            </div>
          </div>
          {/* Executive Summary */}
          <div className="mt-8 bg-slate-800/80 border-l-4 border-amber-500 rounded-r-xl p-6 md:p-8">
              <h3 className="text-amber-400 text-sm font-bold uppercase mb-3">执行摘要</h3>
              <p className="text-slate-200 leading-relaxed text-lg md:text-xl font-medium">
                  {report.summary}
              </p>
          </div>
        </div>

        {/* 1. Deep News List */}
        <div>
           <h3 className="flex items-center gap-3 text-2xl font-bold text-white mb-8">
              <Newspaper className="text-amber-400" size={28} />
              重点新闻深度解析
           </h3>
           <div className="space-y-6">
              {report.financeNews?.map((item, idx) => (
                  <div key={idx} className="bg-slate-800 rounded-2xl border border-slate-700 p-6 md:p-8 hover:border-amber-500/30 transition-colors">
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                          <div className="flex items-center gap-3">
                              <span className="bg-slate-900 text-amber-500 font-bold px-3 py-1 rounded text-sm border border-slate-700">#{idx + 1}</span>
                              <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                                  item.credibility === 'High' ? 'bg-emerald-900/50 text-emerald-400 border border-emerald-800' : 
                                  item.credibility === 'Medium' ? 'bg-yellow-900/50 text-yellow-400 border border-yellow-800' : 'bg-red-900/50 text-red-400'
                              }`}>可信度: {item.credibility}</span>
                          </div>
                          <div className="text-sm text-slate-400">来源: {item.source}</div>
                      </div>
                      
                      <h4 className="text-xl md:text-2xl font-bold text-white mb-4">{item.fact}</h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-base md:text-lg">
                          <div className="space-y-4">
                              <div>
                                  <span className="text-slate-500 text-sm font-bold uppercase block mb-1">时间线</span>
                                  <p className="text-slate-300">{item.timeline}</p>
                              </div>
                              <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-700/50">
                                  <span className="text-amber-500 text-sm font-bold uppercase block mb-1">影响链条</span>
                                  <p className="text-slate-200 leading-relaxed">{item.impactPath}</p>
                              </div>
                          </div>
                          <div className="space-y-4">
                              <div>
                                  <span className="text-slate-500 text-sm font-bold uppercase block mb-1">市场反应</span>
                                  <p className="text-slate-300">{item.marketReaction}</p>
                              </div>
                              <div>
                                  <span className="text-slate-500 text-sm font-bold uppercase block mb-1">不确定性/误读</span>
                                  <p className="text-slate-400 italic">"{item.uncertainty}"</p>
                              </div>
                          </div>
                      </div>
                  </div>
              ))}
           </div>
        </div>

        {/* 2. Deep Dive Topic */}
        {report.deepDive && (
            <div className="bg-gradient-to-br from-slate-800 to-indigo-950/30 rounded-2xl border border-indigo-500/30 overflow-hidden">
                <div className="p-6 md:p-10">
                    <div className="flex items-center gap-3 mb-6">
                        <BookOpen className="text-indigo-400" size={32} />
                        <h3 className="text-2xl md:text-3xl font-bold text-white">本周深挖专题：{report.deepDive.topic}</h3>
                    </div>

                    <div className="space-y-8 text-lg">
                        <div className="bg-indigo-900/20 p-6 rounded-xl border border-indigo-500/20">
                            <h4 className="text-indigo-300 font-bold mb-2 uppercase text-sm">背景与重要性</h4>
                            <p className="text-slate-200 leading-relaxed">{report.deepDive.background}</p>
                        </div>

                        <div>
                            <h4 className="text-slate-400 font-bold mb-3 uppercase text-sm">核心机制拆解</h4>
                            <p className="text-slate-300 leading-relaxed whitespace-pre-wrap">{report.deepDive.mechanism}</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            {report.deepDive.scenarios.map((s, i) => (
                                <div key={i} className="bg-slate-900/60 p-5 rounded-lg border border-slate-700">
                                    <div className="font-bold text-white mb-2 text-lg">{s.name}</div>
                                    <p className="text-sm text-slate-400 mb-2">{s.triggers}</p>
                                    <p className="text-base text-slate-300">{s.description}</p>
                                </div>
                            ))}
                        </div>

                         <div className="border-t border-slate-700/50 pt-6">
                            <h4 className="text-emerald-400 font-bold mb-3 uppercase text-sm flex items-center gap-2">
                                <Target size={18} /> 认知原则 (Takeaways)
                            </h4>
                            <ul className="space-y-2">
                                {report.deepDive.takeaways.map((t, i) => (
                                    <li key={i} className="flex items-start gap-2 text-slate-300">
                                        <span className="text-emerald-500 mt-1.5 text-xs">●</span>
                                        {t}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* 3. Learning & Data */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
             {/* Data Watchlist */}
             <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 md:p-8">
                <h3 className="flex items-center gap-2 text-xl font-bold text-cyan-400 mb-6">
                    <Activity size={24} /> 关键数据观察 (未来1-2周)
                </h3>
                <div className="space-y-4">
                    {report.learning.dataWatchlist?.map((d, i) => (
                        <div key={i} className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-slate-900/50 rounded-lg">
                            <span className="font-mono text-white text-lg font-semibold">{d.indicator}</span>
                            <div className="text-right sm:text-right">
                                <div className="text-sm text-slate-400">{d.importance}</div>
                                <div className="text-xs text-slate-600 uppercase tracking-wider">{d.source}</div>
                            </div>
                        </div>
                    ))}
                </div>
             </div>

             {/* Quiz & Concepts */}
             <div className="bg-slate-800 rounded-2xl border border-slate-700 p-6 md:p-8">
                 <h3 className="flex items-center gap-2 text-xl font-bold text-purple-400 mb-6">
                    <GraduationCap size={24} /> 认知自测
                </h3>
                <div className="space-y-6">
                    {report.learning.quiz.map((q, i) => (
                        <div key={i} className="border-b border-slate-700 pb-4 last:border-0 last:pb-0">
                            <p className="text-white font-medium mb-2 text-lg">Q: {q.question}</p>
                            <p className="text-slate-400 text-base">A: {q.answer}</p>
                        </div>
                    ))}
                </div>
             </div>
        </div>

        {/* Footer Sources */}
        {report.sources.length > 0 && (
            <div className="pt-6 border-t border-slate-800">
            <p className="text-slate-500 text-sm mb-3 uppercase tracking-widest">数据来源与参考</p>
            <div className="flex flex-wrap gap-3">
                {report.sources.map((source, idx) => (
                <a 
                    key={idx} 
                    href={source.url} 
                    target="_blank" 
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-sm text-slate-400 hover:text-amber-400 transition-colors"
                >
                    <span className="truncate max-w-[200px]">{source.title}</span>
                    <ExternalLink size={12} />
                </a>
                ))}
            </div>
            </div>
        )}
      </div>
    );
  }

  // --- Render logic for US / CN Reports (Original Layout) ---
  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Info */}
      <div className="border-b border-slate-700 pb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
                <span className={`text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wider ${isUS ? 'bg-blue-600' : 'bg-red-600'}`}>
                  {isUS ? 'US Market' : 'China A-Share'}
                </span>
                <span className="text-slate-400 text-sm">{report.generatedDate}</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">{report.title}</h2>
          </div>
          <div className="text-right hidden md:block">
            <p className="text-sm text-slate-500">基于 Google 实时搜索数据</p>
          </div>
        </div>
        
        {/* Executive Summary */}
        <div className="mt-8 bg-slate-800/50 border border-slate-700 rounded-xl p-6">
            <p className="text-slate-300 leading-relaxed text-base md:text-lg font-medium">
                {report.summary}
            </p>
        </div>
      </div>

      {/* 1. Market Snapshot Grid */}
      <div>
        <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
            <BarChart2 className="text-blue-400" size={24} />
            市场快照
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            {report.indices.map((idx, i) => <IndexCard key={i} {...idx} />)}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             {/* Volatility */}
             <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <h4 className="text-slate-400 text-sm font-semibold uppercase mb-3">
                  {isUS ? '波动率 (VIX) & 情绪' : '市场波动与情绪'}
                </h4>
                <div className="flex items-end gap-3 mb-3">
                    <span className="text-3xl font-bold text-amber-400">{report.volatility.vix}</span>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">{report.volatility.notes}</p>
             </div>
             {/* Macro / Rates */}
             <div className="bg-slate-800 rounded-xl p-5 border border-slate-700">
                <h4 className="text-slate-400 text-sm font-semibold uppercase mb-3">
                  {isUS ? '利率与美元' : '宏观与汇率'}
                </h4>
                <div className="flex flex-col gap-2 mb-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-300">{isUS ? '10Y美债' : '关键指标'}:</span>
                      <span className="text-base font-mono text-white">{report.macro.primary}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-slate-300">{isUS ? '美元(DXY)' : '汇率/外围'}:</span>
                      <span className="text-base font-mono text-white">{report.macro.secondary}</span>
                    </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed border-t border-slate-700 pt-3">{report.macro.policy}</p>
             </div>
             {/* Flows */}
             <div className="bg-slate-800 rounded-xl p-5 border border-slate-700 flex flex-col">
                <h4 className="text-slate-400 text-sm font-semibold uppercase mb-3 flex items-center gap-2">
                  <Activity size={16} /> 资金与情绪
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed italic">
                  "{report.flows.analysis}"
                </p>
             </div>
        </div>
      </div>

      {/* 2. Sectors & Themes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sector Rotation */}
        <div className="space-y-5">
            <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                <TrendingUp className="text-purple-400" size={24} />
                板块轮动
            </h3>
            <div className="bg-slate-800 rounded-xl border border-slate-700 overflow-hidden">
                <div className="p-5 bg-emerald-950/20 border-b border-slate-700">
                    <h4 className="text-emerald-400 text-sm font-bold uppercase mb-4">领涨板块</h4>
                    <div className="space-y-4">
                        {report.sectorRotation.top.map((s, i) => (
                            <div key={i} className="flex justify-between items-start gap-4">
                                <span className="font-semibold text-white text-base shrink-0">{s.name} <span className="text-emerald-400 ml-1">{s.change}</span></span>
                                <span className="text-sm text-slate-400 text-right">{s.reason}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="p-5 bg-rose-950/10">
                    <h4 className="text-rose-400 text-sm font-bold uppercase mb-4">领跌板块</h4>
                    <div className="space-y-4">
                        {report.sectorRotation.bottom.map((s, i) => (
                            <div key={i} className="flex justify-between items-start gap-4">
                                <span className="font-semibold text-white text-base shrink-0">{s.name} <span className="text-rose-400 ml-1">{s.change}</span></span>
                                <span className="text-sm text-slate-400 text-right">{s.reason}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Market Themes */}
        <div className="space-y-5">
            <h3 className="flex items-center gap-2 text-xl font-bold text-white">
                <Cpu className="text-indigo-400" size={24} />
                {isUS ? '纳斯达克深度透视' : '风格与核心资产'}
            </h3>
            <div className="grid gap-4">
                {report.marketThemes.map((theme, i) => (
                    <div key={i} className="bg-slate-800 p-5 rounded-xl border border-slate-700 hover:border-indigo-500/30 transition-colors">
                        <div className="flex items-center gap-3 mb-3">
                            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
                            <h4 className="text-indigo-300 font-semibold text-base">{theme.theme}</h4>
                        </div>
                        <p className="text-slate-300 text-base leading-relaxed">{theme.analysis}</p>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 3. Major News */}
      <div>
        <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
            <Newspaper className="text-amber-400" size={24} />
            重大新闻筛选
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {report.newsGrouped.map((category, i) => (
                <div key={i} className="bg-slate-800 rounded-xl border border-slate-700 p-6">
                    <h4 className="text-slate-400 text-sm font-bold uppercase mb-5 border-b border-slate-700 pb-3">{category.categoryName}</h4>
                    <div className="space-y-5">
                        {category.items.map((item, idx) => (
                            <div key={idx} className="group">
                                <div className="flex justify-between text-xs text-slate-500 mb-2">
                                    <span>{item.time}</span>
                                    <span>{item.source}</span>
                                </div>
                                <h5 className="text-white font-medium text-base mb-2 group-hover:text-blue-400 transition-colors">{item.content}</h5>
                                <div className="text-sm text-slate-400 bg-slate-900/50 p-3 rounded mt-1 border border-slate-700/50">
                                    <span className="text-amber-500 font-semibold mr-2">影响:</span>
                                    {item.impact}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
      </div>

      {/* 4. Outlook Scenarios */}
      <div>
         <h3 className="flex items-center gap-2 text-xl font-bold text-white mb-6">
            <Eye className="text-cyan-400" size={24} />
            情景展望 (下一交易日)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {report.outlook.scenarios.map((scenario, i) => (
                <div key={i} className={`p-6 rounded-xl border relative overflow-hidden ${
                    scenario.name.includes('乐观') || scenario.name.includes('Bull') ? 'bg-emerald-950/20 border-emerald-500/30' :
                    scenario.name.includes('悲观') || scenario.name.includes('Bear') ? 'bg-rose-950/20 border-rose-500/30' :
                    'bg-slate-800 border-slate-600'
                }`}>
                    <div className="flex justify-between items-center mb-4">
                        <h4 className="font-bold text-white text-lg">{scenario.name}</h4>
                        <span className="text-sm font-mono bg-slate-900 px-3 py-1 rounded text-slate-300">{scenario.probability}</span>
                    </div>
                    <p className="text-base text-slate-300 mb-4 min-h-[48px]">{scenario.description}</p>
                    <div className="text-sm text-slate-400 border-t border-slate-700/50 pt-3">
                        <span className="font-semibold text-slate-500">触发:</span> {scenario.triggers}
                    </div>
                </div>
            ))}
        </div>
        {/* Watchlist */}
        <div className="bg-slate-800 rounded-xl border border-slate-700 p-6">
            <h4 className="text-cyan-400 text-base font-bold uppercase mb-4 flex items-center gap-2">
                <Zap size={20} /> 今日关注清单
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {report.outlook.watchList.map((item, i) => (
                    <div key={i} className="flex items-start gap-4 p-4 bg-slate-900/50 rounded-lg">
                        <div className="mt-2 w-2 h-2 rounded-full bg-cyan-500 shrink-0"></div>
                        <div>
                            <p className="text-white font-medium text-base">{item.item}</p>
                            <p className="text-sm text-slate-400 mt-1">{item.reason}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* 5. Risks & Learning */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 bg-slate-800 rounded-xl p-6 border border-slate-700">
            <h3 className="flex items-center gap-2 text-lg font-bold text-rose-400 mb-5">
                <ShieldAlert size={22} />
                风险提示
            </h3>
            <ul className="space-y-3">
                {report.risks.map((risk, i) => (
                    <li key={i} className="text-base text-slate-300 flex items-start gap-3">
                        <span className="text-rose-500 mt-1.5">•</span>
                        {risk}
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="md:col-span-2 bg-gradient-to-br from-slate-800 to-blue-950/20 rounded-xl p-6 border border-slate-700">
             <h3 className="flex items-center gap-2 text-lg font-bold text-blue-400 mb-5">
                <GraduationCap size={22} />
                每日学习角
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                {report.learning.concepts.map((c, i) => (
                    <div key={i} className="bg-slate-900/60 p-4 rounded-lg border border-slate-700/50">
                        <h5 className="text-blue-300 font-semibold text-sm mb-2">{c.term}</h5>
                        <p className="text-sm text-slate-400">{c.definition}</p>
                    </div>
                ))}
            </div>
            <div className="bg-slate-900/40 p-5 rounded-lg">
                <h5 className="text-sm font-bold text-slate-500 uppercase mb-3">自测</h5>
                {report.learning.quiz.map((q, i) => (
                     <div key={i} className="mb-3 last:mb-0 text-base">
                        <p className="text-slate-300"><span className="text-blue-500 mr-2">Q:</span> {q.question}</p>
                        <p className="text-slate-500 text-sm ml-6 mt-1"><span className="text-emerald-500 mr-2">A:</span> {q.answer}</p>
                     </div>
                ))}
            </div>
        </div>
      </div>

      {/* Footer Sources */}
      {report.sources.length > 0 && (
        <div className="pt-6 border-t border-slate-800">
          <p className="text-slate-500 text-sm mb-3 uppercase tracking-widest">数据来源与参考</p>
          <div className="flex flex-wrap gap-3">
            {report.sources.map((source, idx) => (
              <a 
                key={idx} 
                href={source.url} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-3 py-1.5 bg-slate-800 hover:bg-slate-700 rounded text-sm text-slate-400 hover:text-blue-400 transition-colors"
              >
                <span className="truncate max-w-[200px]">{source.title}</span>
                <ExternalLink size={12} />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};