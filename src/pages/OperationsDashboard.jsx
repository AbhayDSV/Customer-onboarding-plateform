import React from 'react';
import { Users, Briefcase, CheckCircle, Clock, TrendingUp, Calendar } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import './OperationsDashboard.css';

const OperationsDashboard = () => {
    const stats = [
        { label: 'Active Requirements', value: '24', icon: <Briefcase size={24} />, color: 'primary' },
        { label: 'Candidates Submitted', value: '156', icon: <Users size={24} />, color: 'secondary' },
        { label: 'Interviews Scheduled', value: '18', icon: <Calendar size={24} />, color: 'warning' },
        { label: 'Placements This Month', value: '12', icon: <CheckCircle size={24} />, color: 'success' }
    ];

    const activeRequirements = [
        { id: 1, client: 'Tech Solutions Inc', position: 'Senior React Developer', count: 3, submitted: 8, pending: 2, status: 'Active' },
        { id: 2, client: 'Global Enterprises', position: 'DevOps Engineer', count: 2, submitted: 5, pending: 1, status: 'Active' },
        { id: 3, client: 'StartUp Innovations', position: 'UI/UX Designer', count: 1, submitted: 3, pending: 0, status: 'In Review' }
    ];

    const upcomingInterviews = [
        { id: 1, candidate: 'John Doe', position: 'Senior React Developer', client: 'Tech Solutions', time: 'Today, 2:00 PM' },
        { id: 2, candidate: 'Jane Smith', position: 'DevOps Engineer', client: 'Global Enterprises', time: 'Tomorrow, 10:00 AM' },
        { id: 3, candidate: 'Mike Johnson', position: 'UI/UX Designer', client: 'StartUp Innovations', time: 'Dec 24, 3:00 PM' }
    ];

    return (
        <div className="operations-dashboard-page">
            <Header />

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h1>Operations Dashboard</h1>
                            <p>Manage requirements and candidate pipeline</p>
                        </div>
                        <Button icon={<Users size={18} />}>
                            Submit Candidate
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
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>

                    <div className="dashboard-grid">
                        <Card>
                            <CardHeader>
                                <h2>Active Requirements</h2>
                                <Button variant="ghost" size="sm">View All</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="requirements-list">
                                    {activeRequirements.map((req) => (
                                        <div key={req.id} className="requirement-item">
                                            <div className="requirement-header">
                                                <div>
                                                    <h4>{req.client}</h4>
                                                    <p>{req.position}</p>
                                                </div>
                                                <span className="status-badge">{req.status}</span>
                                            </div>
                                            <div className="requirement-stats">
                                                <div className="stat-box">
                                                    <span className="stat-number">{req.count}</span>
                                                    <span className="stat-text">Positions</span>
                                                </div>
                                                <div className="stat-box">
                                                    <span className="stat-number">{req.submitted}</span>
                                                    <span className="stat-text">Submitted</span>
                                                </div>
                                                <div className="stat-box">
                                                    <span className="stat-number">{req.pending}</span>
                                                    <span className="stat-text">Pending</span>
                                                </div>
                                            </div>
                                            <Button size="sm" fullWidth>View Details</Button>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader>
                                <h2>Upcoming Interviews</h2>
                            </CardHeader>
                            <CardBody>
                                <div className="interviews-list">
                                    {upcomingInterviews.map((interview) => (
                                        <div key={interview.id} className="interview-item">
                                            <Calendar size={20} className="interview-icon" />
                                            <div className="interview-content">
                                                <strong>{interview.candidate}</strong>
                                                <p>{interview.position} at {interview.client}</p>
                                                <span className="interview-time">{interview.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default OperationsDashboard;
