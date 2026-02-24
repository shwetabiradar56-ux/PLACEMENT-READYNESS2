import React from 'react';
import { TrendingUp, Target, Award, Clock } from 'lucide-react';

function Dashboard() {
  const stats = [
    { icon: Target, label: 'Problems Solved', value: '124', color: 'bg-blue-100 text-blue-600' },
    { icon: Clock, label: 'Hours Practiced', value: '48', color: 'bg-green-100 text-green-600' },
    { icon: Award, label: 'Mock Interviews', value: '12', color: 'bg-purple-100 text-purple-600' },
    { icon: TrendingUp, label: 'Current Streak', value: '7 days', color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl p-6 border border-gray-200">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${stat.color}`}>
              <stat.icon className="w-6 h-6" />
            </div>
            <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          <div className="flex items-center py-3 border-b border-gray-100">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
            <div className="flex-1">
              <p className="text-gray-900 font-medium">Completed Two Sum problem</p>
              <p className="text-sm text-gray-500">Array • Easy</p>
            </div>
            <span className="text-sm text-gray-400">2 hours ago</span>
          </div>
          <div className="flex items-center py-3 border-b border-gray-100">
            <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
            <div className="flex-1">
              <p className="text-gray-900 font-medium">Mock Interview Session</p>
              <p className="text-sm text-gray-500">Technical • 45 min</p>
            </div>
            <span className="text-sm text-gray-400">Yesterday</span>
          </div>
          <div className="flex items-center py-3">
            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
            <div className="flex-1">
              <p className="text-gray-900 font-medium">Assessment Completed</p>
              <p className="text-sm text-gray-500">Data Structures • 85%</p>
            </div>
            <span className="text-sm text-gray-400">2 days ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
