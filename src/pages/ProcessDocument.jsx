import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, CheckCircle, Users, Clock } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import './ProcessDocument.css';

const ProcessDocument = () => {
    const navigate = useNavigate();
    const { saveData, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [clientApproved, setClientApproved] = useState(false);

    // Mock process document data
    const processData = {
        hiringWorkflow: [
            'Requirement submission by client',
            'Candidate sourcing and screening',
            'Shortlist submission within 3-5 days',
            'Client interviews and selection',
            'Background verification',
            'Offer rollout and acceptance',
            'Onboarding and joining'
        ],
        communicationProtocol: {
            primaryChannel: 'Email & Phone',
            escalationMatrix: 'SPOC → Manager → Director',
            reportingFrequency: 'Weekly status updates',
            meetingSchedule: 'Bi-weekly review calls'
        },
        slaConfirmation: {
            candidateSubmission: '3-5 business days',
            replacementPeriod: '30 days',
            responseTime: '24 hours for queries',
            reportingDeadline: 'Every Friday by 5 PM'
        },
        finalSpocs: {
            client: 'As per company profile',
            sales: 'John Doe - john@staffing.com',
            operations: 'Jane Smith - jane@staffing.com'
        }
    };

    const handleApprove = async () => {
        if (!clientApproved) {
            alert('Please confirm your approval by checking the checkbox');
            return;
        }

        setLoading(true);

        saveData({
            processDocument: {
                ...processData,
                clientApprovedAt: new Date().toISOString(),
                opsApproved: true,
                status: 'approved'
            }
        });

        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/activation');
        }, 1500);
    };

    return (
        <div className="process-document-page">
            <Header />
            <ProgressTracker currentStep={7} />

            <div className="process-document-content">
                <div className="page-header">
                    <h1>Process Documentation</h1>
                    <p>Review and approve operational processes</p>
                </div>

                <div className="pd-notice">
                    <FileText size={24} />
                    <div>
                        <strong>Process Documentation Call Completed</strong>
                        <p>This document summarizes the operational understanding from our PD call</p>
                    </div>
                </div>

                <Card>
                    <CardBody>
                        <div className="pd-section">
                            <h2>Hiring Workflow</h2>
                            <div className="workflow-steps">
                                {processData.hiringWorkflow.map((step, index) => (
                                    <div key={index} className="workflow-step">
                                        <div className="step-number">{index + 1}</div>
                                        <p>{step}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody>
                        <div className="pd-section">
                            <h2>Communication Protocol</h2>
                            <div className="protocol-grid">
                                <div className="protocol-item">
                                    <label>Primary Channel</label>
                                    <value>{processData.communicationProtocol.primaryChannel}</value>
                                </div>
                                <div className="protocol-item">
                                    <label>Escalation Matrix</label>
                                    <value>{processData.communicationProtocol.escalationMatrix}</value>
                                </div>
                                <div className="protocol-item">
                                    <label>Reporting Frequency</label>
                                    <value>{processData.communicationProtocol.reportingFrequency}</value>
                                </div>
                                <div className="protocol-item">
                                    <label>Meeting Schedule</label>
                                    <value>{processData.communicationProtocol.meetingSchedule}</value>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody>
                        <div className="pd-section">
                            <h2>SLA Confirmation</h2>
                            <div className="sla-grid">
                                <div className="sla-box">
                                    <Clock size={20} />
                                    <div>
                                        <strong>Candidate Submission</strong>
                                        <p>{processData.slaConfirmation.candidateSubmission}</p>
                                    </div>
                                </div>
                                <div className="sla-box">
                                    <Clock size={20} />
                                    <div>
                                        <strong>Replacement Period</strong>
                                        <p>{processData.slaConfirmation.replacementPeriod}</p>
                                    </div>
                                </div>
                                <div className="sla-box">
                                    <Clock size={20} />
                                    <div>
                                        <strong>Response Time</strong>
                                        <p>{processData.slaConfirmation.responseTime}</p>
                                    </div>
                                </div>
                                <div className="sla-box">
                                    <Clock size={20} />
                                    <div>
                                        <strong>Reporting Deadline</strong>
                                        <p>{processData.slaConfirmation.reportingDeadline}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <Card>
                    <CardBody>
                        <div className="pd-section">
                            <h2>Final SPOCs</h2>
                            <div className="spoc-list">
                                <div className="spoc-item">
                                    <Users size={20} />
                                    <div>
                                        <strong>Client SPOC</strong>
                                        <p>{processData.finalSpocs.client}</p>
                                    </div>
                                </div>
                                <div className="spoc-item">
                                    <Users size={20} />
                                    <div>
                                        <strong>Sales SPOC</strong>
                                        <p>{processData.finalSpocs.sales}</p>
                                    </div>
                                </div>
                                <div className="spoc-item">
                                    <Users size={20} />
                                    <div>
                                        <strong>Operations SPOC</strong>
                                        <p>{processData.finalSpocs.operations}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <div className="approval-section">
                    <div className="approval-checkbox">
                        <input
                            type="checkbox"
                            id="client-approval"
                            checked={clientApproved}
                            onChange={(e) => setClientApproved(e.target.checked)}
                        />
                        <label htmlFor="client-approval">
                            I confirm that I have reviewed and approve the above process documentation. This will serve as our operational reference.
                        </label>
                    </div>
                </div>

                <div className="form-actions">
                    <Button
                        variant="outline"
                        onClick={() => navigate('/compliance')}
                    >
                        Back
                    </Button>
                    <Button
                        icon={<CheckCircle size={18} />}
                        onClick={handleApprove}
                        loading={loading}
                        disabled={!clientApproved}
                    >
                        Approve & Continue
                    </Button>
                </div>
            </div>
        </div>
    );
};


export default ProcessDocument;
