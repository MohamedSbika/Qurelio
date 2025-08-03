import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:3001/iso-standards';

// --- Helper Components ---
const Modal = ({ isOpen, onClose, children, className = '' }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; className?: string }) => { if (!isOpen) return null; return ( <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}> <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()} className={`bg-white dark:bg-gray-800 rounded-lg shadow-xl relative w-full ${className}`}> {children} </motion.div> </div> ); };
const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>;
const EditIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.343 4.343z"></path></svg>;
const TrashIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>;
const Badge: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => { const colorClasses: { [key: string]: string } = { teal: 'bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-300', }; return <span className={`px-2.5 py-1 text-xs font-bold leading-none rounded-full ${colorClasses[color]}`}>{children}</span>; };

// --- Type Definitions ---
interface IsoStandard { _id: string; name: string; }
interface Chapter { _id: string; num: number; name: string; }
interface Article { _id: string; num: number; name: string; chapter: Chapter; } // Assuming chapter is populated

// --- Main Articles Management Component ---
const ArticlesManagement: React.FC = () => {
    const [articles, setArticles] = useState<Article[]>([]);
    const [chapters, setChapters] = useState<Chapter[]>([]);
    const [standards, setStandards] = useState<IsoStandard[]>([]);
    const [loading, setLoading] = useState({ standards: true, chapters: false, articles: false });
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingArticle, setEditingArticle] = useState<Article | null>(null);

    const [selectedStandard, setSelectedStandard] = useState<string>('all');
    const [selectedChapter, setSelectedChapter] = useState<string>('all');

    // Fetch all standards on initial load
    useEffect(() => {
        const fetchStandards = async () => {
            setLoading(prev => ({ ...prev, standards: true }));
            try {
                const response = await axios.get(`${API_BASE_URL}`);
                setStandards(response.data);
            } catch (err) {
                setError('Failed to fetch ISO standards.');
            } finally {
                setLoading(prev => ({ ...prev, standards: false }));
            }
        };
        fetchStandards();
    }, []);

    // Fetch chapters when the selected standard changes
    useEffect(() => {
        if (selectedStandard === 'all') {
            setChapters([]);
            setArticles([]);
            setSelectedChapter('all');
            return;
        }
        const fetchChapters = async () => {
            setLoading(prev => ({ ...prev, chapters: true }));
            setError(null);
            try {
                const response = await axios.get(`${API_BASE_URL}/chapters/isoStandard/${selectedStandard}`);
                setChapters(response.data);
                setSelectedChapter('all'); // Reset chapter selection
                setArticles([]); // Clear articles
            } catch (err) {
                setError('Failed to fetch chapters for the selected standard.');
                setChapters([]);
            } finally {
                setLoading(prev => ({ ...prev, chapters: false }));
            }
        };
        fetchChapters();
    }, [selectedStandard]);

    // Fetch articles when the selected chapter changes
    useEffect(() => {
        if (selectedChapter === 'all') {
            setArticles([]);
            return;
        }
        const fetchArticles = async () => {
            setLoading(prev => ({ ...prev, articles: true }));
            setError(null);
            try {
                const response = await axios.get(`${API_BASE_URL}/findArticleByChapter/${selectedChapter}`);
                setArticles(response.data);
            } catch (err) {
                setError('Failed to fetch articles for the selected chapter.');
                setArticles([]);
            } finally {
                setLoading(prev => ({ ...prev, articles: false }));
            }
        };
        fetchArticles();
    }, [selectedChapter]);

    const handleOpenModal = (article: Article | null = null) => {
        setEditingArticle(article);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingArticle(null);
    };

    const handleSuccess = (modifiedArticle: Article) => {
        handleCloseModal();
        const chapterId = modifiedArticle.chapter?._id;
        if (chapterId && selectedChapter !== chapterId) {
            // If the article was moved to a different chapter, update the filter to follow it
            setSelectedChapter(chapterId);
        } else {
            // Otherwise, just refresh the current view
            if (selectedChapter !== 'all') {
                // Manually trigger refetch for the current chapter
                 const fetchArticles = async () => {
                    setLoading(prev => ({ ...prev, articles: true }));
                    try {
                        const response = await axios.get(`${API_BASE_URL}/findArticleByChapter/${selectedChapter}`);
                        setArticles(response.data);
                    } finally {
                        setLoading(prev => ({ ...prev, articles: false }));
                    }
                };
                fetchArticles();
            }
        }
    };
    
    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="sm:flex sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Articles Management</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage all articles within chapters.</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <button onClick={() => handleOpenModal()} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            <PlusIcon /> <span className="ml-2">Add Article</span>
                        </button>
                    </div>
                </div>

                {/* Filters Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div>
                        <label htmlFor="standard-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">1. Select a Standard</label>
                        <select id="standard-filter" value={selectedStandard} onChange={(e) => setSelectedStandard(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white">
                            <option value="all">-- Select Standard --</option>
                            {standards.map(standard => (<option key={standard._id} value={standard._id}>{standard.name}</option>))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="chapter-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">2. Select a Chapter</label>
                        <select id="chapter-filter" value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 dark:bg-gray-700 dark:text-white" disabled={loading.chapters || chapters.length === 0}>
                            <option value="all">-- Select Chapter --</option>
                            {chapters.sort((a,b) => a.num - b.num).map(chapter => (<option key={chapter._id} value={chapter._id}>{chapter.num}. {chapter.name}</option>))}
                        </select>
                    </div>
                </div>

                {error && (<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">{error}</div>)}
                
                {/* Articles List */}
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                        {selectedChapter === 'all' ? "Select a chapter to view its articles" : `Articles for Chapter ${chapters.find(c => c._id === selectedChapter)?.num}`}
                    </h2>
                    {loading.articles ? (<p className="text-center p-8 text-gray-500">Loading articles...</p>) : (
                         articles.length > 0 ? (
                            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                                {articles.sort((a,b) => a.num - b.num).map(article => (
                                    <ArticleListItem key={article._id} article={article} onEdit={handleOpenModal} onDelete={handleSuccess}/>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-center p-8 text-gray-500">{selectedChapter !== 'all' ? "No articles found for this chapter." : ""}</p>
                        )
                    )}
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (<ArticleFormModal article={editingArticle} chapters={chapters} onClose={handleCloseModal} onSuccess={handleSuccess} />)}
            </AnimatePresence>
        </div>
    );
};


// --- Article List Item Component ---
const ArticleListItem: React.FC<{ article: Article; onEdit: (article: Article) => void; onDelete: (article: Article) => void; }> = ({ article, onEdit, onDelete }) => {
    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to delete Article ${article.num}: "${article.name}"?`)) return;
        try {
            await axios.delete(`${API_BASE_URL}/removeArticle/${article._id}`);
            onDelete(article);
        } catch (err) {
            alert('Failed to delete article.');
        }
    };
    return (
        <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700/50">
            <div className="flex items-center">
                <Badge color="teal">{article.num}</Badge>
                <span className="text-gray-900 dark:text-white font-medium ml-4">{article.name}</span>
            </div>
            <div className="flex items-center space-x-4">
                <button onClick={() => onEdit(article)} className="text-indigo-600 hover:text-indigo-900"><EditIcon /></button>
                <button onClick={handleDelete} className="text-red-600 hover:text-red-900"><TrashIcon /></button>
            </div>
        </motion.li>
    );
};

// --- Article Form Modal Component ---
const ArticleFormModal: React.FC<{ article: Article | null; chapters: Chapter[]; onClose: () => void; onSuccess: (article: Article) => void; }> = ({ article, chapters, onClose, onSuccess }) => {
    const isEditMode = Boolean(article);
    const [formData, setFormData] = useState({ num: article?.num || '', name: article?.name || '', chapterId: article?.chapter?._id || (chapters.length > 0 ? chapters[0]._id : ''), });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.chapterId) { setError("Please select a chapter."); return; }
        setIsSubmitting(true);
        setError('');

        const payload = { ...formData, num: Number(formData.num) };
        try {
            let response;
            if (isEditMode && article) {
                response = await axios.put(`${API_BASE_URL}/articles/updateArticle/${article._id}`, payload);
            } else {
                response = await axios.post(`${API_BASE_URL}/createArticle`, payload);
            }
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
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{isEditMode ? 'Edit Article' : 'Add New Article'}</h3>
                {error && (<p className="text-red-500 text-sm mb-4 bg-red-100 p-3 rounded-md">{error}</p>)}
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Chapter</label>
                        <select name="chapterId" value={formData.chapterId} onChange={(e) => setFormData(f => ({ ...f, chapterId: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none" required>
                            {chapters.length > 0 ? (
                                chapters.map(chapter => (<option key={chapter._id} value={chapter._id}>{chapter.num}. {chapter.name}</option>))
                            ) : (<option disabled>Select a standard above to see chapters</option>)}
                        </select>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Article Number</label>
                            <input type="number" name="num" value={formData.num} onChange={(e) => setFormData(f => ({ ...f, num: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Article Name</label>
                            <input type="text" name="name" value={formData.name} onChange={(e) => setFormData(f => ({ ...f, name: e.target.value }))} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" required />
                        </div>
                    </div>
                </div>
                <div className="flex items-center justify-end gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
                    <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50">{isSubmitting ? 'Saving...' : 'Save Article'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default ArticlesManagement;