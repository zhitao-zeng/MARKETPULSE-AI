import React, { useState } from 'react';
import { generateDailyReport } from './services/geminiService';
import { MarketReport, ReportStatus } from './types';
import { ReportView } from './components/ReportView';
import { RefreshCw, AlertCircle, WifiOff } from 'lucide-react';

interface MarketState {
  status: ReportStatus;
  report: MarketReport | null;
  error: string;
}

export default function App() {
  const [currentMarket, setCurrentMarket] = useState<'US' | 'CN' | 'FINANCE'>('US');
  
  // Initialize separate states for each market to persist data when switching tabs
  const [marketStates, setMarketStates] = useState<Record<'US' | 'CN' | 'FINANCE', MarketState>>({
    US: { status: ReportStatus.IDLE, report: null, error: '' },
    CN: { status: ReportStatus.IDLE, report: null, error: '' },
    FINANCE: { status: ReportStatus.IDLE, report: null, error: '' },
  });

  const currentState = marketStates[currentMarket];

  const handleGenerate = async () => {
    // Set LOADING state only for the current market
    setMarketStates(prev => ({
      ...prev,
      [currentMarket]: { ...prev[currentMarket], status: ReportStatus.LOADING, error: '' }
    }));

    try {
      const data = await generateDailyReport(currentMarket);
      
      // Save SUCCESS state and data for the current market
      setMarketStates(prev => ({
        ...prev,
        [currentMarket]: { 
          status: ReportStatus.SUCCESS, 
          report: data, 
          error: '' 
        }
      }));
    } catch (e: any) {
      console.error("Full error object:", e);
      
      let message = e.message || "无法生成报告，请重试。";
      
      // Handle specific network/RPC errors
      if (message.includes("Rpc failed") || message.includes("xhr error") || message.includes("fetch failed")) {
        message = "网络连接失败。请检查您的网络设置，或关闭广告拦截插件后重试。";
      } else if (message.includes("SAFETY")) {
        message = "生成的内容触发了安全拦截，请重试。";
      } else if (message.includes("429")) {
        message = "请求过于频繁，请稍作休息后再试。";
      }

      // Save ERROR state for the current market
      setMarketStates(prev => ({
        ...prev,
        [currentMarket]: { 
          ...prev[currentMarket], 
          status: ReportStatus.ERROR, 
          error: message 
        }
      }));
    }
  };

  const getThemeColor = () => {
      if (currentMarket === 'US') return 'blue';
      if (currentMarket === 'CN') return 'red';
      return 'amber';
  };

  const themeColor = getThemeColor();
  const bgClass = `bg-${themeColor}-600`;
  const hoverClass = `hover:bg-${themeColor}-500`;
  const shadowClass = `shadow-${themeColor}-500/20`;

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 pb-20 font-sans">
      {/* Navbar */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shadow-lg transition-colors ${currentMarket === 'US' ? 'bg-blue-600 shadow-blue-500/20' : currentMarket === 'CN' ? 'bg-red-600 shadow-red-500/20' : 'bg-amber-600 shadow-amber-500/20'}`}>
              <span className="font-bold text-white text-xl">M</span>
            </div>
            <span className="font-bold text-2xl tracking-tight">MarketPulse</span>
          </div>
          
          {/* Market Toggle */}
          <div className="flex bg-slate-800 p-1.5 rounded-lg border border-slate-700 overflow-x-auto">
            <button 
              onClick={() => setCurrentMarket('US')}
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all whitespace-nowrap ${currentMarket === 'US' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              美股 US
            </button>
            <button 
              onClick={() => setCurrentMarket('CN')}
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all whitespace-nowrap ${currentMarket === 'CN' ? 'bg-red-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              A股 CN
            </button>
             <button 
              onClick={() => setCurrentMarket('FINANCE')}
              className={`px-4 py-2 text-sm font-bold rounded-md transition-all whitespace-nowrap ${currentMarket === 'FINANCE' ? 'bg-amber-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
            >
              财经 Finance
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Hero / Empty State */}
        {currentState.status === ReportStatus.IDLE && (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-10 animate-in fade-in zoom-in duration-500">
            <div className="space-y-6 max-w-2xl">
              <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r leading-tight from-slate-200 to-slate-400">
                  {currentMarket === 'US' && <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">美股深度情报</span>}
                  {currentMarket === 'CN' && <span className="bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-rose-400">A股深度复盘</span>}
                  {currentMarket === 'FINANCE' && <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-400 to-yellow-200">财经深度研报</span>}
              </h1>
              <p className="text-slate-400 text-xl leading-relaxed">
                {currentMarket === 'US' && '获取基于实时 Google 搜索数据的全方位美股市场 AI 摘要，聚焦纳指与科技主线。'}
                {currentMarket === 'CN' && '深度复盘 A 股上一交易日走势，涵盖资金流向、板块轮动与关键政策解读。'}
                {currentMarket === 'FINANCE' && '生成长文深度财经报告，聚焦宏观政策、因果链条分析与结构性专题研究。'}
              </p>
            </div>
            <button 
              onClick={handleGenerate}
              className={`group relative px-10 py-5 ${bgClass} ${hoverClass} text-white rounded-full font-bold text-xl shadow-xl ${shadowClass} transition-all hover:scale-105 active:scale-95`}
            >
              生成{currentMarket === 'US' ? '美股' : currentMarket === 'CN' ? 'A股' : '财经'}日报
              <div className="absolute inset-0 rounded-full border border-white/20 group-hover:border-white/40 transition-colors"></div>
            </button>
          </div>
        )}

        {/* Loading State */}
        {currentState.status === ReportStatus.LOADING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-8">
            <div className="relative w-24 h-24">
              <div className="absolute inset-0 border-[6px] border-slate-800 rounded-full"></div>
              <div className={`absolute inset-0 border-[6px] border-${themeColor}-500 rounded-full border-t-transparent animate-spin`}></div>
            </div>
            <div className="text-center space-y-3">
              <h3 className="text-2xl font-bold text-white">正在进行深度分析...</h3>
              <p className="text-slate-400 text-lg animate-pulse">
                {currentMarket === 'US' ? '正在解读纳斯达克走势与 Fed 动向' : currentMarket === 'CN' ? '正在分析北向资金与国内政策面' : '正在深挖宏观政策与因果链条'}
              </p>
            </div>
          </div>
        )}

        {/* Error State */}
        {currentState.status === ReportStatus.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[40vh] space-y-6">
            <div className="p-6 bg-red-500/10 rounded-full text-red-500">
              {currentState.error.includes("网络") ? <WifiOff size={56} /> : <AlertCircle size={56} />}
            </div>
            <div className="text-center max-w-lg space-y-2">
              <h3 className="text-2xl font-semibold text-white">
                {currentState.error.includes("网络") ? "连接中断" : "分析失败"}
              </h3>
              <p className="text-slate-400 text-lg">{currentState.error}</p>
            </div>
            <button 
              onClick={handleGenerate}
              className="flex items-center gap-3 px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-colors border border-slate-700 text-lg font-medium"
            >
              <RefreshCw size={20} /> 重试
            </button>
          </div>
        )}

        {/* Success / Report View */}
        {currentState.status === ReportStatus.SUCCESS && currentState.report && (
          <div className="space-y-8">
            <ReportView report={currentState.report} />
            
            <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-40">
              <button 
                onClick={handleGenerate}
                className={`flex items-center gap-3 px-8 py-4 ${bgClass} ${hoverClass} text-white rounded-full font-bold transition-all shadow-xl ${shadowClass} backdrop-blur-md text-lg`}
              >
                <RefreshCw size={22} />
                更新今日数据
              </button>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}