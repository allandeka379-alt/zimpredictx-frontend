'use client';
import { Comment } from '@/types';
import { useStore } from '@/store/useStore';
import { MessageCircle, ThumbsUp, Lock } from 'lucide-react';

export default function CommentsSection({ comments }: { comments: Comment[] }) {
  const { isAuthenticated, setShowLoginModal } = useStore();

  return (
    <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-4">
      <div className="flex items-center gap-2 mb-4">
        <MessageCircle size={16} className="text-gray-400" />
        <h3 className="text-sm font-bold text-white" style={{ fontFamily: 'Sora, sans-serif' }}>Comments ({comments.length})</h3>
      </div>
      {!isAuthenticated && (
        <button onClick={() => setShowLoginModal(true)} className="w-full py-2 mb-3 border border-dashed border-[#30363d] rounded-lg text-xs text-gray-500 hover:text-gray-300 hover:border-[#fbbf24]/30 transition-all flex items-center justify-center gap-1">
          <Lock size={12} /> Login to comment
        </button>
      )}
      <div className="space-y-3">
        {comments.map(c => (
          <div key={c.id} className="flex gap-3">
            <img src={c.avatar} alt="" className="w-7 h-7 rounded-full object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-xs font-medium text-white">{c.author}</span>
                <span className="text-[10px] text-gray-600">{c.timestamp}</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">{c.content}</p>
              <button className="flex items-center gap-1 mt-1 text-[10px] text-gray-600 hover:text-gray-400 transition-colors">
                <ThumbsUp size={10} /> {c.likes}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
