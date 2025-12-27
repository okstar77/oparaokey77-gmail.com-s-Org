
import React, { useState, useEffect } from 'react';
import { getAnalyticsData, VisitLog } from '../services/analytics';
import { 
  LayoutDashboard, 
  Users, 
  MapPin, 
  Lock, 
  LogOut, 
  TrendingUp, 
  BarChart3,
  Calendar
} from 'lucide-react';

const AdminPage: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [analytics, setAnalytics] = useState<any>(null);

  useEffect(() => {
    if (isAuthenticated) {
      setAnalytics(getAnalyticsData());
    }
  }, [isAuthenticated]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple demo credentials
    if (username === 'admin' && password === 'password123') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUsername('');
    setPassword('');
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6 bg-slate-50">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-10 border border-gray-100">
          <div className="flex justify-center mb-8">
            <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
              <Lock className="w-8 h-8" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Admin Login</h2>
          <p className="text-slate-500 text-center mb-8 text-sm">Secure access to CSSG Dashboard</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                placeholder="admin"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-purple-500 transition-all outline-none"
                placeholder="••••••••"
                required
              />
            </div>
            {error && <p className="text-red-500 text-xs font-medium bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}
            <button
              type="submit"
              className="w-full py-4 bg-purple-600 hover:bg-purple-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-purple-200"
            >
              Sign In
            </button>
          </form>
          <p className="mt-8 text-center text-xs text-slate-400">
            For demo: admin / password123
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 md:p-12 animate-fadeIn">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-extrabold text-slate-900 flex items-center">
              <LayoutDashboard className="mr-3 text-purple-600" /> Admin Dashboard
            </h1>
            <p className="text-slate-500 mt-1">Real-time visitor analytics and location tracking.</p>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:text-red-600 hover:border-red-100 rounded-xl font-medium transition-all shadow-sm"
          >
            <LogOut className="mr-2 w-4 h-4" /> Logout
          </button>
        </div>

        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
                <Users className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold text-teal-600 bg-teal-50 px-2 py-1 rounded-full">+12%</span>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">Total Visitors</h3>
            <p className="text-3xl font-bold text-slate-900 mt-1">{analytics?.totalVisitors || 0}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
                <MapPin className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">Unique Locations</h3>
            <p className="text-3xl font-bold text-slate-900 mt-1">{analytics?.uniqueLocationsCount || 0}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">Active Groups</h3>
            <p className="text-3xl font-bold text-slate-900 mt-1">6</p>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
                <BarChart3 className="w-6 h-6" />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">Conversion Rate</h3>
            <p className="text-3xl font-bold text-slate-900 mt-1">4.2%</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Visitor Locations Chart (Simplified) */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-bold text-slate-900 text-lg">Top Visitor Locations</h3>
              <Calendar className="w-5 h-5 text-slate-400" />
            </div>
            <div className="space-y-6">
              {Object.entries(analytics?.locationStats || {}).slice(0, 5).map(([location, count]: [any, any], idx) => (
                <div key={idx} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium text-slate-700">{location}</span>
                    <span className="text-slate-500 font-bold">{count}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${Math.min(100, (count / (analytics?.totalVisitors || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
              {(!analytics || Object.keys(analytics.locationStats).length === 0) && (
                <p className="text-center text-slate-400 py-10">No location data collected yet.</p>
              )}
            </div>
          </div>

          {/* Recent Activity Feed */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden">
            <h3 className="font-bold text-slate-900 text-lg mb-8">Recent Activity</h3>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {analytics?.recentLogs?.map((log: VisitLog, idx: number) => (
                <div key={idx} className="flex items-start gap-4 p-4 hover:bg-slate-50 rounded-2xl transition-colors border-b border-slate-50 last:border-0">
                  <div className="w-10 h-10 bg-slate-100 rounded-xl flex-shrink-0 flex items-center justify-center text-slate-600">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-sm font-bold text-slate-800">{log.location}</p>
                    <p className="text-xs text-slate-500 mt-1">Visited page: <span className="text-purple-600">{log.page || '/'}</span></p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
              {(!analytics || analytics.recentLogs.length === 0) && (
                <p className="text-center text-slate-400 py-10">Waiting for visitors...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPage;
