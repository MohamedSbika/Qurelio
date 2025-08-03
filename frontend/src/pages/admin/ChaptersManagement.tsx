import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:3001/iso-standards';

// --- Helper Components ---
const Modal = ({ isOpen, onClose, children, className = '' }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; className?: string }) => { if (!isOpen) return null; return ( <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 transition-opacity" onClick={onClose}> <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()} className={`bg-white dark:bg-gray-800 rounded-lg shadow-xl relative w-full ${className}`}> {children} </motion.div> </div> ); };
const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>;
const EditIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.343 4.343z"></path></svg>;
const TrashIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>;
const Badge: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => { const colorClasses: { [key: string]: string } = { indigo: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300', }; return <span className={`px-2.5 py-1 text-xs font-bold leading-none rounded-full ${colorClasses[color]}`}>{children}</span>; };

// --- Type Definitions ---
interface IsoStandard { _id: string; name: string; description: string; }
interface Chapter { _id: string; num: number; name: string; isoStandard: IsoStandard; }

// --- Main Chapters Management Component ---
const ChaptersManagement: React.FC = () => {
    const [chapters, setChapters] = useState<Chapter[]>([]);
    const [standards, setStandards] = useState<IsoStandard[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingChapter, setEditingChapter] = useState<Chapter | null>(null);
    const [selectedStandard, setSelectedStandard] = useState<string>('all');

    const fetchChapters = useCallback(async (standardId: string) => {
        setLoading(true);
        setError(null);
        try {
            const standardsResponse = await axios.get(`${API_BASE_URL}`);
            setStandards(standardsResponse.data);

            let chaptersResponse;
            if (standardId === 'all') {
                chaptersResponse = await axios.get(`${API_BASE_URL}/findAllChapters`);
            } else {
                chaptersResponse = await axios.get(`${API_BASE_URL}/chapters/isoStandard/${standardId}`);
            }
            setChapters(chaptersResponse.data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch data.');
            setChapters([]);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchChapters(selectedStandard);
    }, [selectedStandard, fetchChapters]);

    const handleOpenModal = (chapter: Chapter | null = null) => {
        setEditingChapter(chapter);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingChapter(null);
    };
    
    // --- THIS IS THE KEY FIX ---
    // The success handler now receives the updated/created chapter data.
    const handleSuccess = (modifiedChapter: Chapter) => {
        handleCloseModal();
        
        // Intelligently set the filter to the standard of the chapter that was just modified.
        // This keeps the user in context.
        const newStandardId = modifiedChapter.isoStandard?._id || 'all';
        setSelectedStandard(newStandardId);
    };
    
    const handleDeleteSuccess = () => {
        // After deleting, just refetch the data for the currently selected filter.
        fetchChapters(selectedStandard);
    };

    const groupedChapters = chapters.reduce((acc, chapter) => {
        const standardName = chapter.isoStandard?.name || 'Uncategorized';
        if (!acc[standardName]) {
            acc[standardName] = [];
        }
        acc[standardName].push(chapter);
        return acc;
    }, {} as Record<string, Chapter[]>);

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="sm:flex sm:items-center sm:justify-between mb-8">
                    {/* Header... */}
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Chapters Management</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage all chapters for ISO standards.</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <button onClick={() => handleOpenModal()} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            <PlusIcon />
                            <span className="ml-2">Add Chapter</span>
                        </button>
                    </div>
                </div>
                
                <div className="mb-6">
                    {/* Filter Dropdown... */}
                    <label htmlFor="standard-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Filter by Standard</label>
                    <select id="standard-filter" value={selectedStandard} onChange={(e) => setSelectedStandard(e.target.value)} className="w-full max-w-xs px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white">
                        <option value="all">All Standards</option>
                        {standards.map(standard => (<option key={standard._id} value={standard._id}>{standard.name}</option>))}
                    </select>
                </div>

                {error && (<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">{error}</div>)}

                {loading ? (<p className="text-center p-8 text-gray-500">Loading chapters...</p>) : (
                    <div className="space-y-8">
                        {Object.keys(groupedChapters).length > 0 ? (
                            Object.entries(groupedChapters).map(([standardName, chapterList]) => (
                                <div key={standardName} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white px-6 py-4 border-b border-gray-200 dark:border-gray-700">{standardName}</h2>
                                    <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                        {chapterList.sort((a,b) => a.num - b.num).map(chapter => (
                                            <ChapterListItem key={chapter._id} chapter={chapter} onEdit={handleOpenModal} onDelete={handleDeleteSuccess} />
                                        ))}
                                    </ul>
                                </div>
                            ))
                        ) : (<div className="text-center p-8 text-gray-500 bg-white dark:bg-gray-800 rounded-lg shadow-sm">No chapters found for the selected standard.</div>)}
                    </div>
                )}
            </div>

            <AnimatePresence>
                {isModalOpen && (<ChapterFormModal chapter={editingChapter} standards={standards} onClose={handleCloseModal} onSuccess={handleSuccess} />)}
            </AnimatePresence>
        </div>
    );
};

// --- Chapter List Item Component ---
const ChapterListItem: React.FC<{ chapter: Chapter; onEdit: (chapter: Chapter) => void; onDelete: () => void; }> = ({ chapter, onEdit, onDelete }) => {
    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to delete Chapter ${chapter.num}: "${chapter.name}"?`)) return;
        try {
            await axios.delete(`${API_BASE_URL}/chapters/${chapter._id}`);
            onDelete();
        } catch (err) { alert('Failed to delete chapter.'); }
    };
    
    return (
        <motion.li initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} layout className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <div className="flex items-center">
                <Badge color="indigo">{chapter.num}</Badge>
                <span className="text-gray-900 dark:text-white font-medium ml-4">{chapter.name}</span>
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={() => onEdit(chapter)} className="text-indigo-600 hover:text-indigo-900 dark:text-indigo-400 dark:hover:text-indigo-200"><EditIcon /></button>
                <button onClick={handleDelete} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200"><TrashIcon /></button>
            </div>
        </motion.li>
    );
};

// --- Chapter Form Modal Component ---
const ChapterFormModal: React.FC<{ chapter: Chapter | null; standards: IsoStandard[]; onClose: () => void; onSuccess: (modifiedChapter: Chapter) => void; }> = ({ chapter, standards, onClose, onSuccess }) => {
    const isEditMode = Boolean(chapter);
    const [formData, setFormData] = useState({ num: chapter?.num || '', name: chapter?.name || '', isoStandardId: chapter?.isoStandard?._id || (standards.length > 0 ? standards[0]._id : ''), });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.isoStandardId) { setError("Please select a standard."); return; }
        setIsSubmitting(true);
        setError('');

        const payload = { ...formData, num: Number(formData.num) };
        
        try {
            let response;
            if (isEditMode && chapter) {
                response = await axios.put(`${API_BASE_URL}/chapters/${chapter._id}`, payload);
            } else {
                response = await axios.post(`${API_BASE_URL}/chapters`, payload);
            }
            // --- THIS IS THE KEY FIX ---
            // Pass the updated data from the API response back to the parent.
            onSuccess(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={true} onClose={onClose} className="max-w-lg w-full">
            <form onSubmit={handleSubmit} className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{isEditMode ? 'Edit Chapter' : 'Add New Chapter'}</h3>
                
                {error && (<p className="text-red-500 text-sm mb-4 bg-red-100 dark:bg-red-900/50 p-3 rounded-md">{error}</p>)}
                
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Standard</label>
                        <select name="isoStandardId" value={formData.isoStandardId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white" required>
                            {standards.length > 0 ? (
                                standards.map(standard => (<option key={standard._id} value={standard._id}>{standard.name}</option>))
                            ) : (<option disabled>No standards available</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Chapter Number</label>
                            <input type="number" name="num" value={formData.num} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Chapter Name</label>
                            <input type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white" required />
                        </div>
                    </div>
                </div>
                
                <div className="flex items-center justify-end gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">{isSubmitting ? 'Saving...' : 'Save Chapter'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default ChaptersManagement;