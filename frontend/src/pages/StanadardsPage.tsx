import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StandardDetails from '../components/StandardDetails';
import { fetchStandardById } from '../api/isoStandards';
import { IsoStandard } from '../types/types';

// --- Icons for the UI ---
const ClipboardCheckIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"></path></svg>
);
const ChevronLeftIcon = ({ className = "w-5 h-5" }) => (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
);


const StandardsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [standard, setStandard] = useState<IsoStandard | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) {
      setError('No standard ID provided in the URL.');
      setStandard(null);
      return;
    }

    const loadStandard = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchStandardById(id);
        setStandard({
          ...data,
          requirements: Array.isArray(data.requirements) ? data.requirements : [],
        });
      } catch (err) {
        setError('Failed to load standard details. Please check the ID or your connection.');
        setStandard(null);
      } finally {
        setLoading(false);
      }
    };
    loadStandard();
  }, [id]);

  const handleAuditClick = () => {
    navigate('/compliance', { state: { standardId: id } });
  };

  return (
    // --- UPDATED: New gradient background and layout ---
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto relative">
        
        {/* --- ADDED: Decorative blobs for visual consistency --- */}
        <div className="absolute -top-10 -left-20 w-72 h-72 bg-cyan-300/10 dark:bg-cyan-500/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute -bottom-10 -right-20 w-72 h-72 bg-blue-300/10 dark:bg-blue-500/10 rounded-full blur-3xl -z-10"></div>

        {/* --- UPDATED: Redesigned Header --- */}
        <header className="mb-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    {/* --- ADDED: Back button for better UX --- */}
                    <button 
                        onClick={() => navigate(-1)} 
                        className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-2 transition-colors"
                    >
                        <ChevronLeftIcon />
                        Back to list
                    </button>
                    <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                        ISO Standard Details
                    </h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                        View details and requirements for the selected standard.
                    </p>
                </div>
                {id && !loading && !error && (
                    <button
                        onClick={handleAuditClick}
                        aria-label="Initiate an audit for the selected standard"
                        className="flex items-center justify-center gap-2 w-full md:w-auto px-6 py-3 text-base font-bold text-blue-900 bg-cyan-400 rounded-full hover:bg-cyan-300 shadow-lg hover:shadow-cyan-400/40 transform hover:-translate-y-1 transition-all duration-300"
                    >
                        <ClipboardCheckIcon />
                        <span>Make an Audit</span>
                    </button>
                )}
            </div>
        </header>

        {/* --- The StandardDetails component now sits inside the new, styled page --- */}
        <main>
            <StandardDetails standard={standard} loading={loading} error={error} />
        </main>
      </div>
    </div>
  );
};

export default StandardsPage;