import React from 'react';
import { COACHES, MOCK_REVIEWS } from '../constants';
import { CoachPersona } from '../types';
import { Button } from './Button';

interface CoachSelectionProps {
  onSelect: (coach: CoachPersona) => void;
}

export const CoachSelection: React.FC<CoachSelectionProps> = ({ onSelect }) => {
  // Helper to render stars
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <svg 
        key={i}
        xmlns="http://www.w3.org/2000/svg" 
        width="12" 
        height="12" 
        viewBox="0 0 24 24" 
        fill={i < rating ? "#FDB927" : "none"} 
        stroke={i < rating ? "#FDB927" : "#d6d3d1"} 
        strokeWidth="2"
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ));
  };

  return (
    <div className="p-6 space-y-8 pb-20">
      <div className="space-y-1 pt-2">
        <h2 className="text-2xl font-bold text-augusta-green">
            코치를 선택하세요
        </h2>
        <p className="text-sm text-stone-500">
            목표에 맞는 전담 멘토를 선택하세요.<br/>
            <span className="text-xs text-stone-400">Choose Your Legend</span>
        </p>
      </div>

      <div className="space-y-5">
        {COACHES.map((coach) => (
          <div 
            key={coach.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-stone-200 hover:shadow-md hover:border-augusta-green transition-all duration-300"
          >
            <div className="flex">
              <div className="w-[110px] min-w-[110px] relative bg-stone-100">
                <img 
                  src={`https://picsum.photos/id/${coach.avatarId}/200/300`} 
                  alt={coach.name}
                  className="w-full h-full object-cover mix-blend-multiply"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
              <div className="flex-1 p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-stone-900 leading-tight">
                        {coach.nameKo}
                    </h3>
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-stone-100 text-stone-500 rounded-full">
                        {coach.name}
                    </span>
                  </div>
                  
                  <p className="text-xs font-bold text-augusta-green/80 uppercase tracking-wide mb-2">
                    {coach.titleKo}
                  </p>
                  <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed break-keep mb-3">
                    {coach.descriptionKo}
                  </p>
                </div>
                
                <div className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-augusta-green/10 text-augusta-green">
                        <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                    </span>
                    <span className="text-[10px] font-semibold text-stone-600">
                        {coach.specialtyKo}
                    </span>
                </div>
              </div>
            </div>
            <button 
                className="w-full py-3 bg-stone-50 border-t border-stone-100 text-xs font-bold text-augusta-green hover:bg-augusta-green hover:text-white transition-colors flex items-center justify-center gap-1"
                onClick={() => onSelect(coach)}
            >
                선택하기 <span className="opacity-60 font-normal font-sans">(Select)</span>
            </button>
          </div>
        ))}
      </div>

      {/* Hall of Fame Reviews Section */}
      <div className="pt-4 border-t border-stone-100">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-stone-800">명예의 전당</h3>
          <span className="text-[10px] font-medium text-stone-400 uppercase tracking-wide">Hall of Fame</span>
        </div>
        
        <div className="space-y-3">
          {MOCK_REVIEWS.map((review) => {
            const coach = COACHES.find(c => c.id === review.coachId);
            return (
              <div key={review.id} className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-stone-900">{review.userName}</span>
                    <span className="text-[10px] text-stone-400 px-1.5 py-0.5 bg-stone-50 rounded-md">
                      with {coach?.nameKo}
                    </span>
                  </div>
                  <span className="text-[10px] text-stone-400">{review.date}</span>
                </div>
                <div className="flex gap-0.5 mb-2">
                  {renderStars(review.rating)}
                </div>
                <p className="text-xs text-stone-600 leading-relaxed break-keep">
                  "{review.comment}"
                </p>
              </div>
            );
          })}
        </div>
        <div className="mt-4 text-center">
            <p className="text-[10px] text-stone-400">
                실제 사용자들의 소중한 후기입니다.
            </p>
        </div>
      </div>
    </div>
  );
};