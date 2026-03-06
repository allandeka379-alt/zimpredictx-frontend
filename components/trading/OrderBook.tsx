'use client';
import { OrderBook as OBType } from '@/types';

export default function OrderBook({ data }: { data: OBType }) {
  const maxTotal = Math.max(
    ...data.bids.map(b => b.total),
    ...data.asks.map(a => a.total)
  );

  return (
    <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4">
      <h3 className="text-sm font-bold text-white mb-3" style={{ fontFamily: 'Sora, sans-serif' }}>Order Book</h3>
      <div className="grid grid-cols-2 gap-4">
        {/* Bids */}
        <div>
          <div className="flex justify-between text-[10px] text-gray-500 mb-1 px-1">
            <span>Price</span><span>Size</span>
          </div>
          {data.bids.slice(0, 6).map((bid, i) => (
            <div key={i} className="relative flex justify-between text-xs py-0.5 px-1">
              <div className="absolute inset-0 bg-[#00d26a]/5 rounded" style={{ width: `${(bid.total / maxTotal) * 100}%` }} />
              <span className="relative text-[#00d26a] font-mono">{bid.price.toFixed(1)}¢</span>
              <span className="relative text-gray-400 font-mono">{bid.size.toFixed(0)}</span>
            </div>
          ))}
        </div>
        {/* Asks */}
        <div>
          <div className="flex justify-between text-[10px] text-gray-500 mb-1 px-1">
            <span>Price</span><span>Size</span>
          </div>
          {data.asks.slice(0, 6).map((ask, i) => (
            <div key={i} className="relative flex justify-between text-xs py-0.5 px-1">
              <div className="absolute inset-0 right-0 bg-[#ff4757]/5 rounded" style={{ width: `${(ask.total / maxTotal) * 100}%`, marginLeft: 'auto' }} />
              <span className="relative text-[#ff4757] font-mono">{ask.price.toFixed(1)}¢</span>
              <span className="relative text-gray-400 font-mono">{ask.size.toFixed(0)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
