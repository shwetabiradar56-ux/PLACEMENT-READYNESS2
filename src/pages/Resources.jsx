import React from 'react';
import { Book, Video, FileText, ExternalLink } from 'lucide-react';

function Resources() {
  const resources = [
    {
      category: 'Study Materials',
      icon: Book,
      items: [
        { title: 'Data Structures Cheat Sheet', type: 'PDF' },
        { title: 'Algorithm Complexity Guide', type: 'PDF' },
        { title: 'System Design Primer', type: 'Doc' }
      ]
    },
    {
      category: 'Video Tutorials',
      icon: Video,
      items: [
        { title: 'Dynamic Programming Patterns', type: 'Video' },
        { title: 'Graph Algorithms Explained', type: 'Video' },
        { title: 'Behavioral Interview Tips', type: 'Video' }
      ]
    },
    {
      category: 'Articles',
      icon: FileText,
      items: [
        { title: 'How to Ace Technical Interviews', type: 'Article' },
        { title: 'Top 100 LeetCode Problems', type: 'Article' },
        { title: 'Resume Building Guide', type: 'Article' }
      ]
    }
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Resources</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {resources.map((section, index) => (
          <div key={index} className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center mr-3">
                <section.icon className="w-5 h-5 text-primary" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900">{section.category}</h2>
            </div>
            
            <div className="space-y-3">
              {section.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div>
                    <p className="font-medium text-gray-900 group-hover:text-primary transition-colors">
                      {item.title}
                    </p>
                    <p className="text-xs text-gray-500">{item.type}</p>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-primary transition-colors" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Resources;
