import { useState, useEffect } from 'react';
import { getUsers, getUserDetails } from '../../utils/adminApi.js';
import { Users, Search, ChevronLeft, ChevronRight, Eye, Edit } from 'lucide-react';

const UserManager = () => {
    const [users, setUsers] = useState([]);
    const [totalPages, setTotalPages] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalUsers, setTotalUsers] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);

    useEffect(() => {
        fetchUsers();
    }, [currentPage, searchTerm]);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const data = await getUsers(currentPage, 10, searchTerm);
            setUsers(data.users);
            setTotalPages(data.totalPages);
            setTotalUsers(data.totalUsers);
            setError(null);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch users');
        } finally {
            setLoading(false);
        }
    };

    const handleViewUser = async (userId) => {
        try {
            const data = await getUserDetails(userId);
            setSelectedUser(data);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to fetch user details');
        }
    };

    const handleSearchChange = (e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    return (
        <div className="user-manager">
            <div className="manager-header">
                <h2>
                    <Users size={24} />
                    User Management
                </h2>
            </div>

            <div className="users-controls glass-card">
                <div className="search-box">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={searchTerm}
                        onChange={handleSearchChange}
                        className="search-input"
                    />
                </div>
                <div className="users-stats">
                    <span>Total Users: {totalUsers}</span>
                </div>
            </div>

            {error && (
                <div className="error-message glass-card">
                    <p>{error}</p>
                </div>
            )}

            <div className="users-table-container glass-card">
                {loading ? (
                    <div className="loading-spinner"></div>
                ) : (
                    <>
                        <table className="users-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Level</th>
                                    <th>XP</th>
                                    <th>Streak</th>
                                    <th>Provider</th>
                                    <th>Joined</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((user) => (
                                    <tr key={user._id}>
                                        <td>
                                            <div className="user-name-cell">
                                                {user.avatar ? (
                                                    <img src={user.avatar} alt="" className="user-avatar" />
                                                ) : (
                                                    <div className="user-avatar-placeholder">
                                                        {user.name.charAt(0).toUpperCase()}
                                                    </div>
                                                )}
                                                <span>{user.name}</span>
                                            </div>
                                        </td>
                                        <td>{user.email}</td>
                                        <td>
                                            <span className="level-badge">Lv {user.level}</span>
                                        </td>
                                        <td>{user.xp.toLocaleString()}</td>
                                        <td>
                                            <span className="streak-badge">🔥 {user.streak}</span>
                                        </td>
                                        <td>
                                            <span className={`provider-badge provider-${user.authProvider}`}>
                                                {user.authProvider}
                                            </span>
                                        </td>
                                        <td>{formatDate(user.createdAt)}</td>
                                        <td>
                                            <button
                                                onClick={() => handleViewUser(user._id)}
                                                className="btn-icon"
                                                title="View Details"
                                            >
                                                <Eye size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {users.length === 0 && (
                            <div className="no-data">No users found</div>
                        )}
                    </>
                )}
            </div>

            {totalPages > 1 && (
                <div className="pagination glass-card">
                    <button
                        onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                        disabled={currentPage === 1}
                        className="btn-page"
                    >
                        <ChevronLeft size={16} />
                        Previous
                    </button>
                    <span className="page-info">
                        Page {currentPage} of {totalPages}
                    </span>
                    <button
                        onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                        disabled={currentPage === totalPages}
                        className="btn-page"
                    >
                        Next
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}

            {selectedUser && (
                <div className="modal-overlay" onClick={() => setSelectedUser(null)}>
                    <div className="modal-content user-details-modal glass-card" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>User Details</h3>
                            <button onClick={() => setSelectedUser(null)} className="btn-icon">
                                ✕
                            </button>
                        </div>
                        <div className="modal-body">
                            <div className="user-info-section">
                                <h4>Basic Information</h4>
                                <div className="info-grid">
                                    <div className="info-item">
                                        <span className="info-label">Name:</span>
                                        <span className="info-value">{selectedUser.user.name}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Email:</span>
                                        <span className="info-value">{selectedUser.user.email}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Level:</span>
                                        <span className="info-value">{selectedUser.user.level}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">XP:</span>
                                        <span className="info-value">{selectedUser.user.xp}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Streak:</span>
                                        <span className="info-value">{selectedUser.user.streak} days</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">Auth Provider:</span>
                                        <span className="info-value">{selectedUser.user.authProvider}</span>
                                    </div>
                                </div>
                            </div>

                            {selectedUser.workoutPlan && (
                                <div className="user-info-section">
                                    <h4>Active Workout Plan</h4>
                                    <p>✅ User has an active workout plan</p>
                                </div>
                            )}

                            {selectedUser.mealPlan && (
                                <div className="user-info-section">
                                    <h4>Active Meal Plan</h4>
                                    <p>✅ User has an active meal plan</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UserManager;
