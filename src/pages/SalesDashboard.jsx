import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Users,
    TrendingUp,
    Clock,
    CheckCircle,
    Phone,
    Mail,
    Calendar,
    FileText,
    AlertCircle,
    Search
} from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import './SalesDashboard.css';
import '../styles/modal.css';

const SalesDashboard = () => {
    const navigate = useNavigate();
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedLead, setSelectedLead] = useState(null);
    const [showLeadModal, setShowLeadModal] = useState(false);
    const [showAddLeadModal, setShowAddLeadModal] = useState(false);
    const [filterPriority, setFilterPriority] = useState('all');

    // Mock data
    const stats = [
        { label: 'Total Leads', value: '48', icon: <Users size={24} />, color: 'primary', trend: '+12%' },
        { label: 'Active Onboarding', value: '15', icon: <Clock size={24} />, color: 'warning', trend: '+5%' },
        { label: 'Completed This Month', value: '8', icon: <CheckCircle size={24} />, color: 'success', trend: '+25%' },
        { label: 'Conversion Rate', value: '67%', icon: <TrendingUp size={24} />, color: 'secondary', trend: '+8%' }
    ];

    const allLeads = [
        {
            id: 1,
            company: 'Tech Solutions Inc',
            contact: 'John Doe',
            email: 'john@techsolutions.com',
            phone: '+91 98765 43210',
            stage: 'Proposal Sent',
            priority: 'High',
            lastContact: '2 hours ago',
            nextAction: 'Follow-up call scheduled',
            industry: 'IT Services',
            size: '500-1000',
            requirements: '5 React Developers'
        },
        {
            id: 2,
            company: 'Global Enterprises',
            contact: 'Jane Smith',
            email: 'jane@global.com',
            phone: '+91 98765 43211',
            stage: 'Agreement Review',
            priority: 'Medium',
            lastContact: '1 day ago',
            nextAction: 'Waiting for signature',
            industry: 'Manufacturing',
            size: '1000+',
            requirements: '3 DevOps Engineers'
        },
        {
            id: 3,
            company: 'StartUp Innovations',
            contact: 'Mike Johnson',
            email: 'mike@startup.com',
            phone: '+91 98765 43212',
            stage: 'Initial Contact',
            priority: 'Low',
            lastContact: '3 days ago',
            nextAction: 'Send proposal',
            industry: 'Technology',
            size: '50-100',
            requirements: '2 UI/UX Designers'
        }
    ];

    const recentActivities = [
        { id: 1, type: 'call', message: 'Called Tech Solutions Inc - Discussed pricing', time: '2 hours ago' },
        { id: 2, type: 'email', message: 'Sent proposal to Global Enterprises', time: '5 hours ago' },
        { id: 3, type: 'meeting', message: 'Meeting with StartUp Innovations scheduled', time: '1 day ago' },
        { id: 4, type: 'won', message: 'Deal closed with ABC Corp - 10 positions', time: '2 days ago' }
    ];

    // Filter leads
    const filteredLeads = allLeads.filter(lead => {
        const matchesSearch = lead.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.contact.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesPriority = filterPriority === 'all' || lead.priority.toLowerCase() === filterPriority;
        return matchesSearch && matchesPriority;
    });

    const handleViewDetails = (lead) => {
        setSelectedLead(lead);
        setShowLeadModal(true);
    };

    const handleCall = (lead) => {
        alert(`Calling ${lead.contact} at ${lead.phone}...`);
    };

    const handleEmail = (lead) => {
        alert(`Opening email to ${lead.email}...`);
    };

    const handleAddLead = () => {
        setShowAddLeadModal(true);
    };

    const handleCloseModal = () => {
        setShowLeadModal(false);
        setSelectedLead(null);
    };

    return (
        <div className="sales-dashboard-page">
            <Header />

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h1>Sales Dashboard</h1>
                            <p>Manage leads and track conversions</p>
                        </div>
                        <Button icon={<Users size={18} />} onClick={handleAddLead}>
                            Add New Lead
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
                                        <div className="stat-trend">{stat.trend}</div>
                                    </div>
                                </CardBody>
                            </Card>
                        ))}
                    </div>

                    <div className="dashboard-grid">
                        {/* Leads Pipeline */}
                        <Card className="leads-card">
                            <CardHeader>
                                <h2>Active Leads Pipeline</h2>
                                <Input
                                    placeholder="Search leads..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    icon={<Search size={16} />}
                                />
                            </CardHeader>
                            <CardBody>
                                <div className="leads-list">
                                    {filteredLeads.map((lead) => (
                                        <div key={lead.id} className="lead-item">
                                            <div className="lead-header">
                                                <div>
                                                    <h3>{lead.company}</h3>
                                                    <p className="lead-contact">{lead.contact}</p>
                                                </div>
                                                <span className={`priority-badge priority-${lead.priority.toLowerCase()}`}>
                                                    {lead.priority}
                                                </span>
                                            </div>
                                            <div className="lead-details">
                                                <div className="detail-item">
                                                    <Mail size={14} />
                                                    <span>{lead.email}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <Phone size={14} />
                                                    <span>{lead.phone}</span>
                                                </div>
                                            </div>
                                            <div className="lead-status">
                                                <span className="stage-badge">{lead.stage}</span>
                                                <span className="last-contact">Last contact: {lead.lastContact}</span>
                                            </div>
                                            <div className="lead-action">
                                                <AlertCircle size={14} />
                                                <span>{lead.nextAction}</span>
                                            </div>
                                            <div className="lead-buttons">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    icon={<Phone size={14} />}
                                                    onClick={() => handleCall(lead)}
                                                >
                                                    Call
                                                </Button>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    icon={<Mail size={14} />}
                                                    onClick={() => handleEmail(lead)}
                                                >
                                                    Email
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    onClick={() => handleViewDetails(lead)}
                                                >
                                                    View Details
                                                </Button>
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
                                                {activity.type === 'call' && <Phone size={16} />}
                                                {activity.type === 'email' && <Mail size={16} />}
                                                {activity.type === 'meeting' && <Calendar size={16} />}
                                                {activity.type === 'won' && <CheckCircle size={16} />}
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

                    {/* Tasks */}
                    <Card>
                        <CardHeader>
                            <h2>Today's Tasks</h2>
                            <Button variant="ghost" size="sm">View All</Button>
                        </CardHeader>
                        <CardBody>
                            <div className="tasks-list">
                                <div className="task-item">
                                    <input type="checkbox" />
                                    <div>
                                        <strong>Follow up with Tech Solutions Inc</strong>
                                        <p>Discuss final pricing and close the deal</p>
                                    </div>
                                    <span className="task-time">10:00 AM</span>
                                </div>
                                <div className="task-item">
                                    <input type="checkbox" />
                                    <div>
                                        <strong>Send proposal to new lead</strong>
                                        <p>Prepare and send customized proposal</p>
                                    </div>
                                    <span className="task-time">2:00 PM</span>
                                </div>
                                <div className="task-item">
                                    <input type="checkbox" />
                                    <div>
                                        <strong>Weekly team meeting</strong>
                                        <p>Review pipeline and targets</p>
                                    </div>
                                    <span className="task-time">4:00 PM</span>
                                </div>
                            </div>
                        </CardBody>
                    </Card>
                </div>
            </div>

            {/* Lead Details Modal */}
            {showLeadModal && selectedLead && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h2>{selectedLead.company}</h2>
                            <button className="modal-close" onClick={handleCloseModal}>×</button>
                        </div>
                        <div className="modal-body">
                            <div className="detail-section">
                                <h3>Contact Information</h3>
                                <p><strong>Name:</strong> {selectedLead.contact}</p>
                                <p><strong>Email:</strong> {selectedLead.email}</p>
                                <p><strong>Phone:</strong> {selectedLead.phone}</p>
                            </div>
                            <div className="detail-section">
                                <h3>Company Details</h3>
                                <p><strong>Industry:</strong> {selectedLead.industry}</p>
                                <p><strong>Company Size:</strong> {selectedLead.size} employees</p>
                                <p><strong>Requirements:</strong> {selectedLead.requirements}</p>
                            </div>
                            <div className="detail-section">
                                <h3>Lead Status</h3>
                                <p><strong>Stage:</strong> {selectedLead.stage}</p>
                                <p><strong>Priority:</strong> {selectedLead.priority}</p>
                                <p><strong>Last Contact:</strong> {selectedLead.lastContact}</p>
                                <p><strong>Next Action:</strong> {selectedLead.nextAction}</p>
                            </div>
                        </div>
                        <div className="modal-footer">
                            <Button variant="outline" onClick={handleCloseModal}>Close</Button>
                            <Button onClick={() => handleCall(selectedLead)}>Call Now</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SalesDashboard;
