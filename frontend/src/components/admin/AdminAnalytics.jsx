import { useState, useEffect } from 'react';
import { getAnalytics, getUserGrowth } from '../../utils/adminApi.js';
import { TrendingUp, Users, Zap, Activity } from 'lucide-react';

const AdminAnalytics = () => {
    const [analytics, setAnalytics] = useState(null);
    const [growth, setGrowth] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000); // Refresh every 30 seconds
        return () => clearInterval(interval);
    }, []);

    const fetchData = async () => {
        try {
            const [analyticsData, growthData] = await Promise.all([
                getAnalytics(),
                getUserGrowth()
            ]);
            setAnalytics(analyticsData);
            setGrowth(growthData);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch analytics');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-analytics-loading">
                <div className="loading-spinner"></div>
                <p>Loading analytics...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-error">
                <p>Error: {error}</p>
                <button onClick={fetchData} className="btn-retry">Retry</button>
            </div>
        );
    }

    return (
        <div className="admin-analytics">
            <div className="analytics-header">
                <h2>Analytics Overview</h2>
                <button onClick={fetchData} className="btn-refresh">
                    <Activity size={16} />
                    Refresh
                </button>
            </div>

            <div className="metrics-grid">
                <div className="metric-card glass-card">
                    <div className="metric-icon users">
                        <Users size={24} />
                    </div>
                    <div className="metric-content">
                        <p className="metric-label">Total Users</p>
                        <h3 className="metric-value">{analytics?.totalUsers?.toLocaleString() || 0}</h3>
                    </div>
                </div>

                <div className="metric-card glass-card">
                    <div className="metric-icon plans">
                        <TrendingUp size={24} />
                    </div>
                    <div className="metric-content">
                        <p className="metric-label">Active Plans</p>
                        <h3 className="metric-value">{analytics?.activePlans?.toLocaleString() || 0}</h3>
                    </div>
                </div>

                <div className="metric-card glass-card">
                    <div className="metric-icon xp">
                        <Zap size={24} />
                    </div>
                    <div className="metric-content">
                        <p className="metric-label">Total XP</p>
                        <h3 className="metric-value">{analytics?.totalXP?.toLocaleString() || 0}</h3>
                    </div>
                </div>

                <div className="metric-card glass-card">
                    <div className="metric-icon api">
                        <Activity size={24} />
                    </div>
                    <div className="metric-content">
                        <p className="metric-label">API Calls Today</p>
                        <h3 className="metric-value">{analytics?.apiCallsToday?.toLocaleString() || 0}</h3>
                    </div>
                </div>
            </div>

            <div className="growth-section glass-card">
                <h3>User Growth (Last 7 Days)</h3>
                <div className="growth-chart">
                    {growth.length > 0 ? (
                        <div className="simple-bar-chart">
                            {growth.map((day, index) => {
                                const maxCount = Math.max(...growth.map(d => d.count));
                                const heightPercent = (day.count / maxCount) * 100;
                                return (
                                    <div key={index} className="chart-bar-container">
                                        <div className="chart-bar-wrapper">
                                            <div
                                                className="chart-bar"
                                                style={{ height: `${heightPercent}%` }}
                                                title={`${day.count} users`}
                                            >
                                                <span className="bar-value">{day.count}</span>
                                            </div>
                                        </div>
                                        <span className="chart-label">
                                            {new Date(day._id).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    ) : (
                        <p className="no-data">No growth data available</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminAnalytics;
