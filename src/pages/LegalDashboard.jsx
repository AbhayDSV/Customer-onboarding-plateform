import React from 'react';
import { FileText, CheckCircle, Clock, AlertTriangle, Download, Eye } from 'lucide-react';
import Header from '../components/layout/Header';
import Card, { CardBody, CardHeader } from '../components/ui/Card';
import Button from '../components/ui/Button';
import './LegalDashboard.css';

const LegalDashboard = () => {
    const stats = [
        { label: 'Pending Review', value: '12', icon: <Clock size={24} />, color: 'warning' },
        { label: 'Approved This Month', value: '28', icon: <CheckCircle size={24} />, color: 'success' },
        { label: 'Compliance Issues', value: '3', icon: <AlertTriangle size={24} />, color: 'error' },
        { label: 'Total Agreements', value: '156', icon: <FileText size={24} />, color: 'primary' }
    ];

    const pendingDocuments = [
        { id: 1, client: 'Tech Solutions Inc', type: 'Service Agreement', submitted: '2 hours ago', priority: 'High' },
        { id: 2, client: 'Global Enterprises', type: 'NDA', submitted: '1 day ago', priority: 'Medium' },
        { id: 3, client: 'StartUp Innovations', type: 'Compliance Docs', submitted: '2 days ago', priority: 'Low' }
    ];

    const complianceAlerts = [
        { id: 1, client: 'ABC Corp', issue: 'GST Certificate expired', severity: 'High', dueDate: 'Today' },
        { id: 2, client: 'XYZ Ltd', issue: 'Missing PAN Card', severity: 'Medium', dueDate: '2 days' },
        { id: 3, client: 'Tech Startup', issue: 'Incorporation certificate pending', severity: 'Low', dueDate: '5 days' }
    ];

    return (
        <div className="legal-dashboard-page">
            <Header />

            <div className="dashboard-content">
                <div className="container">
                    <div className="dashboard-header">
                        <div>
                            <h1>Legal Dashboard</h1>
                            <p>Review agreements and manage compliance</p>
                        </div>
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
                                <h2>Pending Document Review</h2>
                                <Button variant="ghost" size="sm">View All</Button>
                            </CardHeader>
                            <CardBody>
                                <div className="documents-list">
                                    {pendingDocuments.map((doc) => (
                                        <div key={doc.id} className="document-item">
                                            <div className="document-info">
                                                <FileText size={20} />
                                                <div>
                                                    <h4>{doc.client}</h4>
                                                    <p>{doc.type}</p>
                                                    <span className="submitted-time">Submitted {doc.submitted}</span>
                                                </div>
                                            </div>
                                            <span className={`priority-badge priority-${doc.priority.toLowerCase()}`}>
                                                {doc.priority}
                                            </span>
                                            <div className="document-actions">
                                                <Button variant="outline" size="sm" icon={<Eye size={14} />}>
                                                    Review
                                                </Button>
                                                <Button variant="outline" size="sm" icon={<Download size={14} />}>
                                                    Download
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardBody>
                        </Card>

                        <Card>
                            <CardHeader>
                                <h2>Compliance Alerts</h2>
                            </CardHeader>
                            <CardBody>
                                <div className="alerts-list">
                                    {complianceAlerts.map((alert) => (
                                        <div key={alert.id} className={`alert-item alert-${alert.severity.toLowerCase()}`}>
                                            <AlertTriangle size={20} />
                                            <div className="alert-content">
                                                <strong>{alert.client}</strong>
                                                <p>{alert.issue}</p>
                                                <span className="due-date">Due: {alert.dueDate}</span>
                                            </div>
                                            <Button size="sm">Resolve</Button>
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

export default LegalDashboard;
