import React from 'react';
import { Award, RefreshCw } from 'lucide-react';

const StudyStats = () => {
  const studyStats = [
    { label: 'Study Streak', value: '12 days', icon: Award },
    { label: 'Cards Reviewed', value: '247', icon: RefreshCw }
  ];

  return (
    <div className="grid grid-cols-2 gap-4 mb-6">
      {studyStats.map((stat, index) => (
        <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-50 rounded-lg flex items-center justify-center">
              <stat.icon size={18} className="text-orange-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-lg font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudyStats;
