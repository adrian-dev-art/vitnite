import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { isAdminAuthenticated, setAdminSecret, clearAdminSecret } from '../utils/adminApi.js';
import AdminAnalytics from '../components/admin/AdminAnalytics';
import DatabaseExplorer from '../components/admin/DatabaseExplorer';
import ApiLogsViewer from '../components/admin/ApiLogsViewer';
import UserManager from '../components/admin/UserManager';
import PartnerManager from '../components/admin/PartnerManager';
import {
    BarChart3,
    Database,
    Activity,
    Users,
    LogOut,
    Shield,
    Map
} from 'lucide-react';

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('analytics');
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [secretInput, setSecretInput] = useState('');
    const [authError, setAuthError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        setIsAuthenticated(isAdminAuthenticated());
    }, []);

    const handleLogin = (e) => {
        e.preventDefault();
        if (secretInput.trim()) {
            setAdminSecret(secretInput);
            setIsAuthenticated(true);
            setAuthError('');
        } else {
            setAuthError('Please enter the admin secret key');
        }
    };

    const handleLogout = () => {
        clearAdminSecret();
        setIsAuthenticated(false);
        setSecretInput('');
        navigate('/dashboard');
    };

    if (!isAuthenticated) {
        return (
            <div className="admin-login">
                <div className="login-container glass-card">
                    <div className="login-header">
                        <Shield size={48} />
                        <h1>Admin Dashboard</h1>
                        <p>Enter your admin secret key to continue</p>
                    </div>
                    <form onSubmit={handleLogin} className="login-form">
                        <div className="form-group">
                            <input
                                type="password"
                                placeholder="Admin Secret Key"
                                value={secretInput}
                                onChange={(e) => setSecretInput(e.target.value)}
                                className="secret-input"
                                autoFocus
                            />
                        </div>
                        {authError && (
                            <div className="auth-error">
                                {authError}
                            </div>
                        )}
                        <button type="submit" className="btn-login">
                            Access Admin Dashboard
                        </button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-dashboard">
            <nav className="admin-sidebar glass-card">
                <div className="sidebar-header">
                    <Shield size={32} />
                    <h2>Admin Panel</h2>
                </div>

                <div className="nav-tabs">
                    <button
                        className={`nav-tab ${activeTab === 'analytics' ? 'active' : ''}`}
                        onClick={() => setActiveTab('analytics')}
                    >
                        <BarChart3 size={20} />
                        <span>Analytics</span>
                    </button>
                    <button
                        className={`nav-tab ${activeTab === 'database' ? 'active' : ''}`}
                        onClick={() => setActiveTab('database')}
                    >
                        <Database size={20} />
                        <span>Database</span>
                    </button>
                    <button
                        className={`nav-tab ${activeTab === 'partners' ? 'active' : ''}`}
                        onClick={() => setActiveTab('partners')}
                    >
                        <Map size={20} />
                        <span>Partners & GIS</span>
                    </button>
                    <button
                        className={`nav-tab ${activeTab === 'logs' ? 'active' : ''}`}
                        onClick={() => setActiveTab('logs')}
                    >
                        <Activity size={20} />
                        <span>API Logs</span>
                    </button>
                    <button
                        className={`nav-tab ${activeTab === 'users' ? 'active' : ''}`}
                        onClick={() => setActiveTab('users')}
                    >
                        <Users size={20} />
                        <span>Users</span>
                    </button>
                </div>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="btn-logout">
                        <LogOut size={18} />
                        <span>Logout</span>
                    </button>
                </div>
            </nav>

            <main className="admin-content">
                {activeTab === 'analytics' && <AdminAnalytics />}
                {activeTab === 'database' && <DatabaseExplorer />}
                {activeTab === 'partners' && <PartnerManager />}
                {activeTab === 'logs' && <ApiLogsViewer />}
                {activeTab === 'users' && <UserManager />}
            </main>
        </div>
    );
};

export default AdminDashboard;
