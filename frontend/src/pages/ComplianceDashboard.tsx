import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { EvaluationStatus } from '../types/compliance';
import Chatbot from '../components/Chatbot';

// --- Type Interfaces ---
interface ISOStandard {
  _id: string;
  name: string;
  description: string;
  version: string;
  category: string;
  requirements: string[];
}
interface Chapter {
  _id: string;
  num: number;
  name: string;
  isoStandard: string;
}
interface Article {
  _id: string;
  num: number;
  name: string;
  chapter: string | { _id: string };
}
interface Question {
  _id: string;
  number: number;
  qst: string;
  evaluation: EvaluationStatus;
  observation?: string;
  note: number;
  article: string | { _id: string };
}

// --- Reusable UI & Icon Components ---
const RadialProgressBar: React.FC<{
  percentage: number;
  size?: number;
  strokeWidth?: number;
}> = ({ percentage, size = 120, strokeWidth = 10 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const getColor = (p: number) => {
    if (p < 45) return '#ef4444'; // Red
    if (p < 75) return '#f59e0b'; // Amber
    if (p < 100) return '#3b82f6'; // Blue
    return '#10b981'; // Green
  };
  const color = getColor(percentage);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg
        className="absolute inset-0"
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
      >
        <circle
          className="text-gray-200 dark:text-gray-700"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <motion.circle
          className="transform -rotate-90 origin-center"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          fill="transparent"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-bold text-gray-800 dark:text-white">
          {Math.round(percentage)}%
        </span>
      </div>
    </div>
  );
};
const RefreshIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M4 4v5h5m11 6v5h-5m6-1V5a9 9 0 00-9-9h-1a9 9 0 00-9 9v1m18 0a9 9 0 01-9 9h-1a9 9 0 01-9-9v-1"
    />
  </svg>
);
const ReportIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    ></path>
  </svg>
);
const SaveIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
    ></path>
  </svg>
);
const ChevronLeftIcon = () => (
  <svg
    className="h-5 w-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M15 19l-7-7 7-7"
    />
  </svg>
);
const PdfIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
    ></path>
  </svg>
);

// --- Main Dashboard Component ---

const ComplianceDashboard: React.FC = () => {
  // --- State and Logic ---
  const { state } = useLocation();
  const navigate = useNavigate();
  const standardId = state?.standardId as string | undefined;
  const [standard, setStandard] = useState<ISOStandard | null>(null);
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [articles, setArticles] = useState<Article[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState<boolean>(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [expandedChapters, setExpandedChapters] = useState<Set<string>>(() => {
    const saved = localStorage.getItem(`expandedChapters:${standardId}`);
    return saved ? new Set(JSON.parse(saved)) : new Set<string>();
  });
  const [modifiedQuestions, setModifiedQuestions] = useState<
    Map<string, Partial<Question>>
  >(new Map());
  const abortControllerRef = useRef<AbortController | null>(null);
  const cacheKey = `compliance:${standardId}`;
  const expandedChaptersKey = `expandedChapters:${standardId}`;
  const [auditCount, setAuditCount] = useState<number>(() => {
    const savedCount = localStorage.getItem('auditCount');
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  useEffect(() => {
    localStorage.setItem(
      expandedChaptersKey,
      JSON.stringify(Array.from(expandedChapters)),
    );
  }, [expandedChapters, expandedChaptersKey]);

  const calculateNote = (evaluation: EvaluationStatus): number => {
    switch (evaluation) {
      case EvaluationStatus.NON_COMPLIANT:
        return 0;
      case EvaluationStatus.PARTIALLY_COMPLIANT:
        return 45;
      case EvaluationStatus.MOSTLY_COMPLIANT:
        return 75;
      case EvaluationStatus.FULLY_COMPLIANT:
        return 100;
      case EvaluationStatus.NON_APPLICABLE:
        return 0;
      default:
        return 0;
    }
  };

  const fetchAllData = async (forceRefresh: boolean = false) => {
    if (!standardId) {
      setError('No standard ID provided');
      setLoading(false);
      return;
    }
    abortControllerRef.current?.abort();
    abortControllerRef.current = new AbortController();
    const { signal } = abortControllerRef.current;
    try {
      setLoading(true);
      setError(null);
      if (!forceRefresh) {
        const cachedData = localStorage.getItem(cacheKey);
        if (cachedData) {
          const { standard, chapters, articles, questions } =
            JSON.parse(cachedData);
          setStandard(standard);
          setChapters(chapters);
          setArticles(articles);
          setQuestions(questions);
          setLoading(false);
          return;
        }
      }
      const standardResponse = await axios.get(
        `http://localhost:3001/iso-standards/${standardId}`,
        { signal },
      );
      setStandard(standardResponse.data);
      const chaptersResponse = await axios.get(
        `http://localhost:3001/iso-standards/chapters/isoStandard/${standardResponse.data._id}`,
        { signal },
      );
      setChapters(chaptersResponse.data);
      const articlesPromises = chaptersResponse.data.map((c: Chapter) =>
        axios.get(
          `http://localhost:3001/iso-standards/findArticleByChapter/${c._id}`,
          { signal },
        ),
      );
      const articlesResponses = await Promise.all(articlesPromises);
      const allArticles = articlesResponses.flatMap((res) => res.data);
      setArticles(allArticles);
      const questionsPromises = allArticles.map((a: Article) =>
        axios.get(
          `http://localhost:3001/iso-standards/findQuestionsByArticle/${a._id}`,
          { signal },
        ),
      );
      const questionsResponses = await Promise.all(questionsPromises);
      const allQuestions = questionsResponses
        .flatMap((res) => res.data)
        .map((q: Question) => ({
          ...q,
          note: calculateNote(q.evaluation || EvaluationStatus.NON_COMPLIANT),
          evaluation: q.evaluation || EvaluationStatus.NON_COMPLIANT,
        }));
      setQuestions(allQuestions);
      localStorage.setItem(
        cacheKey,
        JSON.stringify({
          standard: standardResponse.data,
          chapters: chaptersResponse.data,
          articles: allArticles,
          questions: allQuestions,
        }),
      );
    } catch (err: any) {
      if (err.name !== 'AbortError')
        setError('Failed to load compliance data. Please try again.');
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
    return () => {
      abortControllerRef.current?.abort();
    };
  }, [standardId]);

  const calculateOverallCompliance = (): number => {
    if (!questions || questions.length === 0) return 0;
    const applicableQuestions = questions.filter(
      (q) => q.evaluation !== EvaluationStatus.NON_APPLICABLE,
    );
    if (applicableQuestions.length === 0) return 100;
    const total = applicableQuestions.reduce((sum, q) => sum + q.note, 0);
    return Math.round(total / applicableQuestions.length);
  };

  const updateQuestionLocally = (
    questionId: string,
    field: keyof Question,
    value: any,
  ) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q._id !== questionId) return q;
        const updatedQuestion = { ...q };
        if (field === 'evaluation') {
          updatedQuestion.evaluation = value as EvaluationStatus;
          updatedQuestion.note = calculateNote(updatedQuestion.evaluation);
        } else {
          (updatedQuestion as any)[field] = value;
        }
        return updatedQuestion;
      }),
    );
    setModifiedQuestions((prev) => {
      const newMap = new Map(prev);
      const existing = newMap.get(questionId) || {};
      newMap.set(questionId, { ...existing, [field]: value });
      return newMap;
    });
  };

  const saveQuestions = async () => {
    if (modifiedQuestions.size === 0) {
      setError('No changes to save');
      return;
    }
    setSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const updates = Array.from(modifiedQuestions.entries()).map(
        ([id, data]) => ({
          id,
          updateQuestionDto: {
            evaluation: data.evaluation,
            observation: data.observation,
          },
        }),
      );

      const responses = await Promise.all(
        updates.map((update) =>
          axios.put(
            `http://localhost:3001/iso-standards/updateQuestion/${update.id}`,
            update.updateQuestionDto,
          ),
        ),
      );

      const updatedQuestions = responses.map((res) => res.data);
      setQuestions((prev) =>
        prev.map((q) => {
          const updated = updatedQuestions.find((uq) => uq._id === q._id);
          return updated
            ? {
                ...updated,
                note: calculateNote(updated.evaluation),
              }
            : q;
        }),
      );

      const cachedData = localStorage.getItem(cacheKey);
      if (cachedData) {
        const parsed = JSON.parse(cachedData);
        localStorage.setItem(
          cacheKey,
          JSON.stringify({
            ...parsed,
            questions: parsed.questions.map((q: Question) => {
              const updated = updatedQuestions.find((uq) => uq._id === q._id);
              return updated
                ? {
                    ...updated,
                    note: calculateNote(updated.evaluation),
                  }
                : q;
            }),
          }),
        );
      }

      setSuccess('Changes saved successfully!');
      setModifiedQuestions(new Map());
    } catch (err: any) {
      setError(
        `Failed to save changes: ${err.response?.data?.message || err.message}`,
      );
      fetchAllData(true);
    } finally {
      setSaving(false);
    }
  };

  const getQuestionsForArticle = (articleId: string): Question[] =>
    questions.filter(
      (q) =>
        (typeof q.article === 'string' ? q.article : q.article?._id) ===
        articleId,
    );

  const handleRefreshData = () => {
    localStorage.removeItem(cacheKey);
    fetchAllData(true);
  };

  const generateComplianceData = () => {
    const chapterCompliance = chapters.map((chapter) => {
      const chapterArticles = articles.filter(
        (a) =>
          (typeof a.chapter === 'string' ? a.chapter : a.chapter._id) ===
          chapter._id,
      );
      const chapterQuestions = chapterArticles.flatMap((article) =>
        getQuestionsForArticle(article._id),
      );
      const compliancePercentage =
        chapterQuestions.length > 0
          ? Math.round(
              chapterQuestions.reduce((sum, q) => sum + q.note, 0) /
                chapterQuestions.length,
            )
          : 0;
      const articleCompliance = chapterArticles.map((article) => {
        const articleQuestions = getQuestionsForArticle(article._id);
        const articleCompliancePercentage =
          articleQuestions.length > 0
            ? Math.round(
                articleQuestions.reduce((sum, q) => sum + q.note, 0) /
                  articleQuestions.length,
              )
            : 0;
        return {
          articleNum: article.num,
          articleName: article.name,
          percentage: articleCompliancePercentage,
          totalQuestions: articleQuestions.length,
        };
      });
      return {
        chapter: chapter.name,
        chapterNum: chapter.num,
        percentage: compliancePercentage,
        totalQuestions: chapterQuestions.length,
        articles: articleCompliance,
      };
    });
    const statusCounts = Object.values(EvaluationStatus).reduce(
      (acc, status) => ({ ...acc, [status]: 0 }),
      {} as Record<EvaluationStatus, number>,
    );
    questions.forEach((q) => {
      if (statusCounts[q.evaluation] !== undefined)
        statusCounts[q.evaluation]++;
    });
    return { chapterCompliance, statusCounts };
  };

  const handleReportClick = () => {
    const { chapterCompliance, statusCounts } = generateComplianceData();
    navigate(`/report/${standardId}`, {
      state: {
        chapterCompliance,
        statusCounts,
        standardName: standard?.name,
        standardId: standard?._id,
      },
    });
  };

  const toggleChapter = (chapterId: string) => {
    setExpandedChapters((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(chapterId)) newSet.delete(chapterId);
      else newSet.add(chapterId);
      return newSet;
    });
  };

  const handleBackClick = () => navigate(`/standards/${standardId}`);

  const getStatusColor = (note: number): string => {
    if (note < 45)
      return 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300';
    if (note < 75)
      return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300';
    if (note < 100)
      return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300';
    return 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300';
  };

  const renderProgressBar = (percentage: number) => {
    const getColor = (p: number) => {
      if (p < 45) return '#ef4444';
      if (p < 75) return '#f59e0b';
      if (p < 100) return '#3b82f6';
      return '#10b981';
    };
    return (
      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 overflow-hidden shadow-inner">
        <div
          className="h-full rounded-full transition-all duration-500 ease-out"
          style={{
            width: `${percentage}%`,
            backgroundColor: getColor(percentage),
          }}
        />
      </div>
    );
  };

  const handleGeneratePdf = async () => {
    if (!standard) return;
    setIsGeneratingPdf(true);

    try {
      const reportPayload = {
        type: 'ComplianceChecklist',
        reportData: {
          standard,
          chapters,
          articles,
          questions,
          overallCompliance: calculateOverallCompliance(),
        },
        standardName: standard.name,
      };

      const response = await axios.post(
        'http://localhost:3001/reports/download', // Assumes a gateway endpoint exists here
        reportPayload,
        {
          responseType: 'blob',
        },
      );

      const file = new Blob([response.data], { type: 'application/pdf' });
      const fileURL = URL.createObjectURL(file);

      const link = document.createElement('a');
      link.href = fileURL;
      link.setAttribute('download', `Compliance-Report-${standard.name}.pdf`);
      document.body.appendChild(link);
      link.click();
      
      // --- Activity tracking logic re-inserted here ---
      const today = new Date().toISOString().slice(0, 10);
      const activity = JSON.parse(localStorage.getItem('activity') || '{}');
      activity[today] = activity[today] || { access: 0, reports: 0 };
      activity[today].reports += 1;
      localStorage.setItem('activity', JSON.stringify(activity));

      setAuditCount((prev) => {
        const newCount = prev + 1;
        localStorage.setItem('auditCount', newCount.toString());
        return newCount;
      });
      // --- End of re-inserted logic ---

      link.parentNode.removeChild(link);
      URL.revokeObjectURL(fileURL);

    } catch (error) {
      console.error('Failed to download PDF:', error);
      alert('Error: Could not download the report. Please try again.');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-cyan-500 mx-auto"></div>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4">
        <div className="text-center p-8 bg-white/70 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl">
          <h2 className="text-2xl font-bold text-red-500">An Error Occurred</h2>
          <p className="mt-2 text-gray-600 dark:text-gray-400">{error}</p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 px-5 py-2 text-sm font-semibold text-white bg-blue-600 rounded-full hover:bg-blue-700"
          >
            Go Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-900/50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
          <div>
            <button
              onClick={handleBackClick}
              className="flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 mb-2 transition-colors"
            >
              <ChevronLeftIcon /> Back to Details
            </button>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
              Compliance Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Managing compliance for:{' '}
              <span className="font-semibold text-gray-700 dark:text-gray-300">
                {standard?.name || '...'}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={saveQuestions}
              disabled={saving || modifiedQuestions.size === 0}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full shadow-md hover:shadow-lg hover:-translate-y-0.5 transform transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <SaveIcon />{' '}
              {saving ? 'Saving...' : `Save ${modifiedQuestions.size} Changes`}
            </button>
            <button
              onClick={handleReportClick}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-blue-900 bg-cyan-400 rounded-full hover:bg-cyan-300 shadow-md transform hover:-translate-y-0.5 transition-all"
            >
              <ReportIcon /> View Report
            </button>
            <button
              onClick={handleGeneratePdf}
              disabled={isGeneratingPdf}
              className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-full hover:bg-red-700 shadow-md transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-wait"
            >
              <PdfIcon />
              {isGeneratingPdf ? 'Generating...' : 'Save as PDF'}
            </button>
            <button
              onClick={handleRefreshData}
              title="Refresh Data"
              className="p-2 text-gray-500 bg-white dark:bg-gray-700 dark:text-gray-300 rounded-full shadow-sm hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
            >
              <RefreshIcon />
            </button>
          </div>
        </header>

        <motion.div
          className="bg-white/70 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 dark:border-gray-700/50"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                {standard?.name}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                {standard?.description}
              </p>
            </div>
            <div className="flex-shrink-0 flex flex-col items-center">
              <RadialProgressBar percentage={calculateOverallCompliance()} />
              <p className="mt-2 text-sm font-medium text-gray-600 dark:text-gray-400">
                Overall Compliance
              </p>
            </div>
          </div>
          <div className="mt-4">
            {renderProgressBar(calculateOverallCompliance())}
          </div>
        </motion.div>

        <div className="space-y-4">
          {chapters.map((chapter) => {
            const chapterArticles = articles.filter(
              (a) =>
                (typeof a.chapter === 'string' ? a.chapter : a.chapter._id) ===
                chapter._id,
            );
            const chapterQuestions = chapterArticles.flatMap((article) =>
              getQuestionsForArticle(article._id),
            );
            const chapterCompliance =
              chapterQuestions.length > 0
                ? Math.round(
                    chapterQuestions.reduce((sum, q) => sum + q.note, 0) /
                      chapterQuestions.length,
                  )
                : 0;
            const isExpanded = expandedChapters.has(chapter._id);
            return (
              <motion.div
                key={chapter._id}
                layout
                className="bg-white/70 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-lg border border-white/20 dark:border-gray-700/50 overflow-hidden"
              >
                <button
                  onClick={() => toggleChapter(chapter._id)}
                  className="w-full p-4 text-left flex items-center justify-between hover:bg-gray-50/50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <div className="flex-1 pr-4">
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">
                      Chapter {chapter.num}: {chapter.name}
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm font-semibold text-blue-600 dark:text-cyan-400 w-24 shrink-0">
                        {chapterCompliance}% Compliant
                      </span>
                      {renderProgressBar(chapterCompliance)}
                    </div>
                  </div>
                  <svg
                    className={`w-6 h-6 text-gray-500 transition-transform duration-300 flex-shrink-0 ${isExpanded ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 border-t border-gray-200 dark:border-gray-700/50 space-y-4 bg-gray-50/50 dark:bg-gray-800/30">
                        {chapterArticles.length > 0 ? (
                          chapterArticles.map((article) => (
                            <div
                              key={article._id}
                              className="p-4 bg-white dark:bg-gray-700/50 rounded-xl shadow-sm"
                            >
                              <h4 className="font-semibold text-gray-700 dark:text-gray-300">
                                Article {article.num}: {article.name}
                              </h4>
                              <div className="pl-2 mt-3 space-y-4">
                                {getQuestionsForArticle(article._id).map(
                                  (question) => (
                                    <div
                                      key={question._id}
                                      className="p-4 bg-gray-50 dark:bg-gray-900/40 rounded-lg border-l-4 border-blue-400"
                                    >
                                      <div className="flex justify-between items-start gap-4 mb-2">
                                        <p className="flex-1 font-medium text-gray-800 dark:text-gray-200">
                                          {question.number}: {question.qst}
                                        </p>
                                        <span
                                          className={`flex-shrink-0 text-xs font-bold px-2 py-1 rounded-full ${getStatusColor(question.note)}`}
                                        >
                                          {question.note}%
                                        </span>
                                      </div>
                                      <div className="mb-3">
                                        {renderProgressBar(question.note)}
                                      </div>
                                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                            Evaluation
                                          </label>
                                          <select
                                            value={question.evaluation}
                                            onChange={(e) =>
                                              updateQuestionLocally(
                                                question._id,
                                                'evaluation',
                                                e.target.value,
                                              )
                                            }
                                            className="w-full p-2 border border-gray-300 rounded-lg text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:ring-2 focus:ring-blue-500"
                                          >
                                            {Object.values(
                                              EvaluationStatus,
                                            ).map((s) => (
                                              <option key={s} value={s}>
                                                {s.replace(/_/g, ' ')}
                                              </option>
                                            ))}
                                          </select>
                                        </div>
                                        <div className="md:col-span-1">
                                          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">
                                            Observation
                                          </label>
                                          <textarea
                                            value={question.observation || ''}
                                            onChange={(e) =>
                                              updateQuestionLocally(
                                                question._id,
                                                'observation',
                                                e.target.value,
                                              )
                                            }
                                            rows={1}
                                            className="w-full p-2 border border-gray-300 rounded-lg text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white focus:ring-2 focus:ring-blue-500"
                                          ></textarea>
                                        </div>
                                      </div>
                                    </div>
                                  ),
                                )}
                              </div>
                            </div>
                          ))
                        ) : (
                          <p className="text-gray-500 italic px-4">
                            No articles in this chapter.
                          </p>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
      <Chatbot />
    </div>
  );
};

export default ComplianceDashboard;