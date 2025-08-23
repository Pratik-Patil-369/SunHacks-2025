import React from 'react';
import { Search, RotateCcw, FileText } from 'lucide-react';

const DocumentViewer = ({ currentPage, totalPages }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Document Controls */}
      <div className="flex items-center justify-between p-4 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-gray-700">
            Page {currentPage} of {totalPages}
          </span>
          <div className="flex items-center gap-2">
            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
              <Search size={16} className="text-gray-500" />
            </button>
            <select className="text-sm border-0 bg-transparent font-medium text-gray-700">
              <option>100%</option>
              <option>125%</option>
              <option>150%</option>
            </select>
            <button className="p-1.5 hover:bg-gray-200 rounded-lg transition-colors">
              <RotateCcw size={16} className="text-gray-500" />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Generated content available</span>
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        </div>
      </div>

      {/* Document Content */}
      <div className="aspect-[8.5/11] bg-gray-50 flex items-center justify-center">
        <div className="w-full max-w-2xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
          <div className="aspect-[8.5/11] bg-gradient-to-br from-orange-50 via-white to-gray-50 flex items-center justify-center">
            <div className="text-center p-8">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText size={32} className="text-orange-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Physics Chapter 12</h3>
              <p className="text-gray-600 mb-4">Thermodynamics and Heat Transfer</p>
              <div className="text-sm text-gray-500">
                <p>• 45 pages of content</p>
                <p>• 24 flashcards generated</p>
                <p>• 18 quiz questions available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DocumentViewer;
