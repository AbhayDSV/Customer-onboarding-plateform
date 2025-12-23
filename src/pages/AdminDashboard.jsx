import React, { useState } from 'react';
import { Users, Briefcase, Shield, TrendingUp, Settings, Database } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import './AdminDashboard.css';
import '../styles/modal.css';
import '../styles/admin-modal.css';

const AdminDashboard = () => {
    const [showUsersModal, setShowUsersModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [showManageUsersModal, setShowManageUsersModal] = useState(false);
    const [showRolesModal, setShowRolesModal] = useState(false);
    const [selectedAction, setSelectedAction] = useState(null);

    const stats = [
        { label: 'Total Users', value: '248', icon: <Users size={24} />, color: 'primary', trend: '+12%' },
        { label: 'Active Clients', value: '45', icon: <Briefcase size={24} />, color: 'success', trend: '+8%' },
        { label: 'Team Members', value: '18', icon: <Shield size={24} />, color: 'secondary', trend: '+2' },
        { label: 'System Health', value: '98%', icon: <TrendingUp size={24} />, color: 'info', trend: 'Excellent' }
    ];

    const systemMetrics = [
        { label: 'Database Size', value: '2.4 GB', status: 'Normal' },
        { label: 'API Response Time', value: '145ms', status: 'Good' },
        { label: 'Active Sessions', value: '156', status: 'Normal' },
        { label: 'Error Rate', value: '0.02%', status: 'Excellent' }
    ];

    const recentUsers = [
        { id: 1, name: 'John Doe', email: 'john@techsolutions.com', role: 'Client', joined: '2 hours ago', status: 'Active' },
        { id: 2, name: 'Jane Smith', email: 'jane@global.com', role: 'Client', joined: '1 day ago', status: 'Active' },
        { id: 3, name: 'Mike Johnson', email: 'mike@startup.com', role: 'Client', joined: '2 days ago', status: 'Active' },
        { id: 4, name: 'Sarah Williams', email: 'sarah@sales.com', role: 'Sales', joined: '3 days ago', status: 'Active' },
        { id: 5, name: 'Tom Brown', email: 'tom@legal.com', role: 'Legal', joined: '5 days ago', status: 'Active' }
    ];

    const handleSystemSettings = () => {
        setShowSettingsModal(true);
    };

    const handleViewAllUsers = () => {
        setShowUsersModal(true);
    };

    const handleQuickAction = (action) => {
        setSelectedAction(action);
        if (action === 'Manage Users') {
            setShowManageUsersModal(true);
        } else if (action === 'Roles & Permissions') {
            setShowRolesModal(true);
        } else {
            alert(`Opening ${action}...`);
        }
    };

    const handleCloseModal = () => {
        setShowUsersModal(false);
        setShowSettingsModal(false);
        setShowManageUsersModal(false);
        setShowRolesModal(false);
        setSelectedAction(null);
    };

    return (
        <div className="admin-dashboard-page">
            <Header />

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h1>Admin Dashboard</h1>
                            <p>System overview and management</p>
                        </div>
                        <Button icon={<Settings size={18} />} onClick={handleSystemSettings}>
                            System Settings
                        </Button>
                    </div>

                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <Card key={index} className={`stat-card stat-${stat.color}`} hover>
                                <CardBody>
                                    <div className="stat-icon">{stat.icon}</div>
                                    <div className="stat-info">
                                        <div className="stat-value">{stat.value}</div>
                                        <div className="stat-label">{stat.label}</div>
                                        <div className="stat-trend">{stat.trend}</div>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>

                    <div className="dashboard-grid">
                        <Card>
                            <CardHeader>
                                <h2>System Metrics</h2>
                                <Button variant="ghost" size="sm" onClick={() => alert('Opening detailed metrics...')}>View Details</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="metrics-list">
                                    {systemMetrics.map((metric, index) => (
                                        <div key={index} className="metric-item">
                                            <Database size={20} />
                                            <div className="metric-content">
                                                <span className="metric-label">{metric.label}</span>
                                                <span className="metric-value">{metric.value}</span>
                                            </div>
                                            <span className={`status-badge status-${metric.status.toLowerCase()}`}>
                                                {metric.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader>
                                <h2>Recent Users</h2>
                                <Button variant="ghost" size="sm" onClick={handleViewAllUsers}>View All</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="users-list">
                                    {recentUsers.map((user) => (
                                        <div key={user.id} className="user-item">
                                            <div className="user-avatar">{user.name.charAt(0)}</div>
                                            <div className="user-content">
                                                <strong>{user.name}</strong>
                                                <p>{user.email}</p>
                                                <span className="user-meta">{user.role} • Joined {user.joined}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    <Card>
                        <CardHeader>
                            <h2>Quick Actions</h2>
                        </CardHeader>
                        <CardBody>
                            <div className="actions-grid">
                                <Button
                                    variant="outline"
                                    icon={<Users size={18} />}
                                    onClick={() => handleQuickAction('Manage Users')}
                                >
                                    Manage Users
                                </Button>
                                <Button
                                    variant="outline"
                                    icon={<Shield size={18} />}
                                    onClick={() => handleQuickAction('Roles & Permissions')}
                                >
                                    Roles & Permissions
                                </Button>
                                <Button
                                    variant="outline"
                                    icon={<Database size={18} />}
                                    onClick={() => handleQuickAction('Database Backup')}
                                >
                                    Database Backup
                                </Button>
                                <Button
                                    variant="outline"
                                    icon={<Settings size={18} />}
                                    onClick={handleSystemSettings}
                                >
                                    System Settings
                                </Button>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* All Users Modal */}
            {showUsersModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>All Users</h2>
                            <button className="modal-close" onClick={handleCloseModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="users-table">
                                {recentUsers.map((user) => (
                                    <div key={user.id} className="user-row">
                                        <div className="user-avatar">{user.name.charAt(0)}</div>
                                        <div className="user-details">
                                            <strong>{user.name}</strong>
                                            <p>{user.email}</p>
                                        </div>
                                        <span className="user-role">{user.role}</span>
                                        <span className="user-status">{user.status}</span>
                                        <span className="user-joined">{user.joined}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <Button variant="outline" onClick={handleCloseModal}>Close</Button>
                            <Button onClick={() => alert('Add new user...')}>Add User</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* System Settings Modal */}
            {showSettingsModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>System Settings</h2>
                            <button className="modal-close" onClick={handleCloseModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="settings-section">
                                <h3>General Settings</h3>
                                <div className="setting-item">
                                    <label>Application Name</label>
                                    <input type="text" defaultValue="Staffing Platform" />
                                </div>
                                <div className="setting-item">
                                    <label>Support Email</label>
                                    <input type="email" defaultValue="support@staffing.com" />
                                </div>
                            </div>
                            <div className="settings-section">
                                <h3>Security Settings</h3>
                                <div className="setting-item">
                                    <label>
                                        <input type="checkbox" defaultChecked />
                                        Enable Two-Factor Authentication
                                    </label>
                                </div>
                                <div className="setting-item">
                                    <label>
                                        <input type="checkbox" defaultChecked />
                                        Require Strong Passwords
                                    </label>
                                </div>
                            </div>
                            <div className="settings-section">
                                <h3>Notification Settings</h3>
                                <div className="setting-item">
                                    <label>
                                        <input type="checkbox" defaultChecked />
                                        Email Notifications
                                    </label>
                                </div>
                                <div className="setting-item">
                                    <label>
                                        <input type="checkbox" />
                                        SMS Notifications
                                    </label>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <Button variant="outline" onClick={handleCloseModal}>Cancel</Button>
                            <Button onClick={() => { alert('Settings saved!'); handleCloseModal(); }}>
                                Save Changes
                            </Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Manage Users Modal */}
            {showManageUsersModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Manage Users</h2>
                            <button className="modal-close" onClick={handleCloseModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="manage-users-section">
                                <h3>User Management</h3>
                                <p>Add, edit, or remove users from the system.</p>
                                <div className="user-actions">
                                    <Button onClick={() => alert('Add new user form...')}>Add New User</Button>
                                    <Button variant="outline" onClick={() => alert('Import users...')}>Import Users</Button>
                                    <Button variant="outline" onClick={() => alert('Export users...')}>Export Users</Button>
                                </div>
                            </div>
                            <div className="users-table">
                                {recentUsers.map((user) => (
                                    <div key={user.id} className="user-row">
                                        <div className="user-avatar">{user.name.charAt(0)}</div>
                                        <div className="user-details">
                                            <strong>{user.name}</strong>
                                            <p>{user.email}</p>
                                        </div>
                                        <span className="user-role">{user.role}</span>
                                        <span className="user-status">{user.status}</span>
                                        <div className="user-row-actions">
                                            <Button size="sm" variant="outline" onClick={() => alert(`Edit ${user.name}`)}>
                                                Edit
                                            </Button>
                                            <Button size="sm" variant="outline" onClick={() => alert(`Delete ${user.name}`)}>
                                                Delete
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="modal-footer">
                            <Button variant="outline" onClick={handleCloseModal}>Close</Button>
                        </div>
                    </div>
                </div>
            )}

            {/* Roles & Permissions Modal */}
            {showRolesModal && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Roles & Permissions</h2>
                            <button className="modal-close" onClick={handleCloseModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="roles-section">
                                <h3>Available Roles</h3>
                                <div className="roles-list">
                                    <div className="role-card">
                                        <h4>Admin</h4>
                                        <p>Full system access and control</p>
                                        <div className="permissions-list">
                                            <label><input type="checkbox" defaultChecked disabled /> All Permissions</label>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => alert('Edit Admin role')}>
                                            Edit Role
                                        </Button>
                                    </div>
                                    <div className="role-card">
                                        <h4>Sales</h4>
                                        <p>Manage leads and client onboarding</p>
                                        <div className="permissions-list">
                                            <label><input type="checkbox" defaultChecked /> View Leads</label>
                                            <label><input type="checkbox" defaultChecked /> Manage Leads</label>
                                            <label><input type="checkbox" defaultChecked /> View Proposals</label>
                                            <label><input type="checkbox" /> Delete Leads</label>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => alert('Edit Sales role')}>
                                            Edit Role
                                        </Button>
                                    </div>
                                    <div className="role-card">
                                        <h4>Legal</h4>
                                        <p>Review documents and compliance</p>
                                        <div className="permissions-list">
                                            <label><input type="checkbox" defaultChecked /> View Documents</label>
                                            <label><input type="checkbox" defaultChecked /> Approve Documents</label>
                                            <label><input type="checkbox" defaultChecked /> Manage Compliance</label>
                                            <label><input type="checkbox" /> Delete Documents</label>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => alert('Edit Legal role')}>
                                            Edit Role
                                        </Button>
                                    </div>
                                    <div className="role-card">
                                        <h4>Operations</h4>
                                        <p>Manage requirements and candidates</p>
                                        <div className="permissions-list">
                                            <label><input type="checkbox" defaultChecked /> View Requirements</label>
                                            <label><input type="checkbox" defaultChecked /> Submit Candidates</label>
                                            <label><input type="checkbox" defaultChecked /> Schedule Interviews</label>
                                            <label><input type="checkbox" /> Delete Requirements</label>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => alert('Edit Operations role')}>
                                            Edit Role
                                        </Button>
                                    </div>
                                    <div className="role-card">
                                        <h4>Client</h4>
                                        <p>Access to client dashboard and data</p>
                                        <div className="permissions-list">
                                            <label><input type="checkbox" defaultChecked /> View Dashboard</label>
                                            <label><input type="checkbox" defaultChecked /> Submit Requirements</label>
                                            <label><input type="checkbox" defaultChecked /> View Candidates</label>
                                            <label><input type="checkbox" /> Approve Candidates</label>
                                        </div>
                                        <Button size="sm" variant="outline" onClick={() => alert('Edit Client role')}>
                                            Edit Role
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <Button variant="outline" onClick={handleCloseModal}>Close</Button>
                            <Button onClick={() => alert('Create new role...')}>Create New Role</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;
