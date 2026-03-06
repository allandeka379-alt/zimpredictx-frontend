'use client';
import { PricePoint } from '@/types';
import { useState, useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  CartesianGrid, ReferenceLine,
} from 'recharts';

interface PriceChartProps {
  data: PricePoint[];
  height?: number;
}

const RANGES = [
  { label: '1H', hours: 1 },
  { label: '6H', hours: 6 },
  { label: '1D', hours: 24 },
  { label: '1W', hours: 168 },
  { label: 'ALL', hours: 0 },
];

export default function PriceChart({ data, height = 300 }: PriceChartProps) {
  const [activeRange, setActiveRange] = useState('ALL');
  const [showNo, setShowNo] = useState(false);
  const [hoveredPoint, setHoveredPoint] = useState<PricePoint | null>(null);

  const filteredData = useMemo(() => {
    const range = RANGES.find(r => r.label === activeRange);
    if (!range || range.hours === 0) return data;
    const cutoff = new Date(Date.now() - range.hours * 3600000);
    const filtered = data.filter(p => new Date(p.time) >= cutoff);
    return filtered.length > 2 ? filtered : data;
  }, [data, activeRange]);

  const latestPrice = filteredData[filteredData.length - 1];
  const firstPrice = filteredData[0];
  const priceChange = latestPrice && firstPrice ? (latestPrice.yes - firstPrice.yes) : 0;
  const displayPrice = hoveredPoint || latestPrice;

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const p = payload[0].payload;
    return (
      <div className="bg-[#161b22] border border-[#30363d] rounded-lg px-3 py-2 shadow-xl">
        <div className="text-[10px] text-gray-500 mb-1">
          {new Date(p.time).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="flex items-center gap-3">
          <div>
            <span className="text-[10px] text-gray-500">YES </span>
            <span className="text-sm font-bold text-[#00d26a]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{p.yes}¢</span>
          </div>
          <div>
            <span className="text-[10px] text-gray-500">NO </span>
            <span className="text-sm font-bold text-[#ff4757]" style={{ fontFamily: 'JetBrains Mono, monospace' }}>{p.no}¢</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-black text-white" style={{ fontFamily: 'JetBrains Mono, monospace' }}>
              {displayPrice?.yes || 0}¢
            </span>
            <span className={`text-xs font-bold px-1.5 py-0.5 rounded ${priceChange >= 0 ? 'text-[#00d26a] bg-[#00d26a]/10' : 'text-[#ff4757] bg-[#ff4757]/10'}`}>
              {priceChange >= 0 ? '+' : ''}{priceChange.toFixed(1)}¢
            </span>
          </div>
          <div className="text-xs text-gray-500 mt-0.5">YES probability</div>
        </div>

        {/* Toggle YES/NO */}
        <div className="flex items-center gap-1 bg-[#0d1117] rounded-lg p-0.5 border border-[#21262d]">
          <button
            onClick={() => setShowNo(false)}
            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${!showNo ? 'bg-[#00d26a]/20 text-[#00d26a]' : 'text-gray-500'}`}
          >YES</button>
          <button
            onClick={() => setShowNo(true)}
            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${showNo ? 'bg-[#ff4757]/20 text-[#ff4757]' : 'text-gray-500'}`}
          >NO</button>
        </div>
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={height}>
        <AreaChart
          data={filteredData}
          onMouseMove={(state: any) => {
            if (state?.activePayload?.[0]) {
              setHoveredPoint(state.activePayload[0].payload);
            }
          }}
          onMouseLeave={() => setHoveredPoint(null)}
        >
          <defs>
            <linearGradient id="yesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00d26a" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00d26a" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="noGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ff4757" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#ff4757" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#21262d" />
          <XAxis
            dataKey="time"
            tick={{ fontSize: 10, fill: '#484f58' }}
            tickFormatter={(t) => {
              const d = new Date(t);
              return activeRange === 'ALL' ? d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) :
                d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: '#484f58' }}
            tickFormatter={(v) => `${v}¢`}
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine y={50} stroke="#30363d" strokeDasharray="3 3" />
          <Area
            type="monotone"
            dataKey={showNo ? 'no' : 'yes'}
            stroke={showNo ? '#ff4757' : '#00d26a'}
            fill={showNo ? 'url(#noGradient)' : 'url(#yesGradient)'}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 5, fill: showNo ? '#ff4757' : '#00d26a', stroke: '#0d1117', strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      {/* Range selector */}
      <div className="flex items-center gap-1 mt-3 justify-center">
        {RANGES.map(r => (
          <button
            key={r.label}
            onClick={() => setActiveRange(r.label)}
            className={`px-3 py-1 rounded-md text-xs font-bold transition-all ${
              activeRange === r.label
                ? 'bg-[#00d26a]/20 text-[#00d26a]'
                : 'text-gray-500 hover:text-gray-300 hover:bg-[#21262d]'
            }`}
          >
            {r.label}
          </button>
        ))}
      </div>
    </div>
  );
}
