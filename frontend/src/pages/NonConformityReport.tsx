import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import NonConformityReport from '../components/NonConformityReport';
import { ChapterNonConformity, EvaluationStatus } from '../types/compliance';

// Assuming ChevronLeftIcon is in your icons file
const ChevronLeftIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
  </svg>
);

interface LocationState {
  chapterCompliance: ChapterNonConformity[];
  statusCounts?: Record<EvaluationStatus, number>;
}

const NonConformityReportPage: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const { chapterCompliance } = (state || {}) as LocationState;

  const safeChapterCompliance = Array.isArray(chapterCompliance) ? chapterCompliance : [];

  if (!state || safeChapterCompliance.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4">
        <div className="w-full max-w-md p-8 text-center bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50">
          <p className="mb-6 text-lg text-gray-700 dark:text-gray-300">No report data found to display.</p>
          <button
            onClick={() => navigate(-1)}
            className="w-full px-6 py-3 font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl shadow-md transition-all duration-300 hover:from-blue-600 hover:to-cyan-600 hover:shadow-lg transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-blue-300/50"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-10">
          <button
            onClick={() => navigate(-1)}
            aria-label="Return to previous page"
            title="Back"
            className="group inline-flex items-center mb-6 text-sm font-medium text-gray-600 transition-all hover:text-blue-500 dark:text-gray-400 dark:hover:text-blue-400"
          >
            <ChevronLeftIcon className="w-5 h-5 mr-2 transition-transform group-hover:-translate-x-1" />
            Back
          </button>
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent mb-6 space-y-10 dark:from-blue-400 dark:to-cyan-400">
              Compliance Report
            </h1>
          </div>
            <div className="mb-8"></div>
          <div className="text-center">
            <p className="text-lg text-gray-600 dark:text-gray-400">
              A detailed overview of non-conformity status by chapter and article.
            </p>
          </div>
          <div className="mb-8"></div>

        </header>
        <NonConformityReport chapterCompliance={safeChapterCompliance} />
      </div>
    </div>
  );
};

export default NonConformityReportPage;