// src/components/StandardDetails.tsx
import React from 'react';
import { motion } from 'framer-motion';
import { IsoStandard } from '../types/types';

// --- Icons for UI elements ---
const DocumentIcon = ({ className = "w-8 h-8" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
);
const CheckCircleIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);
const ErrorIcon = ({ className = "w-6 h-6" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
);
const SelectIcon = ({ className = "w-16 h-16" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10m16-5H4m16 5H4M4 7l4-4m0 0l4 4m-4-4v18"></path></svg>
);


interface StandardDetailsProps {
  standard: IsoStandard | null;
  loading: boolean;
  error: string | null;
}

const StandardDetails: React.FC<StandardDetailsProps> = ({ standard, loading, error }) => {

  // --- Redesigned Loading State ---
  if (loading) {
    return (
      <div className="w-full text-center p-10 bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto"></div>
        <p className="mt-4 text-gray-600 dark:text-gray-400">Loading Standard Details...</p>
      </div>
    );
  }

  // --- Redesigned Error State ---
  if (error) {
    return (
      <div className="flex items-center gap-4 p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-200 rounded-xl border border-red-200 dark:border-red-500/30">
        <ErrorIcon className="w-8 h-8 text-red-500 flex-shrink-0"/>
        <div>
            <h4 className="font-bold">An Error Occurred</h4>
            <p>{error}</p>
        </div>
      </div>
    );
  }

  // --- Redesigned "No Standard Selected" Empty State ---
  if (!standard) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-10 h-full bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50">
        <SelectIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">Select a Standard</h3>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Details will be displayed here once you choose one from the list.</p>
      </div>
    );
  }

  const requirements = Array.isArray(standard.requirements) ? standard.requirements : [];

  return (
    <motion.div
        key={standard._id} // Ensures animation re-runs when standard changes
        className="bg-white/80 dark:bg-gray-800/90 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 p-6 md:p-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="flex-shrink-0 p-3 bg-gradient-to-br from-blue-100 to-cyan-100 dark:from-blue-900/50 dark:to-cyan-900/50 rounded-lg">
            <DocumentIcon className="text-blue-600 dark:text-cyan-400"/>
        </div>
        <div>
            <h2 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                {standard.name || 'Unnamed Standard'}
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">
                Category: {standard.category || 'N/A'} | Version: {standard.version || 'N/A'}
            </p>
        </div>
      </div>
      
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-2">Description</h3>
          <p className="text-gray-600 dark:text-gray-300">{standard.description || 'No description available.'}</p>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700/50 my-6"></div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Requirements</h3>
          {requirements.length > 0 ? (
            <ul className="space-y-3">
              {requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <CheckCircleIcon className="w-6 h-6 text-cyan-500 dark:text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">{req}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 dark:text-gray-400 italic">No requirements listed for this standard.</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StandardDetails;