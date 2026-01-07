import React, { useState, useMemo, useCallback, useEffect, useRef } from 'react';
import { INITIAL_ROWS, TWO_NYANG_KG } from './constants';
import { WeightRow } from './types';
import { Calculator, Scale, FileText, AlertCircle, Package, Box, Info } from 'lucide-react';

const App: React.FC = () => {
  const [totalInitialWeight, setTotalInitialWeight] = useState<number>(5.275);
  const [rows, setRows] = useState<WeightRow[]>(INITIAL_ROWS);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (!totalInitialWeight || totalInitialWeight <= 0) {
      setRows(prev => prev.map(row => ({ ...row, weight: 0 })));
    }
  }, [totalInitialWeight]);

  const results = useMemo(() => {
    const totalCalculatedWeight = rows.reduce((sum, row) => sum + (row.weight || 0), 0);
    const loss = totalInitialWeight - totalCalculatedWeight;
    const lossRatio = totalInitialWeight > 0 ? (loss / totalInitialWeight) * 100 : 0;
    const eaCount = TWO_NYANG_KG > 0 ? Math.floor(totalCalculatedWeight / TWO_NYANG_KG) : 0;

    return { totalCalculatedWeight, loss, lossRatio, eaCount };
  }, [rows, totalInitialWeight]);

  const handleWeightChange = useCallback((id: string, value: string) => {
    const numValue = value === '' ? null : parseFloat(value);
    setRows(prev => prev.map(row => row.id === id ? { ...row, weight: numValue } : row));
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const nextInput = inputRefs.current[index + 1];
      if (nextInput) {
        nextInput.focus();
        nextInput.select();
      }
    }
  };

  const handleInitialWeightKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const firstRowInput = inputRefs.current[0];
      if (firstRowInput) {
        firstRowInput.focus();
        firstRowInput.select();
      }
    }
  };

  const hasInitialWeight = totalInitialWeight > 0;

  return (
    <div className="max-w-4xl mx-auto px-2 py-6 sm:px-4 sm:py-10 space-y-6 sm:space-y-8 bg-slate-50 min-h-screen break-words select-none">
      {/* Mobile-Friendly Header */}
      <header className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-6 sm:p-8 rounded-[2rem] text-white shadow-2xl mb-2">
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-start">
          <div className="p-3 sm:p-4 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30">
            <Calculator size={32} className="text-white sm:w-9 sm:h-9" />
          </div>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight whitespace-normal leading-tight text-center sm:text-left">
            포장용 계산기
          </h1>
        </div>
      </header>

      {/* Step 1: Big Mobile Input */}
      <section className="bg-white p-6 sm:p-8 rounded-[2rem] border-2 border-emerald-100 shadow-xl relative overflow-hidden group">
        <div className="absolute -right-8 -top-8 text-emerald-50 pointer-events-none opacity-50">
          <Package size={140} />
        </div>
        <div className="relative z-10 space-y-4">
          <label className="block text-base sm:text-lg font-black text-emerald-800 flex items-center gap-2 uppercase tracking-wide whitespace-normal">
            <Box size={20} className="text-emerald-500 flex-shrink-0" />
            1단계: 기준 무게 입력
          </label>
          <div className="relative">
            <input
              type="number"
              inputMode="decimal"
              step="0.001"
              autoFocus
              value={totalInitialWeight || ''}
              onChange={(e) => setTotalInitialWeight(parseFloat(e.target.value) || 0)}
              onKeyDown={handleInitialWeightKeyDown}
              className={`w-full pl-6 pr-14 py-6 text-3xl sm:text-5xl font-black text-gray-900 border-4 rounded-[1.5rem] focus:ring-8 focus:ring-emerald-50 focus:border-emerald-500 outline-none transition-all text-right shadow-inner ${!hasInitialWeight ? 'border-amber-200 bg-amber-50' : 'border-emerald-200 bg-white'}`}
              placeholder="0.000"
            />
            <span className="absolute right-6 top-1/2 -translate-y-1/2 text-emerald-600 font-black text-xl sm:text-2xl">kg</span>
          </div>
          <p className="text-xs sm:text-sm text-emerald-700/70 font-bold leading-snug whitespace-normal break-words">
            * 원물 무게를 입력하고 <span className="text-emerald-600 underline underline-offset-2">엔터</span>를 누르세요.
          </p>
        </div>
      </section>

      {/* Main Form Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Input Table */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-[2rem] border border-indigo-50 shadow-xl overflow-hidden">
            <div className="p-5 sm:p-6 bg-indigo-600 text-white flex items-center justify-between">
              <h2 className="text-lg sm:text-xl font-black flex items-center gap-2 whitespace-normal leading-tight">
                <Scale size={22} className="flex-shrink-0" />
                2단계: 생산량 입력
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse table-auto">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-3 py-4 text-[10px] sm:text-xs font-black text-slate-500 border-b border-slate-100 text-center uppercase tracking-tighter w-16 sm:w-20">종류</th>
                    <th className="px-3 py-4 text-[10px] sm:text-xs font-black text-slate-500 border-b border-slate-100 text-center uppercase tracking-tighter">세부항목</th>
                    <th className="px-3 py-4 text-[10px] sm:text-xs font-black text-slate-500 border-b border-slate-100 text-center uppercase tracking-tighter">생산량(kg)</th>
                    <th className="px-2 py-4 text-[10px] sm:text-xs font-black text-slate-500 border-b border-slate-100 text-center uppercase tracking-tighter w-20 sm:w-28">2냥 기준(g)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row, index) => {
                    const isFirstInCategory = index === 0 || rows[index-1].category !== row.category;
                    const categoryCount = rows.filter(r => r.category === row.category).length;
                    
                    const calculatedUnitWeightGrams = results.eaCount > 0 && row.weight 
                      ? ((row.weight * 1000) / results.eaCount) 
                      : 0;

                    return (
                      <tr key={row.id} className="active:bg-slate-50 transition-colors">
                        {isFirstInCategory ? (
                          <td 
                            rowSpan={categoryCount} 
                            className="px-2 py-4 font-black text-indigo-700 border-r border-slate-50 bg-slate-50/50 align-middle text-center text-sm sm:text-lg whitespace-normal break-words"
                          >
                            {row.category}
                          </td>
                        ) : null}
                        <td className="px-2 py-4 text-xs sm:text-sm font-bold text-slate-600 text-center whitespace-normal break-words">{row.subCategory}</td>
                        <td className="px-2 py-4">
                          <input
                            ref={el => inputRefs.current[index] = el}
                            type="number"
                            inputMode="decimal"
                            step="0.001"
                            value={row.weight === null ? '' : row.weight}
                            onChange={(e) => handleWeightChange(row.id, e.target.value)}
                            onKeyDown={(e) => handleKeyDown(e, index)}
                            disabled={!hasInitialWeight}
                            className={`w-full px-2 py-3 sm:py-4 font-black border-2 rounded-xl focus:ring-4 focus:ring-indigo-100 focus:border-indigo-500 outline-none transition-all text-right ${!hasInitialWeight ? 'bg-slate-50 border-slate-50 text-slate-300' : 'border-slate-100 bg-white text-indigo-900'}`}
                            placeholder="0.0"
                          />
                        </td>
                        <td className="px-1 py-4 text-center">
                          <span className={`inline-block px-2 py-2 rounded-lg text-[10px] sm:text-xs font-black shadow-sm whitespace-normal text-center leading-tight ${calculatedUnitWeightGrams > 0 ? 'bg-rose-50 text-rose-600' : 'bg-slate-50 text-slate-300'}`}>
                            {calculatedUnitWeightGrams > 0 ? `${Math.round(calculatedUnitWeightGrams)}g` : '-'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Side: Results */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-[2rem] border border-rose-100 shadow-2xl overflow-hidden sticky top-4">
            <div className="bg-rose-600 text-white p-5 sm:p-6 text-center">
              <h3 className="text-lg sm:text-xl font-black uppercase tracking-widest flex items-center justify-center gap-2 whitespace-normal leading-tight">
                <FileText size={22} className="flex-shrink-0" />
                계산 결과
              </h3>
            </div>
            
            <div className="p-6 sm:p-8 space-y-4">
              {!hasInitialWeight ? (
                <div className="flex flex-col items-center justify-center py-10 text-center space-y-4">
                  <div className="p-4 bg-amber-50 text-amber-500 rounded-full animate-pulse">
                    <AlertCircle size={40} />
                  </div>
                  <p className="text-base font-black text-slate-800 whitespace-normal">기준 무게를 입력해주세요.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <ResultItem 
                      label="기준 무게" 
                      value={totalInitialWeight.toLocaleString(undefined, { minimumFractionDigits: 3 })} 
                      unit="kg" 
                      bgColor="bg-emerald-50"
                    />
                    <ResultItem 
                      label="생산 합계" 
                      value={results.totalCalculatedWeight.toLocaleString(undefined, { minimumFractionDigits: 3 })} 
                      unit="kg" 
                      bgColor="bg-slate-50"
                    />
                    <ResultItem 
                      label="감량 무게" 
                      value={`-${results.loss.toLocaleString(undefined, { minimumFractionDigits: 3 })}`} 
                      unit="kg" 
                      bgColor="bg-rose-50"
                      isLoss={true}
                    />
                    <ResultItem 
                      label="감량 비율" 
                      value={`-${results.lossRatio.toFixed(1)}`} 
                      unit="%" 
                      bgColor="bg-indigo-50"
                      isLoss={true}
                    />
                  </div>
                  
                  {/* Standardized Final Count Display */}
                  <div className="pt-2">
                    <div className="flex flex-col items-center justify-center gap-1 p-6 sm:p-8 bg-indigo-100 border-2 border-indigo-200 rounded-[2rem] shadow-sm transform active:scale-95 transition-transform min-h-[100px]">
                      <div className="text-lg sm:text-xl font-black uppercase tracking-tight text-black whitespace-normal text-center leading-tight mb-1">
                        2냥 수량 (75G 기준)
                      </div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-6xl sm:text-7xl font-black tracking-tighter leading-none text-black">
                          {results.eaCount}
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-black uppercase">
                          EA
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="bg-slate-50 p-6 border-t border-slate-100">
              <h4 className="text-[10px] sm:text-xs font-black text-slate-400 mb-4 flex items-center justify-center gap-1 uppercase tracking-wider">
                <Info size={14} /> 기술 사양 정보
              </h4>
              <div className="space-y-3 text-[10px] sm:text-xs font-bold text-slate-600">
                <div className="grid grid-cols-2 gap-x-6">
                  <div className="flex justify-between items-center"><span className="opacity-50">1냥:</span> <span>37.5g</span></div>
                  <div className="flex justify-between items-center"><span className="opacity-50">2냥:</span> <span>75g</span></div>
                </div>
                <div className="text-center mt-2 pt-2 border-t border-slate-200/50">
                  ※ 2냥 기준(G)값 반올림 하여 정수 표기.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ResultItemProps {
  label: string;
  value: string | number;
  unit: string;
  bgColor: string;
  isLoss?: boolean;
}

const ResultItem: React.FC<ResultItemProps> = ({ label, value, unit, bgColor, isLoss }) => (
  <div className={`flex flex-col items-center justify-center py-6 px-2 rounded-2xl ${bgColor} border border-black/5 shadow-sm active:opacity-80 transition-all min-h-[100px]`}>
    <span className="text-lg sm:text-xl font-black text-black uppercase tracking-tight mb-1.5 whitespace-normal text-center leading-tight">
      {label}
    </span>
    <div className="flex items-baseline gap-0.5">
      <span className={`text-xl sm:text-2xl font-black leading-none ${isLoss ? 'text-red-600' : 'text-black'}`}>
        {value}
      </span>
      <span className="text-[10px] sm:text-xs font-black text-black">{unit}</span>
    </div>
  </div>
);

export default App;