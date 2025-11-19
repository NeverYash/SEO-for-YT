import React from 'react';
import { GeneratedResult } from '../types';
import { CopyButton } from './CopyButton';

interface ResultsDisplayProps {
  result: GeneratedResult;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const tagsString = result.tags.join(', ');
  const tagsCount = tagsString.length;
  const isOverLimit = tagsCount > 500;

  return (
    <div className="w-full space-y-6 animate-fade-in">
      
      {/* Titles Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-red-50 to-white border-b border-red-100 px-6 py-4">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
            <span className="bg-red-100 text-red-600 p-1 rounded">1</span>
            Viral Title Options
          </h3>
        </div>
        <div className="divide-y divide-gray-100">
          {result.titles.map((title, index) => (
            <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group">
              <span className="text-gray-700 font-medium">{title}</span>
              <CopyButton text={title} />
            </div>
          ))}
        </div>
      </div>

      {/* Description Section */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-white border-b border-blue-100 px-6 py-4 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
             <span className="bg-blue-100 text-blue-600 p-1 rounded">2</span>
             Video Description
          </h3>
          <CopyButton text={result.description} className="bg-white border border-gray-200 shadow-sm" />
        </div>
        <div className="p-6 bg-gray-50">
          <pre className="whitespace-pre-wrap text-sm text-gray-700 font-sans leading-relaxed">
            {result.description}
          </pre>
        </div>
      </div>

      {/* Tags & Hook Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tags */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
            <div className="flex items-baseline gap-2">
              <h3 className="font-semibold text-gray-900">Tags</h3>
              <span className={`text-xs font-medium ${isOverLimit ? 'text-red-600' : 'text-gray-500'}`} title="YouTube limit is 500 characters">
                {tagsCount}/500 chars
              </span>
            </div>
             <CopyButton text={tagsString} />
          </div>
          <div className="p-4 flex flex-wrap gap-2">
            {result.tags.map((tag, idx) => (
              <span key={idx} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full border border-gray-200">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hook */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col">
          <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
             <h3 className="font-semibold text-gray-900">Pinned Comment / Hook</h3>
             <CopyButton text={result.hook} />
          </div>
          <div className="p-6 flex items-center justify-center h-full bg-yellow-50/50">
            <p className="text-center text-gray-800 italic font-medium text-lg">
              "{result.hook}"
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
