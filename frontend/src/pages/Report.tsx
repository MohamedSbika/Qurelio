import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:3001'; // Your API Gateway URL

// --- Helper Icons ---
const UploadIcon = () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>;
const PdfFileIcon = () => <svg className="w-8 h-8 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>;
const DownloadIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>;
const TrashIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>;

// --- Type Definitions ---
enum ReportType { 
    COMPLIANCE_CHECKLIST = 'Compliance Checklist', 
    NON_CONFORMITY = 'Non-Conformity', 
    OTHER = 'Other' 
}

interface Report { 
    _id: string; 
    name: string; 
    type: ReportType; 
    standardName?: string; 
    downloadUrl: string; 
    createdAt: string; 
}

// --- Main Reports Page Component ---
const ReportsPage: React.FC = () => {
    const [reports, setReports] = useState<Report[]>([]);
    const [activeTab, setActiveTab] = useState<ReportType>(ReportType.COMPLIANCE_CHECKLIST);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const [filesToUpload, setFilesToUpload] = useState<File[]>([]);
    const [isUploading, setIsUploading] = useState(false);
    const [uploadProgress, setUploadProgress] = useState<{ [key: string]: number }>({});
    
    // --- Data Fetching ---
    const fetchReports = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`${API_BASE_URL}/reports`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            setReports(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch reports.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchReports();
    }, [fetchReports]);

    // --- File Upload Handlers ---
    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            setFilesToUpload(prev => [...prev, ...Array.from(e.target.files!)]);
        }
    };

    const handleUpload = async () => {
        if (filesToUpload.length === 0) return;
        
        setIsUploading(true);
        setUploadProgress({});
        setError(null);

        const uploadPromises = filesToUpload.map(file => {
            const formData = new FormData();
            formData.append('file', file);
            
            return axios.post(`${API_BASE_URL}/reports/upload`, formData, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` },
                onUploadProgress: (progressEvent) => {
                    const percentCompleted = Math.round((progressEvent.loaded * 100) / progressEvent.total!);
                    setUploadProgress(prev => ({ ...prev, [file.name]: percentCompleted }));
                }
            });
        });

        try {
            await Promise.all(uploadPromises);
            setFilesToUpload([]);
            fetchReports(); // Refresh the reports list
        } catch (err: any) {
            setError(err.response?.data?.message || 'An error occurred during upload. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };

    // --- Delete Handler ---
    const handleDelete = async (reportId: string) => {
        if (!confirm('Are you sure you want to permanently delete this report? This action cannot be undone.')) return;
        try {
            await axios.delete(`${API_BASE_URL}/reports/${reportId}`, {
                headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
            });
            fetchReports(); // Refetch the list to ensure UI is in sync with the database
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to delete the report.');
        }
    };
    
    // --- Rendering Logic ---
    const renderReportList = (type: ReportType) => {
        const filteredReports = reports
            .filter(r => r.type === type)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

        if (loading) return <div className="text-center p-8 text-gray-500 dark:text-gray-400">Loading reports...</div>;
        if (filteredReports.length === 0) return <div className="text-center p-8 text-gray-500 dark:text-gray-400">No reports of this type found.</div>;
        
        return (
            <ul className="space-y-3">
                {filteredReports.map(report => (
                    <motion.li key={report._id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-4 overflow-hidden">
                            <PdfFileIcon />
                            <div className="overflow-hidden">
                                <p className="font-semibold text-gray-800 dark:text-white truncate" title={report.name}>{report.name}</p>
                                <p className="text-sm text-gray-500 dark:text-gray-400">Created: {new Date(report.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                            <a href={report.downloadUrl} target="_blank" rel="noopener noreferrer" className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/50 rounded-full transition-colors" title="Download">
                                <DownloadIcon />
                            </a>
                            <button onClick={() => handleDelete(report._id)} className="p-2 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full transition-colors" title="Delete">
                                <TrashIcon />
                            </button>
                        </div>
                    </motion.li>
                ))}
            </ul>
        );
    };

    const renderUploadTab = () => (
        <div className="space-y-6 max-w-xl mx-auto">
            <div className="p-6 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
                <label htmlFor="file-upload" className="mt-2 block text-sm font-medium text-indigo-600 dark:text-indigo-400 hover:underline cursor-pointer">
                    <span>Select files to upload</span>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" multiple onChange={handleFileSelect} />
                </label>
                <p className="text-xs text-gray-500 dark:text-gray-400">or drag and drop</p>
            </div>
            {filesToUpload.length > 0 && (
                <div>
                    <h3 className="text-lg font-medium mb-2 text-gray-800 dark:text-white">Files to Upload:</h3>
                    <ul className="space-y-3">
                        {filesToUpload.map((file, index) => (
                            <li key={index} className="p-3 bg-white dark:bg-gray-800 rounded-md shadow-sm">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 truncate">{file.name}</span>
                                    {isUploading && <span className="text-sm text-gray-500">{uploadProgress[file.name] || 0}%</span>}
                                </div>
                                {isUploading && (
                                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                                        <div className="bg-blue-600 h-1.5 rounded-full transition-all" style={{ width: `${uploadProgress[file.name] || 0}%` }}></div>
                                    </div>
                                )}
                            </li>
                        ))}
                    </ul>
                    <button onClick={handleUpload} disabled={isUploading} className="mt-4 w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400">
                        {isUploading ? 'Uploading...' : `Upload ${filesToUpload.length} File(s)`}
                    </button>
                </div>
            )}
        </div>
    );
    
    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Document & Report Center</h1>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">View generated reports and manage uploaded documents.</p>
                </header>

                {error && (<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">{error}</div>)}
                
                <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        {Object.values(ReportType).map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`${
                                    activeTab === tab
                                        ? 'border-indigo-500 text-indigo-600 dark:text-indigo-400'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'
                                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm transition-colors`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                <div>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTab}
                            initial={{ y: 10, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -10, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                        >
                            {activeTab !== ReportType.OTHER && renderReportList(activeTab)}
                            {activeTab === ReportType.OTHER && renderUploadTab()}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default ReportsPage;