import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { BookCheck, Users, CalendarDays, FileText, AlertTriangle, Loader2 } from 'lucide-react';
import Chatbot from '../../components/Chatbot';

const API_BASE_URL = 'http://localhost:3001';

// --- Type Interfaces ---
interface ISOStandard { _id: string; name: string; description: string; version: string; category: string; requirements: string[]; }
interface Chapter { _id: string; num: number; name: string; isoStandard: string; }
interface Article { _id: string; num: number; name: string; chapter: string | { _id: string }; }
interface Question { _id: string; number: number; qst: string; evaluation: string; observation?: any; note: number; article: string | { _id: string }; }

// Reusable UI Components
const Card = ({ children, className = '' }) => (
  <div className={`bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ title, value, icon, isLoading, error }) => (
  <Card>
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-medium text-gray-500 dark:text-white">{title}</h3>
      {icon}
    </div>
    <div className="mt-4 h-16 flex items-center">
      {error ? <p className="text-red-500 text-sm" title={error}>{error.split(':')[0]}</p> :
        isLoading ? <Loader2 className="w-8 h-8 text-gray-400 animate-spin" /> :
          <p className="text-4xl font-bold text-gray-800 dark:text-white">{value}</p>
      }
    </div>
  </Card>
);

const ChartLoader = () => (
  <div className="flex items-center justify-center h-full">
    <Loader2 className="w-10 h-10 text-blue-500 animate-spin" />
  </div>
);

const ChartError = ({ message }) => (
  <div className="flex flex-col items-center justify-center h-full text-red-500">
    <AlertTriangle className="w-10 h-10 mb-2" />
    <p className="font-semibold">Could not load chart data</p>
    <p className="text-sm">{message}</p>
  </div>
);

export default function HomePage() {
  // Read token and role from localStorage
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');

  const [summaryStats, setSummaryStats] = useState({
    audits: 0,
    users: '...',
    events: '...',
    standards: '...'
  });
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState(null);

  const [dailyActivity, setDailyActivity] = useState([]);
  const [chapterCompliance, setChapterCompliance] = useState<{ name: string; compliance: number }[]>([]);
  const [articleCompliance, setArticleCompliance] = useState<{ name: string; value: number }[]>([]);
  const [chartsLoading, setChartsLoading] = useState(true);

  // New state for ISO compliance charts
  const [isoStandards, setIsoStandards] = useState<ISOStandard[]>([]);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [selectedStandardId, setSelectedStandardId] = useState<string>('');
  const [selectedChapterId, setSelectedChapterId] = useState<string>('');
  const [isoComplianceData, setIsoComplianceData] = useState<any[]>([]);
  const [chapterArticleComplianceData, setChapterArticleComplianceData] = useState<any[]>([]);
  const [complianceLoading, setComplianceLoading] = useState(true);
  const [complianceError, setComplianceError] = useState<string | null>(null);

  const PIE_CHART_COLORS = ['#4ade80', '#f87171', '#fbbf24'];
  const ISO_CHART_COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  // Calculate note based on evaluation status
  const calculateNote = (evaluation: string): number => {
    switch (evaluation) {
      case 'NON_COMPLIANT': return 0;
      case 'PARTIALLY_COMPLIANT': return 50;
      case 'MOSTLY_COMPLIANT': return 75;
      case 'FULLY_COMPLIANT': return 100;
      case 'NON_APPLICABLE': return 0;
      default: return 0;
    }
  };

  // Fetch compliance data for all ISO standards
  const fetchComplianceData = async () => {
    setComplianceLoading(true);
    setComplianceError(null);
    const cacheKey = 'compliance:home';

    try {
      // Check cache
      const cachedData = localStorage.getItem(cacheKey);
      if (cachedData) {
        const { standards, chapters, articles, questions } = JSON.parse(cachedData);
        setIsoStandards(standards);
        setChapters(chapters);
        setSelectedStandardId(standards[0]?._id || '');
        computeComplianceData(standards, chapters, articles, questions);
        setComplianceLoading(false);
        return;
      }

      // Fetch all standards
      const standardsResponse = await fetch(`${API_BASE_URL}/iso-standards`);
      if (!standardsResponse.ok) throw new Error('Failed to fetch standards');
      const standards = await standardsResponse.json();
      setIsoStandards(standards);
      setSelectedStandardId(standards[0]?._id || '');

      // Fetch chapters, articles, and questions for all standards
      const chaptersPromises = standards.map(s => fetch(`${API_BASE_URL}/iso-standards/chapters/isoStandard/${s._id}`));
      const chaptersResponses = await Promise.all(chaptersPromises);
      const allChapters = (await Promise.all(chaptersResponses.map(r => r.json()))).flat();
      setChapters(allChapters);

      const articlesPromises = allChapters.map(c => fetch(`${API_BASE_URL}/iso-standards/findArticleByChapter/${c._id}`));
      const articlesResponses = await Promise.all(articlesPromises);
      const allArticles = (await Promise.all(articlesResponses.map(r => r.json()))).flat();

      const questionsPromises = allArticles.map(a => fetch(`${API_BASE_URL}/iso-standards/findQuestionsByArticle/${a._id}`));
      const questionsResponses = await Promise.all(questionsPromises);
      const allQuestions = (await Promise.all(questionsResponses.map(r => r.json()))).flat().map(q => ({
        ...q,
        note: calculateNote(q.evaluation || 'NON_COMPLIANT'),
        evaluation: q.evaluation || 'NON_COMPLIANT'
      }));

      // Cache data
      localStorage.setItem(cacheKey, JSON.stringify({
        standards,
        chapters: allChapters,
        articles: allArticles,
        questions: allQuestions
      }));

      computeComplianceData(standards, allChapters, allArticles, allQuestions);
    } catch (err: any) {
      setComplianceError(`Failed to load compliance data: ${err.message}`);
      console.error('Error fetching compliance data:', err);
    } finally {
      setComplianceLoading(false);
    }
  };

  // Compute compliance data for charts
  const computeComplianceData = (standards: ISOStandard[], chapters: Chapter[], articles: Article[], questions: Question[]) => {
    // ISO by Chapters
    const isoCompliance = standards.map(standard => {
      const standardChapters = chapters.filter(ch => ch.isoStandard === standard._id);
      return {
        standardName: standard.name,
        chapters: standardChapters.map(chapter => {
          const chapterArticles = articles.filter(a => (typeof a.chapter === 'string' ? a.chapter : a.chapter._id) === chapter._id);
          const chapterQuestions = chapterArticles.flatMap(a => questions.filter(q => (typeof q.article === 'string' ? q.article : q.article._id) === a._id));
          const compliance = chapterQuestions.length > 0
            ? Math.round(chapterQuestions.reduce((sum, q) => sum + q.note, 0) / chapterQuestions.length)
            : 0;
          return {
            name: `Ch. ${chapter.num}`,
            [standard.name]: compliance
          };
        })
      };
    });

    // Merge chapter data for all standards
    const mergedIsoCompliance = isoCompliance.reduce((acc, curr) => {
      curr.chapters.forEach(ch => {
        const existing = acc.find(a => a.name === ch.name);
        if (existing) {
          Object.assign(existing, ch);
        } else {
          acc.push(ch);
        }
      });
      return acc;
    }, []);

    setIsoComplianceData(mergedIsoCompliance);

    // Chapter by Articles (for selected standard and chapter)
    if (selectedStandardId && selectedChapterId) {
      const selectedChapter = chapters.find(ch => ch._id === selectedChapterId && ch.isoStandard === selectedStandardId);
      if (selectedChapter) {
        const chapterArticles = articles.filter(a => (typeof a.chapter === 'string' ? a.chapter : a.chapter._id) === selectedChapter._id);
        const articleCompliance = chapterArticles.map(article => {
          const articleQuestions = questions.filter(q => (typeof q.article === 'string' ? q.article : q.article._id) === article._id);
          const compliance = articleQuestions.length > 0
            ? Math.round(articleQuestions.reduce((sum, q) => sum + q.note, 0) / articleQuestions.length)
            : 0;
          return {
            name: `Art. ${article.num}`,
            compliance
          };
        });
        setChapterArticleComplianceData(articleCompliance);
      }
    } else if (selectedStandardId) {
      // Default to first chapter of selected standard
      const standardChapters = chapters.filter(ch => ch.isoStandard === selectedStandardId);
      if (standardChapters.length > 0) {
        setSelectedChapterId(standardChapters[0]._id);
      }
    }
  };

  useEffect(() => {
    // Get audit count from localStorage
    const getAuditCount = () => {
      const count = localStorage.getItem('auditCount');
      return count ? parseInt(count, 10) : 0;
    };

    const calculateStats = async () => {
      setSummaryLoading(true);
      setSummaryError(null);

      try {
        const auditsCount = getAuditCount();
        const usersPromise = fetch(`${API_BASE_URL}/users/count`).then(async res => {
          if (!res.ok) throw new Error(`Failed to fetch user count: ${res.statusText}`);
          const data = await res.json();
          return data.totalUsers;
        });
        const standardsPromise = fetch(`${API_BASE_URL}/iso-standards`).then(res => res.json());
        const eventsPromise = fetch(`${API_BASE_URL}/event`).then(res => res.json());

        let users, standards, events;
        try {
          [users, standards, events] = await Promise.all([usersPromise, standardsPromise, eventsPromise]);
        } catch (err) {
          users = '!';
          try {
            [standards, events] = await Promise.all([standardsPromise, eventsPromise]);
          } catch {
            standards = { length: '!' };
            events = { length: '!' };
          }
        }

        setSummaryStats({
          audits: auditsCount,
          users: users ?? '!',
          events: events.length ?? '!',
          standards: standards.length ?? '!',
        });
      } catch (e: any) {
        setSummaryError(e.message);
        console.error("Failed to calculate summary stats:", e);
        setSummaryStats(prev => ({
          ...prev,
          audits: getAuditCount(),
          users: '!',
          events: '!',
          standards: '!'
        }));
      } finally {
        setSummaryLoading(false);
      }
    };

    const loadChartData = () => {
      setChartsLoading(true);
      const activity = JSON.parse(localStorage.getItem("activity") || "{}");
      const days = [];
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const key = d.toISOString().slice(0, 10);
        const entry = activity[key] || { access: 0, reports: 0 };
        days.push({
          name: dayNames[d.getDay()],
          access: entry.access,
          reports: entry.reports,
        });
      }
      setDailyActivity(days);

      let latestCompliance = null;
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && key.startsWith("compliance:")) {
          const data = JSON.parse(localStorage.getItem(key) || "{}");
          if (data && Array.isArray(data.chapters)) {
            latestCompliance = data;
            break;
          }
        }
      }
      if (latestCompliance && Array.isArray(latestCompliance.chapters)) {
        const { chapters, articles, questions } = latestCompliance;
        const getQuestionsForArticle = (articleId) =>
          questions.filter(q =>
            (typeof q.article === 'string' ? q.article : q.article?._id) === articleId
          );
        const chapterComplianceData = chapters.map(chapter => {
          const chapterArticles = articles.filter(a =>
            (typeof a.chapter === 'string' ? a.chapter : a.chapter._id) === chapter._id
          );
          const chapterQuestions = chapterArticles.flatMap(article => getQuestionsForArticle(article._id));
          const compliancePercentage = chapterQuestions.length > 0
            ? Math.round(chapterQuestions.reduce((sum, q) => sum + q.note, 0) / chapterQuestions.length)
            : 0;
          return {
            name: `Chap. ${chapter.num}: ${chapter.name}`,
            compliance: compliancePercentage,
          };
        });
        setChapterCompliance(chapterComplianceData);
      } else {
        setChapterCompliance([
          { name: 'Chap. A', compliance: 85 },
          { name: 'Chap. B', compliance: 92 },
          { name: 'Chap. C', compliance: 78 },
          { name: 'Chap. D', compliance: 65 },
          { name: 'Chap. E', compliance: 95 },
          { name: 'Chap. F', compliance: 88 },
        ]);
      }

      setArticleCompliance([
        { name: 'Compliant', value: 750 },
        { name: 'Non-Compliant', value: 150 },
        { name: 'In Progress', value: 100 },
      ]);
      setChartsLoading(false);
    };

    calculateStats();
    loadChartData();
    fetchComplianceData();

    const handleStorageChange = () => {
      const newCount = localStorage.getItem('auditCount');
      if (newCount) {
        setSummaryStats(prev => ({
          ...prev,
          audits: parseInt(newCount, 10)
        }));
      }
      loadChartData();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Update chapter article compliance when selections change
  useEffect(() => {
    if (selectedStandardId) {
      const cachedData = localStorage.getItem('compliance:home');
      if (cachedData) {
        const { standards, chapters, articles, questions } = JSON.parse(cachedData);
        computeComplianceData(standards, chapters, articles, questions);
      }
    }
  }, [selectedStandardId, selectedChapterId]);

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-800 dark:text-white">Compliance Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-2">
          Real-time compliance metrics and statistics
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Audits"
          value={summaryStats.audits}
          icon={<BookCheck className="w-8 h-8 text-blue-500" />}
          isLoading={summaryLoading}
          error={summaryError}
        />
        <StatCard
          title="Active Users"
          value={summaryStats.users}
          icon={<Users className="w-8 h-8 text-indigo-500" />}
          isLoading={summaryLoading}
          error={summaryError}
        />
        <StatCard
          title="Programmed Events"
          value={summaryStats.events}
          icon={<CalendarDays className="w-8 h-8 text-green-500" />}
          isLoading={summaryLoading}
          error={summaryError}
        />
        <StatCard
          title="Active Standards"
          value={summaryStats.standards}
          icon={<FileText className="w-8 h-8 text-orange-500" />}
          isLoading={summaryLoading}
          error={summaryError}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <Card>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">ISO Standards Compliance by Chapters</h3>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Select ISO Standard</label>
            <select
              value={selectedStandardId}
              onChange={e => setSelectedStandardId(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-lg text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:ring-2 focus:ring-blue-500"
            >
              {isoStandards.length > 0 ? (
                isoStandards.map(standard => (
                  <option key={standard._id} value={standard._id}>{standard.name}</option>
                ))
              ) : (
                <option value="">No standards available</option>
              )}
            </select>
          </div>
          <div className="w-full h-80">
            {complianceLoading ? <ChartLoader /> : complianceError ? <ChartError message={complianceError} /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={isoComplianceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} unit="%" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)', borderRadius: '0.75rem' }} />
                  <Legend />
                  {isoStandards.map((standard, index) => (
                    <Bar
                      key={standard._id}
                      dataKey={standard.name}
                      fill={ISO_CHART_COLORS[index % ISO_CHART_COLORS.length]}
                      barSize={20}
                      radius={[10, 10, 0, 0]}
                    />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Chapter Compliance by Articles</h3>
          <div className="mb-4 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Select ISO Standard</label>
              <select
                value={selectedStandardId}
                onChange={e => {
                  setSelectedStandardId(e.target.value);
                  setSelectedChapterId('');
                }}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:ring-2 focus:ring-blue-500"
              >
                {isoStandards.length > 0 ? (
                  isoStandards.map(standard => (
                    <option key={standard._id} value={standard._id}>{standard.name}</option>
                  ))
                ) : (
                  <option value="">No standards available</option>
                )}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">Select Chapter</label>
              <select
                value={selectedChapterId}
                onChange={e => setSelectedChapterId(e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-lg text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:ring-2 focus:ring-blue-500"
              >
                {chapters.filter(ch => ch.isoStandard === selectedStandardId).length > 0 ? (
                  chapters
                    .filter(ch => ch.isoStandard === selectedStandardId)
                    .map(chapter => (
                      <option key={chapter._id} value={chapter._id}>Ch. {chapter.num}: {chapter.name}</option>
                    ))
                ) : (
                  <option value="">No chapters available</option>
                )}
              </select>
            </div>
          </div>
          <div className="w-full h-80">
            {complianceLoading || !selectedChapterId ? <ChartLoader /> : complianceError ? <ChartError message={complianceError} /> : (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chapterArticleComplianceData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} domain={[0, 100]} unit="%" />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)', borderRadius: '0.75rem' }} />
                  <Legend />
                  <Bar
                    dataKey="compliance"
                    fill="#06b6d4"
                    barSize={20}
                    radius={[10, 10, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Daily Activity</h3>
          <div className="w-full h-80">
            {chartsLoading ? <ChartLoader /> : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyActivity} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} vertical={false} />
                  <XAxis dataKey="name" tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'currentColor', fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)', borderRadius: '0.75rem' }} />
                  <Legend />
                  <Line type="monotone" dataKey="access" stroke="#3b82f6" strokeWidth={3} name="App Access" dot label={{ position: 'top', fill: '#3b82f6', fontWeight: 600 }} />
                  <Line type="monotone" dataKey="reports" stroke="#22c55e" strokeWidth={3} name="Reports Generated" dot label={{ position: 'top', fill: '#22c55e', fontWeight: 600 }} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

      

        <Card>
          <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Compliance Status</h3>
          <div className="w-full h-80 flex items-center justify-center">
            {chartsLoading ? <ChartLoader /> : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={articleCompliance}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius="80%"
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    label={({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
                      const radius = innerRadius + (outerRadius - innerRadius) * 1.2;
                      const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                      const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                      return (
                        <text
                          x={x}
                          y={y}
                          fill="currentColor"
                          textAnchor={x > cx ? 'start' : 'end'}
                          dominantBaseline="central"
                          className="text-xs font-medium"
                        >
                          {`${(percent * 100).toFixed(0)}%`}
                        </text>
                      );
                    }}
                  >
                    {articleCompliance.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={PIE_CHART_COLORS[index % PIE_CHART_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(5px)', borderRadius: '0.75rem' }} />
                  <Legend iconType="circle" formatter={(value) => <span className="text-gray-600 dark:text-gray-300 ml-2">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>
      <Chatbot/>
    </div>

  );
}