import { useState, useEffect } from 'react';
import { getApiLogs } from '../../utils/adminApi.js';
import { Clock, User, Activity, AlertCircle, CheckCircle } from 'lucide-react';

const ApiLogsViewer = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [filter, setFilter] = useState({ method: 'all', status: 'all' });
    const [expandedLog, setExpandedLog] = useState(null);

    useEffect(() => {
        fetchLogs();
        const interval = setInterval(fetchLogs, 10000); // Refresh every 10 seconds
        return () => clearInterval(interval);
    }, []);

    const fetchLogs = async () => {
        try {
            const data = await getApiLogs(100);
            setLogs(data);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch API logs');
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        if (status >= 200 && status < 300) return 'status-success';
        if (status >= 400 && status < 500) return 'status-warning';
        if (status >= 500) return 'status-error';
        return 'status-info';
    };

    const getStatusIcon = (status) => {
        if (status >= 200 && status < 300) return <CheckCircle size={16} />;
        return <AlertCircle size={16} />;
    };

    const filteredLogs = logs.filter(log => {
        if (filter.method !== 'all' && log.method !== filter.method) return false;
        if (filter.status === 'success' && (log.status < 200 || log.status >= 300)) return false;
        if (filter.status === 'error' && log.status < 400) return false;
        return true;
    });

    if (loading) {
        return (
            <div className="admin-logs-loading">
                <div className="loading-spinner"></div>
                <p>Loading API logs...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="admin-error">
                <p>Error: {error}</p>
                <button onClick={fetchLogs} className="btn-retry">Retry</button>
            </div>
        );
    }

    return (
        <div className="api-logs-viewer">
            <div className="logs-header">
                <h2>API Usage Logs</h2>
                <div className="logs-filters">
                    <select
                        value={filter.method}
                        onChange={(e) => setFilter({ ...filter, method: e.target.value })}
                        className="filter-select"
                    >
                        <option value="all">All Methods</option>
                        <option value="GET">GET</option>
                        <option value="POST">POST</option>
                        <option value="PUT">PUT</option>
                        <option value="PATCH">PATCH</option>
                        <option value="DELETE">DELETE</option>
                    </select>
                    <select
                        value={filter.status}
                        onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                        className="filter-select"
                    >
                        <option value="all">All Status</option>
                        <option value="success">Success (2xx)</option>
                        <option value="error">Errors (4xx, 5xx)</option>
                    </select>
                    <button onClick={fetchLogs} className="btn-refresh">
                        <Activity size={16} />
                        Refresh
                    </button>
                </div>
            </div>

            <div className="logs-stats glass-card">
                <div className="stat-item">
                    <span className="stat-label">Total Logs:</span>
                    <span className="stat-value">{filteredLogs.length}</span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Avg Duration:</span>
                    <span className="stat-value">
                        {filteredLogs.length > 0
                            ? Math.round(filteredLogs.reduce((sum, log) => sum + log.duration, 0) / filteredLogs.length)
                            : 0}ms
                    </span>
                </div>
                <div className="stat-item">
                    <span className="stat-label">Total Tokens:</span>
                    <span className="stat-value">
                        {filteredLogs.reduce((sum, log) => sum + (log.tokens || 0), 0).toLocaleString()}
                    </span>
                </div>
            </div>

            <div className="logs-table-container glass-card">
                <table className="logs-table">
                    <thead>
                        <tr>
                            <th>Timestamp</th>
                            <th>Method</th>
                            <th>Endpoint</th>
                            <th>Status</th>
                            <th>Duration</th>
                            <th>Tokens</th>
                            <th>User</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredLogs.map((log) => (
                            <tr
                                key={log._id}
                                onClick={() => setExpandedLog(expandedLog === log._id ? null : log._id)}
                                className={expandedLog === log._id ? 'expanded' : ''}
                            >
                                <td>
                                    <div className="timestamp-cell">
                                        <Clock size={14} />
                                        {new Date(log.timestamp).toLocaleString()}
                                    </div>
                                </td>
                                <td>
                                    <span className={`method-badge method-${log.method.toLowerCase()}`}>
                                        {log.method}
                                    </span>
                                </td>
                                <td className="endpoint-cell">{log.endpoint}</td>
                                <td>
                                    <span className={`status-badge ${getStatusColor(log.status)}`}>
                                        {getStatusIcon(log.status)}
                                        {log.status}
                                    </span>
                                </td>
                                <td>{log.duration}ms</td>
                                <td>{log.tokens || 0}</td>
                                <td>
                                    <div className="user-cell">
                                        {log.userId ? (
                                            <>
                                                <User size={14} />
                                                <span>{log.userId.name || log.userId.email}</span>
                                            </>
                                        ) : (
                                            <span className="text-muted">Anonymous</span>
                                        )}
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredLogs.length === 0 && (
                    <div className="no-data">No logs match the current filters</div>
                )}
            </div>
        </div>
    );
};

export default ApiLogsViewer;
