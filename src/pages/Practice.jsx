import React from 'react';
import { Code, CheckCircle, Circle } from 'lucide-react';

function Practice() {
  const problems = [
    { id: 1, title: 'Two Sum', difficulty: 'Easy', category: 'Arrays', completed: true },
    { id: 2, title: 'Reverse Linked List', difficulty: 'Easy', category: 'Linked List', completed: true },
    { id: 3, title: 'Binary Search', difficulty: 'Medium', category: 'Search', completed: false },
    { id: 4, title: 'Merge Intervals', difficulty: 'Medium', category: 'Arrays', completed: false },
    { id: 5, title: 'LRU Cache', difficulty: 'Hard', category: 'Design', completed: false },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Easy': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Hard': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Practice Problems</h1>
      
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 bg-gray-50 border-b border-gray-200 font-medium text-gray-700">
          <div className="col-span-1">Status</div>
          <div className="col-span-5">Title</div>
          <div className="col-span-3">Category</div>
          <div className="col-span-3">Difficulty</div>
        </div>
        
        {problems.map((problem) => (
          <div
            key={problem.id}
            className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <div className="col-span-1 flex items-center">
              {problem.completed ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300" />
              )}
            </div>
            <div className="col-span-5 flex items-center">
              <Code className="w-4 h-4 text-gray-400 mr-2" />
              <span className="font-medium text-gray-900">{problem.title}</span>
            </div>
            <div className="col-span-3 flex items-center text-gray-600">
              {problem.category}
            </div>
            <div className="col-span-3 flex items-center">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(problem.difficulty)}`}>
                {problem.difficulty}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Practice;
