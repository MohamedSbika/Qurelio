import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate, useParams} from 'react-router-dom';
import { Radar } from 'react-chartjs-2';
import { Chart as ChartJS, RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend } from 'chart.js';
import { ChapterNonConformity } from '../types/compliance';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

// --- ChartJS Registration ---
ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

// --- SVG Icons ---
const DocumentTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" /></svg>;
const PencilIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 mr-2"><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" /></svg>;
const PdfIcon = () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>;
const ChevronLeftIcon = () => <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" /></svg>;
const PlusIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>;

// --- Animated Circular Progress Component ---
const CircularProgress: React.FC<{ percentage: number }> = ({ percentage }) => {
    const size = 180; const strokeWidth = 16; const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius; const offset = circumference - (percentage / 100) * circumference;
    return (
        <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
                <circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} className="stroke-blue-200/30" fill="none" />
                <motion.circle cx={size / 2} cy={size / 2} r={radius} strokeWidth={strokeWidth} className="stroke-white" fill="none" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" initial={{ strokeDashoffset: circumference }} animate={{ strokeDashoffset: offset }} transition={{ duration: 1, ease: "circOut" }}/>
            </svg>
            <motion.div className="absolute text-5xl font-bold text-white" initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
                {percentage.toFixed(1)}<span className="text-3xl opacity-80">%</span>
            </motion.div>
        </div>
    );
};

// --- Reusable Radar Chart Wrapper ---
const ResponsiveRadar: React.FC<any> = (props) => {
    const chartRef = useRef<any>(null);
    useEffect(() => { const handleResize = () => chartRef.current?.resize(); const timer = setTimeout(() => handleResize(), 150); window.addEventListener('resize', handleResize); return () => { window.removeEventListener('resize', handleResize); clearTimeout(timer); }; }, [props.data]);
    return <Radar ref={chartRef} {...props} />;
};
interface CommentItem { id: string; text: string; author?: string; relatedTo?: string; createdAt?: string; }
interface ActionItem { id: number; text: string; isCompleted: boolean; }
type ListItem = CommentItem | ActionItem;


// --- NEW Reusable ActionableList Component ---
interface ActionableListProps {
    title: string;
    icon: React.ReactNode;
    items: ListItem[];
    newItemText: string;
    setNewItemText: (text: string) => void;
    onAddItem: () => void;
    onDeleteItem: (id: number) => void;
    onToggleItem?: (id: number) => void; // Optional: only for actions
    onUpdateItem: (id: number, text: string) => void;
    placeholder: string;
}
const ActionableList: React.FC<ActionableListProps> = ({ title, icon, items, newItemText, setNewItemText, onAddItem, onDeleteItem, onToggleItem, onUpdateItem, placeholder }) => {
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editingText, setEditingText] = useState('');
    const editInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingId !== null && editInputRef.current) {
            editInputRef.current.focus();
        }
    }, [editingId]);

    const handleStartEdit = (item: ListItem) => {
        setEditingId(item.id);
        setEditingText(item.text);
    };

    const handleSaveEdit = (id: number) => {
        onUpdateItem(id, editingText);
        setEditingId(null);
    };
     return (
        <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center">{icon}{title}</h3>
            <div className="bg-white/50 dark:bg-gray-700/50 p-4 rounded-xl space-y-3">
                <AnimatePresence>
                    {items.map((item) => (
                        <motion.div
                            key={item.id}
                            layout
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="flex items-center gap-3 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-sm"
                        >
                            {onToggleItem && (
                                <input
                                    type="checkbox"
                                    checked={'isCompleted' in item ? item.isCompleted : false}
                                    onChange={() => onToggleItem(item.id)}
                                    className="h-5 w-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                />
                            )}
                            {editingId === item.id ? (
                                <input
                                    ref={editInputRef}
                                    type="text"
                                    value={editingText}
                                    onChange={(e) => setEditingText(e.target.value)}
                                    onBlur={() => handleSaveEdit(item.id)}
                                    onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(item.id)}
                                    className="flex-grow bg-transparent focus:outline-none text-gray-800 dark:text-gray-200"
                                />
                            ) : (
                                <p
                                    onDoubleClick={() => handleStartEdit(item)}
                                    className={`flex-grow text-gray-800 dark:text-gray-200 cursor-pointer ${'isCompleted' in item && item.isCompleted ? 'line-through text-gray-500' : ''}`}
                                >
                                    {item.text}
                                </p>
                            )}
                            <button onClick={() => onDeleteItem(item.id)} className="text-gray-400 hover:text-red-500 transition-colors">
                                <TrashIcon />
                            </button>
                        </motion.div>
                    ))}
                </AnimatePresence>

                <div className="flex items-center gap-2 pt-2 border-t border-gray-200 dark:border-gray-600">
                    <input
                        type="text"
                        value={newItemText}
                        onChange={(e) => setNewItemText(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && onAddItem()}
                        placeholder={placeholder}
                        className="flex-grow bg-transparent focus:outline-none text-gray-800 dark:text-gray-200 px-2 py-1"
                    />
                    <button onClick={onAddItem} className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full shadow-md">
                        <PlusIcon />
                    </button>
                </div>
            </div>
        </div>
    );
};

function useCurrentUser() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    const userFullName = localStorage.getItem('userFullName') || '';
    return { ...user, fullName: userFullName };
}

// --- Main Report Component ---
const NonConformityReport: React.FC = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { chapterCompliance, standardName, standardId } = location.state ||
     { chapterCompliance: [], standardName: 'N/A', standardId: null };

    const [selectedChapterIndex, setSelectedChapterIndex] = useState(0);
    const [comments, setComments] = useState<CommentItem[]>([]);
    const [newCommentText, setNewCommentText] = useState('');
    const [actions, setActions] = useState<ActionItem[]>([]);
    const [newActionText, setNewActionText] = useState('');
    const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

    const currentUser = useCurrentUser();

    // --- Fetch all comments (no relatedTo filter) and persist on refresh ---
    useEffect(() => {
        axios
            .get<CommentItem[]>(`http://localhost:3001/iso-standards/findAllComments`)
            .then(res => setComments(res.data))
            .catch(() => setComments([]));
    }, []);
    
    if (!chapterCompliance || chapterCompliance.length === 0) {
        return <div className="p-8 text-center text-gray-500">No compliance data was provided to generate this report. Please go back and select a standard first.</div>;
    }

    const selectedChapter = chapterCompliance[selectedChapterIndex];
    const nonConformityPercentage = 100 - selectedChapter.percentage;

    const handleChartClick = (event: React.MouseEvent<HTMLCanvasElement>) => {
        const chart = (event.target as any)._chart; if (!chart) return;
        const points = chart.getElementsAtEventForMode(event, 'nearest', { intersect: true }, true);
        if (points.length) setSelectedChapterIndex(points[0].index);
    };

    // --- Fetch comments for this chapter (non-conformity) ---
    // useEffect(() => {
    //     if (!selectedChapter || !selectedChapter.chapterNum) return;
    //     // Use chapterNum or a unique id for relatedTo
    //     const relatedTo = `chapter-${selectedChapter.chapterNum}`;
    //     axios
    //         .get<CommentItem[]>(`http://localhost:3001/audit/findAllComments`)
    //         .then(res => setComments(res.data))
    //         .catch(() => setComments([]));
    // }, [selectedChapter]);

    // --- Add comment via microservice, use real user as author ---
    const handleAddComment = async () => {
        if (newCommentText.trim() === '') return;
        const relatedTo = `chapter-${selectedChapter.chapterNum}`;
        try {
            const res = await axios.post<CommentItem>('http://localhost:3001/iso-standards/createComment', {
                text: newCommentText.trim(),
                author: currentUser?.fullName,
                relatedTo,
            });
            setComments(prev => [...prev, res.data]);
            setNewCommentText('');
        } catch (e) {
            // Optionally show error
        }
    };

    // --- Delete comment via microservice ---
    const handleDeleteComment = async (id: string) => {
        try {
            await axios.delete(`http://localhost:3001/iso-standards/removeComment/${id}`);
            setComments(prev => prev.filter(c => c.id !== id));
        } catch (e) {
            // Optionally show error
        }
    };

    // --- Update comment via microservice ---
    const handleUpdateComment = async (id: string, text: string) => {
        try {
            await axios.put(`http://localhost:3001/iso-standards/updateComment/${id}`, { text });
            setComments(prev => prev.map(c => c.id === id ? { ...c, text } : c));
        } catch (e) {
            // Optionally show error
        }
    };

    // --- Handlers for Actions List ---
    const handleAddAction = () => {
        if (newActionText.trim() === '') return;
        setActions(prev => [...prev, { id: Date.now(), text: newActionText.trim(), isCompleted: false }]);
        setNewActionText('');
    };
    const handleDeleteAction = (id: number) => setActions(prev => prev.filter(a => a.id !== id));
    const handleToggleAction = (id: number) => setActions(prev => prev.map(a => a.id === id ? { ...a, isCompleted: !a.isCompleted } : a));
    const handleUpdateAction = (id: number, text: string) => setActions(prev => prev.map(a => a.id === id ? { ...a, text } : a));


    const handleSaveAsPdf = async () => {
        // This log will confirm the value right before sending
        console.log(`Sending to backend with standardName: "${standardName}"`);

        if (!standardName || standardName === 'N/A') {
            alert("Error: Standard Name is missing. Cannot generate report.");
            return;
        }

        setIsGeneratingPdf(true);
        try {
            const reportData = { chapterCompliance, comments, actions , standardName, nonConformityPercentage };
            await axios.post('http://localhost:3001/reports/non-conformity', {
                reportData,
                standardName, // This variable must have a value
            });

            // --- Increment reports generated count for today in localStorage ---
            const today = new Date().toISOString().slice(0, 10);
            const activity = JSON.parse(localStorage.getItem("activity") || "{}");
            activity[today] = activity[today] || { access: 0, reports: 0 };
            activity[today].reports += 1;
            localStorage.setItem("activity", JSON.stringify(activity));

            alert('Success! Non-Conformity report generation has been queued.');
        } catch(error) {
            console.error("Failed to start PDF generation:", error);
            alert('Error: Could not start report generation. Check the console for details.');
        } finally {
            setIsGeneratingPdf(false);
        }
    }

    const baseRadarOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { r: { angleLines: { color: 'rgba(255, 255, 255, 0.2)' }, grid: { color: 'rgba(255, 255, 255, 0.2)' }, pointLabels: { color: '#ffffff', font: { size: 12, family: "'Inter', sans-serif" } }, ticks: { display: false, backdropColor: 'transparent' }, min: 0, max: 100 } } };
    const overallRadarData = { labels: chapterCompliance.map((c: any) => `Chap. ${c.chapterNum}`), datasets: [{ label: 'Compliance', data: chapterCompliance.map((c: any) => c.percentage), backgroundColor: 'rgba(167, 139, 250, 0.2)', borderColor: 'rgba(196, 181, 253, 1)', pointBackgroundColor: 'rgba(196, 181, 253, 1)', pointBorderColor: '#fff', pointHoverBackgroundColor: '#fff', pointHoverBorderColor: 'rgba(196, 181, 253, 1)', borderWidth: 2 }] };
    const overallRadarOptions = { ...baseRadarOptions, plugins: { ...baseRadarOptions.plugins, tooltip: { backgroundColor: 'rgba(30, 27, 42, 0.9)', titleFont: { size: 14, weight: 'bold' }, bodyFont: { size: 12 }, padding: 12, cornerRadius: 8, callbacks: { label: (c: any) => `Compliance: ${c.raw}%`, title: (c: any) => chapterCompliance[c[0].dataIndex].chapter } } } };
    const articleRadarData = { labels: selectedChapter.articles?.map((a: any) => `Art. ${a.articleNum}`) ?? [], datasets: [{ label: 'Compliance', data: selectedChapter.articles?.map((a: any) => a.percentage) ?? [], backgroundColor: 'rgba(59, 130, 246, 0.2)', borderColor: 'rgba(96, 165, 250, 1)', pointBackgroundColor: 'rgba(96, 165, 250, 1)', pointBorderColor: '#fff', pointHoverBackgroundColor: '#fff', pointHoverBorderColor: 'rgba(96, 165, 250, 1)', borderWidth: 2 }] };
    const articleRadarOptions = { ...baseRadarOptions, plugins: { ...baseRadarOptions.plugins, tooltip: { backgroundColor: 'rgba(15, 23, 42, 0.9)', titleFont: { size: 14, weight: 'bold' }, bodyFont: { size: 12 }, padding: 12, cornerRadius: 8, callbacks: { label: (c: any) => `Compliance: ${c.raw}%`, title: (c: any) => { const a = selectedChapter.articles?.[c[0].dataIndex]; return a ? `Art. ${a.articleNum}: ${a.articleName}` : '' } } } } };

    return (
        <div className="relative bg-white/20 dark:bg-gray-800/20 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/20 dark:border-gray-700/50 min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">
            <aside className="w-full lg:w-1/3 xl:w-1/4 bg-white/40 dark:bg-black/20 p-4 lg:p-6 border-b lg:border-b-0 lg:border-r border-white/20 dark:border-gray-700/50 flex flex-col">
                <button onClick={() => navigate(`/compliance/${standardId}`, { state: { standardId, standardName } })} className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-4 transition-colors"><ChevronLeftIcon /> Back to Checklist</button>
                <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">Select a Chapter</h2>
                <div className="space-y-2 flex-grow overflow-y-auto pr-2">
                    {chapterCompliance.map((chapter: ChapterNonConformity, index: number) => (
                        <motion.button key={chapter.chapterNum} onClick={() => setSelectedChapterIndex(index)} className="w-full text-left p-3 rounded-lg transition-colors duration-200 group" whileHover={{ scale: 1.02 }} animate={selectedChapterIndex === index ? "selected" : "unselected"} variants={{ selected: { background: 'linear-gradient(to right, #3b82f6, #06b6d4)', color: 'white', scale: 1.03, boxShadow: '0 4px 14px 0 rgba(59, 130, 246, 0.3)' }, unselected: { background: 'transparent' } }}>
                            <p className="font-semibold">{`Chap. ${chapter.chapterNum}: ${chapter.chapter}`}</p>
                            <div className="flex items-center gap-2 mt-1"><div className="w-full bg-blue-200/50 dark:bg-gray-700/50 rounded-full h-1.5"><div className={`h-1.5 rounded-full ${selectedChapterIndex === index ? 'bg-white' : 'bg-blue-500'}`} style={{ width: `${chapter.percentage}%` }}></div></div><span className={`text-xs font-mono ${selectedChapterIndex === index ? 'text-blue-100' : 'text-gray-500 dark:text-gray-400'}`}>{chapter.percentage}%</span></div>
                        </motion.button>
                    ))}
                </div>
            </aside>
            <main className="w-full lg:w-2/3 xl:w-3/4 p-6 md:p-10 flex flex-col space-y-10 overflow-y-auto">
                <div className="bg-gradient-to-br from-gray-800 to-slate-900 rounded-2xl p-6 text-white shadow-xl">
                    <h2 className="text-2xl font-bold mb-1">Overall Compliance Radar</h2>
                    <p className="text-gray-400 mb-4">Click a point on the chart to select a chapter.</p>
                    <div className="w-full h-96 cursor-pointer"><ResponsiveRadar data={overallRadarData} options={overallRadarOptions} onClick={handleChartClick}/></div>
                </div>
                <AnimatePresence mode="wait">
                    <motion.div key={selectedChapter.chapterNum} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4, ease: "easeInOut" }}>
                        <div className="mb-8"><h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent mb-1">{selectedChapter.chapter}</h1><p className="text-gray-600 dark:text-gray-400">Detailed Article Compliance & Corrective Actions</p></div>
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-10">
                            <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl p-8 flex flex-col justify-between items-center text-white shadow-xl min-h-[450px]">
                                <p className="font-semibold opacity-80 mb-2">Chapter Compliance Rate</p>
                                <CircularProgress percentage={selectedChapter.percentage} />
                                <div className="w-full h-64 mt-4"><ResponsiveRadar data={articleRadarData} options={articleRadarOptions} /></div>
                            </div>
                            <div className="space-y-8">
                                
                                <div className="space-y-8">
                                <ActionableList
                                    title="Comments & Observations"
                                    icon={<DocumentTextIcon />}
                                    items={comments}
                                    newItemText={newCommentText}
                                    setNewItemText={setNewCommentText}
                                    onAddItem={handleAddComment}
                                    onDeleteItem={handleDeleteComment}
                                    onUpdateItem={handleUpdateComment}
                                    placeholder="Add a new observation..."
                                />
                                <ActionableList
                                    title="Corrective Action Plan"
                                    icon={<PencilIcon />}
                                    items={actions}
                                    newItemText={newActionText}
                                    setNewItemText={setNewActionText}
                                    onAddItem={handleAddAction}
                                    onDeleteItem={handleDeleteAction}
                                    onToggleItem={handleToggleAction}
                                    onUpdateItem={handleUpdateAction}
                                    placeholder="Add a new corrective action..."
                                />
                                <motion.button onClick={handleSaveAsPdf} disabled={isGeneratingPdf} whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="w-full mt-4 bg-gradient-to-r from-red-500 to-orange-500 text-white font-bold py-3 px-4 rounded-lg shadow-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-wait">
                                    <PdfIcon/>{isGeneratingPdf ? 'Generating PDF...' : 'Save Report as PDF'}
                                </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
};

export default NonConformityReport;