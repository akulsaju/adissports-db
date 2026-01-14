
import React from 'react';
import { useData } from '../store/DataContext';
import { HOUSE_CONFIG } from '../constants';

const HouseLeaderboard: React.FC = () => {
  const { getHouseLeaderboard } = useData();
  const data = getHouseLeaderboard();
  const maxPoints = Math.max(...data.map(d => d.points), 1);

  return (
    <div className="space-y-4">
      {data.map((house) => {
        const config = HOUSE_CONFIG[house.name];
        const percentage = (house.points / maxPoints) * 100;

        return (
          <div key={house.name} className="relative group">
            <div className="flex justify-between items-center mb-1">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-slate-400 w-5">#{house.rank}</span>
                <span className="font-bold text-slate-800">{house.name} House</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{house.points} pts</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-4 overflow-hidden shadow-inner border border-slate-200/50">
              <div
                className={`h-full ${config.bg} transition-all duration-1000 ease-out flex items-center justify-end px-2`}
                style={{ width: `${house.points > 0 ? Math.max(percentage, 2) : 0}%` }}
              >
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HouseLeaderboard;
