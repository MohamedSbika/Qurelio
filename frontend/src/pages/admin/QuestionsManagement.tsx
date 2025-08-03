import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE_URL = 'http://localhost:3001/iso-standards';

// --- Helper Components ---
const Modal = ({ isOpen, onClose, children, className = '' }: { isOpen: boolean; onClose: () => void; children: React.ReactNode; className?: string }) => { if (!isOpen) return null; return ( <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50" onClick={onClose}> <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} onClick={(e) => e.stopPropagation()} className={`bg-white dark:bg-gray-800 rounded-lg shadow-xl relative w-full ${className}`}> {children} </motion.div> </div> ); };
const PlusIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>;
const EditIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.343 4.343z"></path></svg>;
const TrashIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>;
const Badge: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => { const colorClasses: { [key: string]: string } = { slate: 'bg-slate-100 text-slate-800 dark:bg-slate-900/50 dark:text-slate-300', }; return <span className={`px-2.5 py-1 text-xs font-bold leading-none rounded-full ${colorClasses[color]}`}>{children}</span>; };

// --- Type Definitions ---
enum EvaluationStatus { NON_COMPLIANT = 'Non Compliant', PARTIALLY_COMPLIANT = 'Partially Compliant', MOSTLY_COMPLIANT = 'Mostly Compliant', FULLY_COMPLIANT = 'Fully Compliant', NON_APPLICABLE = 'Not Applicable' }
interface IsoStandard { _id: string; name: string; }
interface Chapter { _id: string; num: number; name: string; }
interface Article { _id: string; num: number; name: string; }
interface Question { _id: string; number: number; qst: string; evaluation: EvaluationStatus; observation?: string; note: number; article: Article; }

// --- Main Questions Management Component ---
const QuestionsManagement: React.FC = () => {
    const [questions, setQuestions] = useState<Question[]>([]);
    const [articles, setArticles] = useState<Article[]>([]);
    const [chapters, setChapters] = useState<Chapter[]>([]);
    const [standards, setStandards] = useState<IsoStandard[]>([]);
    const [loading, setLoading] = useState({ standards: true, chapters: false, articles: false, questions: false });
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);

    const [selectedStandard, setSelectedStandard] = useState<string>('all');
    const [selectedChapter, setSelectedChapter] = useState<string>('all');
    const [selectedArticle, setSelectedArticle] = useState<string>('all');
    
    // --- Data Fetching Logic ---
    useEffect(() => {
        const fetchStandards = async () => {
            setLoading(prev => ({ ...prev, standards: true }));
            try {
                const response = await axios.get(`${API_BASE_URL}`);
                setStandards(response.data);
            } catch (err) { setError('Failed to fetch ISO standards.'); } 
            finally { setLoading(prev => ({ ...prev, standards: false })); }
        };
        fetchStandards();
    }, []);

    useEffect(() => {
        if (selectedStandard === 'all') {
            setChapters([]); setArticles([]); setQuestions([]);
            setSelectedChapter('all'); setSelectedArticle('all'); return;
        }
        const fetchChapters = async () => {
            setLoading(prev => ({ ...prev, chapters: true }));
            try {
                const response = await axios.get(`${API_BASE_URL}/chapters/isoStandard/${selectedStandard}`);
                setChapters(response.data);
            } catch (err) { setError('Failed to fetch chapters.'); } 
            finally { setLoading(prev => ({ ...prev, chapters: false })); }
        };
        fetchChapters();
    }, [selectedStandard]);

    useEffect(() => {
        if (selectedChapter === 'all') {
            setArticles([]); setQuestions([]);
            setSelectedArticle('all'); return;
        }
        const fetchArticles = async () => {
            setLoading(prev => ({ ...prev, articles: true }));
            try {
                const response = await axios.get(`${API_BASE_URL}/findArticleByChapter/${selectedChapter}`);
                setArticles(response.data);
            } catch (err) { setError('Failed to fetch articles.'); } 
            finally { setLoading(prev => ({ ...prev, articles: false })); }
        };
        fetchArticles();
    }, [selectedChapter]);

    useEffect(() => {
        if (selectedArticle === 'all') {
            setQuestions([]); return;
        }
        const fetchQuestions = async () => {
            setLoading(prev => ({ ...prev, questions: true }));
            try {
                const response = await axios.get(`${API_BASE_URL}/findQuestionsByArticle/${selectedArticle}`);
                setQuestions(response.data);
            } catch (err) { setError('Failed to fetch questions.'); } 
            finally { setLoading(prev => ({ ...prev, questions: false })); }
        };
        fetchQuestions();
    }, [selectedArticle]);

    const handleOpenModal = (question: Question | null = null) => {
        setEditingQuestion(question);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingQuestion(null);
    };

    const handleSuccess = (modifiedQuestion: Question) => {
        handleCloseModal();
        const articleId = modifiedQuestion.article?._id;
        if (articleId && selectedArticle !== articleId) {
            setSelectedArticle(articleId);
        } else {
            if (selectedArticle !== 'all') {
                 const fetchQuestions = async () => {
                    setLoading(prev => ({ ...prev, questions: true }));
                    try {
                        const response = await axios.get(`${API_BASE_URL}/findQuestionsByArticle/${selectedArticle}`);
                        setQuestions(response.data);
                    } finally {
                        setLoading(prev => ({ ...prev, questions: false }));
                    }
                };
                fetchQuestions();
            }
        }
    };
    
    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 dark:bg-gray-900 min-h-screen">
            <div className="max-w-7xl mx-auto">
                <div className="sm:flex sm:items-center sm:justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Questions Bank</h1>
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Manage all questions within articles.</p>
                    </div>
                    <div className="mt-4 sm:mt-0">
                        <button onClick={() => handleOpenModal()} disabled={selectedArticle === 'all'} className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed">
                            <PlusIcon /> <span className="ml-2">Add Question</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div>
                        <label htmlFor="standard-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">1. Select Standard</label>
                        <select id="standard-filter" value={selectedStandard} onChange={(e) => setSelectedStandard(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm">
                            <option value="all">-- Select --</option>
                            {standards.map(s => (<option key={s._id} value={s._id}>{s.name}</option>))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="chapter-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">2. Select Chapter</label>
                        <select id="chapter-filter" value={selectedChapter} onChange={(e) => setSelectedChapter(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" disabled={loading.chapters || chapters.length === 0}>
                            <option value="all">-- Select --</option>
                            {chapters.sort((a,b) => a.num - b.num).map(c => (<option key={c._id} value={c._id}>{c.num}. {c.name}</option>))}
                        </select>
                    </div>
                     <div>
                        <label htmlFor="article-filter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">3. Select Article</label>
                        <select id="article-filter" value={selectedArticle} onChange={(e) => setSelectedArticle(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm" disabled={loading.articles || articles.length === 0}>
                            <option value="all">-- Select --</option>
                            {articles.sort((a,b) => a.num - b.num).map(a => (<option key={a._id} value={a._id}>{a.num}. {a.name}</option>))}
                        </select>
                    </div>
                </div>

                {error && (<div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-md mb-6">{error}</div>)}
                
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm overflow-hidden">
                    <h2 className="text-lg font-semibold px-6 py-4 border-b">
                        {selectedArticle === 'all' ? "Select an article to view questions" : `Questions for Article ${articles.find(a => a._id === selectedArticle)?.num}`}
                    </h2>
                    {loading.questions ? (<p className="text-center p-8 text-gray-500">Loading questions...</p>) : (
                         questions.length > 0 ? (
                            <ul className="divide-y">
                                {questions.sort((a,b) => a.number - b.number).map(q => (
                                    <QuestionListItem key={q._id} question={q} onEdit={handleOpenModal} onDelete={() => handleSuccess(q)}/>
                                ))}
                            </ul>
                        ) : (<p className="text-center p-8 text-gray-500">{selectedArticle !== 'all' ? "No questions found for this article." : ""}</p>)
                    )}
                </div>
            </div>

            <AnimatePresence>
                {isModalOpen && (<QuestionFormModal question={editingQuestion} articles={articles} onClose={handleCloseModal} onSuccess={handleSuccess} />)}
            </AnimatePresence>
        </div>
    );
};


// --- Question List Item Component ---
const QuestionListItem: React.FC<{ question: Question; onEdit: (q: Question) => void; onDelete: () => void; }> = ({ question, onEdit, onDelete }) => {
    const handleDelete = async () => {
        if (!confirm(`Are you sure you want to delete Question ${question.number}?`)) return;
        try {
            await axios.delete(`${API_BASE_URL}/removeQuestion/${question._id}`);
            onDelete();
        } catch (err) { alert('Failed to delete question.'); }
    };
    return (
        <motion.li layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="px-6 py-4 hover:bg-gray-50">
           <div className="flex items-center justify-between">
                <div className="flex items-center">
                    <Badge color="slate">{question.number}</Badge>
                    <span className="text-gray-900 font-medium ml-4">{question.qst}</span>
                </div>
                 <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-500">{question.evaluation} ({question.note})</span>
                    <button onClick={() => onEdit(question)} className="text-indigo-600 hover:text-indigo-900"><EditIcon /></button>
                    <button onClick={handleDelete} className="text-red-600 hover:text-red-900"><TrashIcon /></button>
                </div>
           </div>
            {question.observation && <p className="text-sm text-gray-600 mt-2 pl-10">{question.observation}</p>}
        </motion.li>
    );
};

// --- Question Form Modal Component ---
const QuestionFormModal: React.FC<{ question: Question | null; articles: Article[]; onClose: () => void; onSuccess: (q: Question) => void; }> = ({ question, articles, onClose, onSuccess }) => {
    const isEditMode = Boolean(question);
    const [formData, setFormData] = useState({
        number: question?.number || '',
        qst: question?.qst || '',
        evaluation: question?.evaluation || EvaluationStatus.NON_APPLICABLE,
        observation: question?.observation || '',
        articleId: question?.article?._id || (articles.length > 0 ? articles[0]._id : ''),
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.articleId) { setError("Please select an article."); return; }
        setIsSubmitting(true);
        setError('');

        const payload = { ...formData, number: Number(formData.number) };
        try {
            let response;
            if (isEditMode && question) {
                response = await axios.put(`${API_BASE_URL}/updateQuestion/${question._id}`, payload);
            } else {
                response = await axios.post(`${API_BASE_URL}/createQuestion`, payload);
            }
            onSuccess(response.data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Modal isOpen={true} onClose={onClose} className="max-w-xl w-full">
            <form onSubmit={handleSubmit} className="p-6">
                <h3 className="text-lg font-semibold mb-4">{isEditMode ? 'Edit Question' : 'Add New Question'}</h3>
                {error && (<p className="text-red-500 text-sm mb-4 p-3 bg-red-100 rounded-md">{error}</p>)}
                <div className="space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                             <label className="block text-sm font-medium">Number</label>
                             <input type="number" name="number" value={formData.number} onChange={(e) => setFormData(f => ({ ...f, number: e.target.value }))} className="w-full px-3 py-2 border rounded-md" required />
                        </div>
                         <div className="col-span-2">
                            <label className="block text-sm font-medium">Article</label>
                            <select name="articleId" value={formData.articleId} onChange={(e) => setFormData(f => ({ ...f, articleId: e.target.value }))} className="w-full px-3 py-2 border rounded-md" required>
                                {articles.length > 0 ? (
                                    articles.map(a => (<option key={a._id} value={a._id}>{a.num}. {a.name}</option>))
                                ) : (<option disabled>Select a chapter above</option>)}
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Question Text</label>
                        <textarea name="qst" value={formData.qst} onChange={(e) => setFormData(f => ({ ...f, qst: e.target.value }))} rows={3} className="w-full px-3 py-2 border rounded-md" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium">Evaluation Status</label>
                        <select name="evaluation" value={formData.evaluation} onChange={(e) => setFormData(f => ({ ...f, evaluation: e.target.value as EvaluationStatus }))} className="w-full px-3 py-2 border rounded-md" required>
                            {Object.values(EvaluationStatus).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium">Observation</label>
                        <textarea name="observation" value={formData.observation} onChange={(e) => setFormData(f => ({ ...f, observation: e.target.value }))} rows={2} className="w-full px-3 py-2 border rounded-md" />
                    </div>
                </div>
                <div className="flex items-center justify-end gap-4 mt-6 pt-4 border-t">
                    <button type="button" onClick={onClose} className="px-4 py-2 border rounded-md shadow-sm text-sm">Cancel</button>
                    <button type="submit" disabled={isSubmitting} className="px-4 py-2 border-transparent rounded-md shadow-sm text-sm text-white bg-indigo-600 disabled:opacity-50">{isSubmitting ? 'Saving...' : 'Save Question'}</button>
                </div>
            </form>
        </Modal>
    );
};

export default QuestionsManagement;