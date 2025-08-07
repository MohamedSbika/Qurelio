import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { BookCheck, Users, CalendarDays, FileText, AlertTriangle, Loader2 } from 'lucide-react';
import Chatbot from '../../components/Chatbot';

const API_BASE_URL = 'http://localhost:3001';

// --- Type Interfaces ---
interface ISOStandard { _id: string; name: string; description: string; version: string; category: string; requirements: string[]; }
interface Chapter { _id: string; num: number; name: string; isoStandard: string; }
interface Article { _id: string; num: number; name: string; chapter: string | { _id: string }; }
interface Question { _id: string; number: number; qst: string; evaluation: string; observation?: any; note: number; article: string | { _id: string }; }

// Modern Card Component with Glassmorphism effect
const Card = ({ children, className = '' }) => (
  <div className={`bg-white/70 dark:bg-gray-800/60 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-white/20 dark:border-gray-700/50 ${className}`}>
    {children}
  </div>
);

const StatCard = ({ title, value, icon, isLoading, error }) => (
  <Card className="hover:scale-[1.02] transition-transform duration-200">
    <div className="flex items-center justify-between">
      <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300">{title}</h3>
      <div className="p-2 bg-white/50 dark:bg-gray-700/50 rounded-lg">
        {icon}
      </div>
    </div>
    <div className="mt-4 h-16 flex items-center">
      {error ? <p className="text-red-500 text-sm" title={error}>{error.split(':')[0]}</p> :
        isLoading ? <Loader2 className="w-8 h-8 text-gray-400 animate-spin" /> :
          <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
            {value}
          </p>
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
  <div className="flex flex-col items-center justify-center h-full text-red-500 p-4">
    <AlertTriangle className="w-10 h-10 mb-2" />
    <p className="font-semibold text-center">Could not load chart data</p>
    <p className="text-sm text-center">{message}</p>
  </div>
);

export default function HomePage() {
  const [summaryStats, setSummaryStats] = useState({
    audits: 0,
    users: '...',
    events: '...',
    standards: '...'
  });
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [summaryError, setSummaryError] = useState<string | null>(null);

  const [dailyActivity, setDailyActivity] = useState([]);
  const [chartsLoading, setChartsLoading] = useState(true);

  // Compliance Data State
  const [standardsCompliance, setStandardsCompliance] = useState<{name: string, compliance: number}[]>([]);
  const [complianceLoading, setComplianceLoading] = useState(true);
  const [complianceError, setComplianceError] = useState<string | null>(null);

  // Correct compliance calculation
  const calculateCompliance = (questions: Question[]) => {
    const applicableQuestions = questions.filter(q => q.evaluation !== 'NON_APPLICABLE');
    if (applicableQuestions.length === 0) return 100;
    const total = applicableQuestions.reduce((sum, q) => sum + (q.note || 0), 0);
    return total >= 0 ? Math.round(total / applicableQuestions.length) : 0;
  };

  // --- THIS IS THE CORRECTED FUNCTION ---
  // It now fetches all standards and shows a value for each one.
  const fetchComplianceData = async () => {
    setComplianceLoading(true);
    setComplianceError(null);

    try {
        // Step 1: Fetch the master list of all standards from the API
        const standardsResponse = await axios.get<ISOStandard[]>(`${API_BASE_URL}/iso-standards`);
        const allStandards = standardsResponse.data;

        // Step 2: Create a map of existing compliance data from localStorage for quick lookup
        const cachedComplianceMap = new Map<string, number>();
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (key && key.startsWith("compliance:")) {
                const cachedData = JSON.parse(localStorage.getItem(key) || "{}");
                if (cachedData.standard && cachedData.standard._id && cachedData.questions) {
                    const complianceValue = calculateCompliance(cachedData.questions);
                    cachedComplianceMap.set(cachedData.standard._id, complianceValue);
                }
            }
        }

        // Step 3: Build the final list by iterating through the master list of standards.
        const finalComplianceData = allStandards.map(standard => {
            const compliance = cachedComplianceMap.get(standard._id);
            return {
                name: standard.name,
                // If compliance is found in the map, use it. Otherwise, default to 0.
                compliance: compliance !== undefined ? compliance : 0 
            };
        });

        // Step 4: Set the state with the complete list
        setStandardsCompliance(finalComplianceData);

    } catch (err: any) {
        setComplianceError(`Failed to load compliance data: ${err.message}`);
        console.error('Error fetching compliance data:', err);
    } finally {
        setComplianceLoading(false);
    }
  };

  useEffect(() => {
    const getAuditCount = () => {
      const count = localStorage.getItem('auditCount');
      return count ? parseInt(count, 10) : 0;
    };

    const calculateStats = async () => {
      setSummaryLoading(true);
      setSummaryError(null);

      try {
        const auditsCount = getAuditCount();
        
        const usersPromise = axios.get(`${API_BASE_URL}/users/count`).then(res => res.data.totalUsers).catch(err => {
            console.error("User count fetch failed:", err.message);
            return '!';
        });

        const standardsPromise = axios.get(`${API_BASE_URL}/iso-standards`).then(res => res.data).catch(err => {
            console.error("Standards fetch failed:", err.message);
            return { length: '!' };
        });

        const eventsPromise = axios.get(`${API_BASE_URL}/event`).then(res => res.data).catch(err => {
            console.error("Events fetch failed:", err.message);
            return { length: '!' };
        });

        const [users, standards, events] = await Promise.all([
            usersPromise, 
            standardsPromise, 
            eventsPromise
        ]);

        if (users === '!' || standards.length === '!' || events.length === '!') {
            setSummaryError('Failed to load some summary data.');
        }

        setSummaryStats({
            audits: auditsCount,
            users: users,
            events: events.length,
            standards: standards.length,
        });

      } catch (e: any) {
        setSummaryError(e.message);
        console.error("Failed to calculate summary stats:", e);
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
      fetchComplianceData();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900/20 p-4 sm:p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent dark:from-blue-400 dark:to-cyan-300">
            Compliance Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Real-time compliance metrics and statistics
          </p>
        </header>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total Audits"
            value={summaryStats.audits}
            icon={<BookCheck className="w-6 h-6 text-blue-600 dark:text-blue-400" />}
            isLoading={summaryLoading}
            error={summaryError}
          />
          <StatCard
            title="Active Users"
            value={summaryStats.users}
            icon={<Users className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />}
            isLoading={summaryLoading}
            error={summaryError}
          />
          <StatCard
            title="Programmed Events"
            value={summaryStats.events}
            icon={<CalendarDays className="w-6 h-6 text-green-600 dark:text-green-400" />}
            isLoading={summaryLoading}
            error={summaryError}
          />
          <StatCard
            title="Active Standards"
            value={summaryStats.standards}
            icon={<FileText className="w-6 h-6 text-orange-600 dark:text-orange-400" />}
            isLoading={summaryLoading}
            error={summaryError}
          />
        </div>

        {/* Standards Compliance Overview */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <Card>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">Standards Compliance</h3>
              <button 
                onClick={fetchComplianceData}
                className="p-2 bg-white/50 dark:bg-gray-700/50 rounded-lg hover:bg-white/70 dark:hover:bg-gray-700/70 transition-colors"
                title="Refresh data"
              >
                <Loader2 className="w-5 h-5 text-gray-600 dark:text-gray-300" />
              </button>
            </div>
            
            {complianceLoading ? (
              <div className="h-64 flex items-center justify-center">
                <ChartLoader />
              </div>
            ) : complianceError ? (
              <ChartError message={complianceError} />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {standardsCompliance.map((standard) => (
                  <div key={standard.name} className="flex flex-col items-center p-4 bg-white/50 dark:bg-gray-700/30 rounded-xl hover:shadow-md transition-shadow">
                    <div className="relative w-32 h-32 mb-4">
                      <svg className="w-full h-full" viewBox="0 0 120 120">
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke={standard.compliance > 0 ? '#e5e7eb' : 'transparent'}
                          strokeWidth="12"
                        />
                        <circle
                          cx="60"
                          cy="60"
                          r="54"
                          fill="none"
                          stroke={
                            standard.compliance === 0 ? '#9ca3af' : // Gray for 0%
                            standard.compliance < 45 ? '#ef4444' :
                            standard.compliance < 75 ? '#f59e0b' :
                            standard.compliance < 100 ? '#3b82f6' : '#10b981'
                          }
                          strokeWidth="12"
                          strokeDasharray={`${standard.compliance * 3.39} 340`}
                          strokeLinecap="round"
                          transform="rotate(-90 60 60)"
                        />
                        <text
                          x="60"
                          y="65"
                          textAnchor="middle"
                          fontSize="24"
                          fontWeight="bold"
                          fill="currentColor"
                          className={
                            standard.compliance === 0 ? 'text-gray-500' :
                            standard.compliance < 45 ? 'text-red-600 dark:text-red-400' :
                            standard.compliance < 75 ? 'text-yellow-600 dark:text-yellow-400' :
                            standard.compliance < 100 ? 'text-blue-600 dark:text-blue-400' : 'text-green-600 dark:text-green-400'
                          }
                        >
                          {standard.compliance}%
                        </text>
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-gray-800 dark:text-white text-center mb-2">
                      {standard.name}
                    </h4>
                    <div className="w-full">
                      <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                        <div 
                          className={`h-2.5 rounded-full ${
                            standard.compliance === 0 ? 'bg-gray-400' :
                            standard.compliance < 45 ? 'bg-red-500' :
                            standard.compliance < 75 ? 'bg-yellow-500' :
                            standard.compliance < 100 ? 'bg-blue-500' : 'bg-green-500'
                          }`}
                          style={{ width: `${standard.compliance}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Daily Activity Chart */}
          <Card>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Recent Activity</h3>
            <div className="w-full h-80">
              {chartsLoading ? <ChartLoader /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyActivity} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.1} vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: '#6b7280', fontSize: 12 }} 
                      axisLine={false} 
                      tickLine={false} 
                    />
                    <YAxis 
                      tick={{ fill: '#6b7280', fontSize: 12 }} 
                      axisLine={false} 
                      tickLine={false} 
                      allowDecimals={false} 
                    />
                    <Tooltip 
                      contentStyle={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(4px)',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                      }}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="access" 
                      stroke="#3b82f6" 
                      strokeWidth={3} 
                      name="App Access" 
                      dot={{ r: 4, fill: '#3b82f6' }} 
                      activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="reports" 
                      stroke="#10b981" 
                      strokeWidth={3} 
                      name="Reports" 
                      dot={{ r: 4, fill: '#10b981' }} 
                      activeDot={{ r: 6, stroke: '#fff', strokeWidth: 2 }} 
                    />
                  </LineChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>

          {/* Compliance Status Pie Chart */}
          <Card>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">Compliance Distribution</h3>
            <div className="w-full h-80 flex items-center justify-center">
              {chartsLoading ? <ChartLoader /> : (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Compliant', value: 75 },
                        { name: 'Partial', value: 15 },
                        { name: 'Non-Compliant', value: 10 }
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius="60%"
                      outerRadius="80%"
                      paddingAngle={5}
                      dataKey="value"
                      label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    >
                      <Cell fill="#4ade80" />
                      <Cell fill="#fbbf24" />
                      <Cell fill="#f87171" />
                    </Pie>
                    <Tooltip 
                      contentStyle={{
                        background: 'rgba(255, 255, 255, 0.9)',
                        backdropFilter: 'blur(4px)',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                      }}
                      formatter={(value, name, props) => [`${value}%`, name]}
                    />
                    <Legend 
                      layout="horizontal"
                      verticalAlign="bottom"
                      align="center"
                      wrapperStyle={{ paddingTop: '20px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              )}
            </div>
          </Card>
        </div>
      </div>
      <Chatbot />
    </div>
  );
}