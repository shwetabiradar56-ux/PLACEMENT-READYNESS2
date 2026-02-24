import React from 'react';
import { ClipboardList, Clock, ArrowRight } from 'lucide-react';

function Assessments() {
  const assessments = [
    {
      id: 1,
      title: 'Data Structures Fundamentals',
      description: 'Test your knowledge of arrays, linked lists, stacks, and queues',
      duration: '30 min',
      questions: 20,
      difficulty: 'Beginner'
    },
    {
      id: 2,
      title: 'Algorithms Mastery',
      description: 'Comprehensive assessment on sorting, searching, and dynamic programming',
      duration: '45 min',
      questions: 25,
      difficulty: 'Intermediate'
    },
    {
      id: 3,
      title: 'System Design Basics',
      description: 'Evaluate your understanding of scalable system architecture',
      duration: '60 min',
      questions: 15,
      difficulty: 'Advanced'
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Assessments</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assessments.map((assessment) => (
          <div
            key={assessment.id}
            className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <ClipboardList className="w-6 h-6 text-primary" />
            </div>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {assessment.title}
            </h3>
            
            <p className="text-gray-600 text-sm mb-4">
              {assessment.description}
            </p>
            
            <div className="flex items-center text-sm text-gray-500 mb-4 space-x-4">
              <div className="flex items-center">
                <Clock className="w-4 h-4 mr-1" />
                {assessment.duration}
              </div>
              <div>{assessment.questions} questions</div>
            </div>
            
            <div className="flex items-center justify-between">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                assessment.difficulty === 'Beginner' ? 'text-green-600 bg-green-100' :
                assessment.difficulty === 'Intermediate' ? 'text-yellow-600 bg-yellow-100' :
                'text-red-600 bg-red-100'
              }`}>
                {assessment.difficulty}
              </span>
              
              <button className="flex items-center text-primary hover:text-primary-600 font-medium text-sm">
                Start
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Assessments;
