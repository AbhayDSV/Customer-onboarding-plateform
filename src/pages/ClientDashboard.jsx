import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Briefcase,
    Users,
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    TrendingUp,
    Calendar,
    MessageSquare,
    Download,
    X
} from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import './ClientDashboard.css';

const ClientDashboard = () => {
    const navigate = useNavigate();
    const { clientId, companyProfile } = useOnboarding();
    const [showNewRequirementModal, setShowNewRequirementModal] = useState(false);
    const [newRequirement, setNewRequirement] = useState({
        jobTitle: '',
        department: '',
        location: '',
        employmentType: '',
        experience: '',
        positions: '',
        budget: '',
        urgency: '',
        description: ''
    });

    // Mock data
    const stats = [
        { label: 'Active Requirements', value: '3', icon: <Briefcase size={24} />, color: 'primary' },
        { label: 'Candidates Submitted', value: '12', icon: <Users size={24} />, color: 'secondary' },
        { label: 'Pending Reviews', value: '5', icon: <Clock size={24} />, color: 'warning' },
        { label: 'Hired', value: '2', icon: <CheckCircle size={24} />, color: 'success' }
    ];

    const requirements = [
        { id: 1, title: 'Senior React Developer', status: 'Active', candidates: 4, deadline: '2025-01-15' },
        { id: 2, title: 'DevOps Engineer', status: 'Active', candidates: 3, deadline: '2025-01-20' },
        { id: 3, title: 'UI/UX Designer', status: 'In Review', candidates: 5, deadline: '2025-01-25' }
    ];

    const recentActivities = [
        { id: 1, type: 'submission', message: '4 candidates submitted for Senior React Developer', time: '2 hours ago' },
        { id: 2, type: 'interview', message: 'Interview scheduled for DevOps Engineer position', time: '5 hours ago' },
        { id: 3, type: 'hired', message: 'Candidate joined for UI/UX Designer role', time: '1 day ago' },
        { id: 4, type: 'document', message: 'Monthly report generated', time: '2 days ago' }
    ];

    const documents = [
        { id: 1, name: 'Service Agreement', date: '2025-12-22', type: 'PDF' },
        { id: 2, name: 'Monthly Report - December', date: '2025-12-20', type: 'PDF' },
        { id: 3, name: 'Compliance Documents', date: '2025-12-22', type: 'ZIP' }
    ];

    const handleNewRequirementSubmit = (e) => {
        e.preventDefault();
        // Here you would typically send the data to your backend
        console.log('New Requirement:', newRequirement);
        alert('Requirement submitted successfully! Our team will review it and get back to you within 24 hours.');
        setShowNewRequirementModal(false);
        // Reset form
        setNewRequirement({
            jobTitle: '',
            department: '',
            location: '',
            employmentType: '',
            experience: '',
            positions: '',
            budget: '',
            urgency: '',
            description: ''
        });
    };

    return (
        <div className="client-dashboard-page">
            <Header />

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h1>Welcome Back!</h1>
                            <p>Client ID: <strong>{clientId || 'CLI12345678'}</strong></p>
                        </div>
                        <Button
                            icon={<Briefcase size={18} />}
                            onClick={() => setShowNewRequirementModal(true)}
                        >
                            New Requirement
                        </Button>
                    </div>

                    {/* Stats Grid */}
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
                        {/* Active Requirements */}
                        <Card className="requirements-card">
                            <CardHeader>
                                <h2>Active Requirements</h2>
                                <Button variant="ghost" size="sm">View All</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="requirements-list">
                                    {requirements.map((req) => (
                                        <div key={req.id} className="requirement-item">
                                            <div className="requirement-header">
                                                <h3>{req.title}</h3>
                                                <span className={`status-badge status-${req.status.toLowerCase().replace(' ', '-')}`}>
                                                    {req.status}
                                                </span>
                                            </div>
                                            <div className="requirement-meta">
                                                <div className="meta-item">
                                                    <Users size={16} />
                                                    <span>{req.candidates} candidates</span>
                                                </div>
                                                <div className="meta-item">
                                                    <Calendar size={16} />
                                                    <span>Due: {req.deadline}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        {/* Recent Activity */}
                        <Card className="activity-card">
                            <CardHeader>
                                <h2>Recent Activity</h2>
                            </CardHeader>
                            <CardBody>
                                <div className="activity-list">
                                    {recentActivities.map((activity) => (
                                        <div key={activity.id} className="activity-item">
                                            <div className={`activity-icon activity-${activity.type}`}>
                                                {activity.type === 'submission' && <Users size={16} />}
                                                {activity.type === 'interview' && <Calendar size={16} />}
                                                {activity.type === 'hired' && <CheckCircle size={16} />}
                                                {activity.type === 'document' && <FileText size={16} />}
                                            </div>
                                            <div className="activity-content">
                                                <p>{activity.message}</p>
                                                <span className="activity-time">{activity.time}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    <div className="dashboard-grid">
                        {/* SLA Tracking */}
                        <Card className="sla-card">
                            <CardHeader>
                                <h2>SLA Performance</h2>
                            </CardHeader>
                            <CardBody>
                                <div className="sla-list">
                                    <div className="sla-item">
                                        <div className="sla-info">
                                            <label>Candidate Submission</label>
                                            <span>3-5 business days</span>
                                        </div>
                                        <div className="sla-status on-track">
                                            <TrendingUp size={16} />
                                            <span>On Track</span>
                                        </div>
                                    </div>
                                    <div className="sla-item">
                                        <div className="sla-info">
                                            <label>Response Time</label>
                                            <span>24 hours</span>
                                        </div>
                                        <div className="sla-status on-track">
                                            <CheckCircle size={16} />
                                            <span>Met</span>
                                        </div>
                                    </div>
                                    <div className="sla-item">
                                        <div className="sla-info">
                                            <label>Weekly Report</label>
                                            <span>Every Friday</span>
                                        </div>
                                        <div className="sla-status on-track">
                                            <CheckCircle size={16} />
                                            <span>Delivered</span>
                                        </div>
                                    </div>
                                </div>
                            </CardBody>
                        </Card>

                        {/* Documents */}
                        <Card className="documents-card">
                            <CardHeader>
                                <h2>Documents</h2>
                                <Button variant="ghost" size="sm">View All</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="documents-list">
                                    {documents.map((doc) => (
                                        <div key={doc.id} className="document-item">
                                            <div className="document-info">
                                                <FileText size={20} />
                                                <div>
                                                    <h4>{doc.name}</h4>
                                                    <span>{doc.date}</span>
                                                </div>
                                            </div>
                                            <button className="download-btn">
                                                <Download size={16} />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Messages */}
                    <Card className="messages-card">
                        <CardHeader>
                            <h2>Messages</h2>
                            <Button variant="ghost" size="sm" icon={<MessageSquare size={16} />}>
                                New Message
                            </Button>
                        </CardHeader>
                        <CardBody>
                            <div className="messages-list">
                                <div className="message-item unread">
                                    <div className="message-avatar">
                                        <Users size={20} />
                                    </div>
                                    <div className="message-content">
                                        <div className="message-header">
                                            <strong>Sarah Johnson</strong>
                                            <span className="message-time">10 min ago</span>
                                        </div>
                                        <p className="message-role">Account Manager</p>
                                        <p className="message-text">Welcome aboard! I'll be your dedicated account manager. Let me know if you need any assistance with your requirements.</p>
                                    </div>
                                    <div className="unread-badge">New</div>
                                </div>

                                <div className="message-item">
                                    <div className="message-avatar">
                                        <CheckCircle size={20} />
                                    </div>
                                    <div className="message-content">
                                        <div className="message-header">
                                            <strong>Operations Team</strong>
                                            <span className="message-time">2 hours ago</span>
                                        </div>
                                        <p className="message-role">System Notification</p>
                                        <p className="message-text">Your compliance documents have been verified successfully. You can now submit hiring requirements.</p>
                                    </div>
                                </div>

                                <div className="message-item">
                                    <div className="message-avatar">
                                        <FileText size={20} />
                                    </div>
                                    <div className="message-content">
                                        <div className="message-header">
                                            <strong>System</strong>
                                            <span className="message-time">1 day ago</span>
                                        </div>
                                        <p className="message-role">Automated Message</p>
                                        <p className="message-text">Your onboarding is complete! Welcome kit has been sent to your email.</p>
                                    </div>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* New Requirement Modal */}
            {showNewRequirementModal && (
                <div className="modal-overlay" onClick={() => setShowNewRequirementModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>Create New Requirement</h2>
                            <button className="modal-close" onClick={() => setShowNewRequirementModal(false)}>
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleNewRequirementSubmit} className="modal-body">
                            <div className="form-grid">
                                <Input
                                    label="Job Title"
                                    type="text"
                                    required
                                    value={newRequirement.jobTitle}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, jobTitle: e.target.value })}
                                    placeholder="e.g., Senior React Developer"
                                />

                                <Input
                                    label="Department"
                                    type="text"
                                    required
                                    value={newRequirement.department}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, department: e.target.value })}
                                    placeholder="e.g., Engineering"
                                />

                                <Input
                                    label="Location"
                                    type="text"
                                    required
                                    value={newRequirement.location}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, location: e.target.value })}
                                    placeholder="e.g., Bangalore"
                                />

                                <Select
                                    label="Employment Type"
                                    required
                                    value={newRequirement.employmentType}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, employmentType: e.target.value })}
                                >
                                    <option value="">Select Type</option>
                                    <option value="contract">Contract</option>
                                    <option value="permanent">Permanent</option>
                                    <option value="contract-to-hire">Contract to Hire</option>
                                </Select>

                                <Input
                                    label="Experience Required"
                                    type="text"
                                    required
                                    value={newRequirement.experience}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, experience: e.target.value })}
                                    placeholder="e.g., 5-8 years"
                                />

                                <Input
                                    label="Number of Positions"
                                    type="number"
                                    required
                                    value={newRequirement.positions}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, positions: e.target.value })}
                                    placeholder="e.g., 2"
                                />

                                <Input
                                    label="Budget (Annual CTC)"
                                    type="text"
                                    required
                                    value={newRequirement.budget}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, budget: e.target.value })}
                                    placeholder="e.g., 15-20 LPA"
                                />

                                <Select
                                    label="Urgency"
                                    required
                                    value={newRequirement.urgency}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, urgency: e.target.value })}
                                >
                                    <option value="">Select Urgency</option>
                                    <option value="immediate">Immediate (Within 1 week)</option>
                                    <option value="high">High (Within 2 weeks)</option>
                                    <option value="medium">Medium (Within 1 month)</option>
                                    <option value="low">Low (Flexible)</option>
                                </Select>
                            </div>

                            <div className="form-full-width">
                                <label>Job Description</label>
                                <textarea
                                    required
                                    value={newRequirement.description}
                                    onChange={(e) => setNewRequirement({ ...newRequirement, description: e.target.value })}
                                    placeholder="Provide detailed job description, responsibilities, and requirements..."
                                    rows="6"
                                />
                            </div>

                            <div className="modal-footer">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setShowNewRequirementModal(false)}
                                >
                                    Cancel
                                </Button>
                                <Button type="submit" icon={<CheckCircle size={18} />}>
                                    Submit Requirement
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ClientDashboard;
