import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileText, Download, CheckCircle, Phone } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import jsPDF from 'jspdf';
import './Proposal.css';

const Proposal = () => {
    const navigate = useNavigate();
    const { saveData, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [action, setAction] = useState(null);

    // Mock proposal data
    const proposalData = {
        version: '1.0',
        date: new Date().toLocaleDateString(),
        pricing: {
            model: 'Cost Plus Model',
            margin: '12%',
            paymentTerms: 'Net 30 days'
        },
        sla: {
            candidateSubmission: '3-5 business days',
            replacement: '30 days',
            support: '24/7 email & phone'
        }
    };

    const handleAccept = async () => {
        setLoading(true);
        setAction('accept');

        saveData({
            proposal: { ...proposalData, status: 'accepted', acceptedAt: new Date().toISOString() }
        });

        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/agreement');
        }, 1500);
    };

    const handleRequestCallback = () => {
        setAction('callback');
        saveData({
            proposal: { ...proposalData, status: 'callback_requested', requestedAt: new Date().toISOString() }
        });
        alert('Callback request submitted! Our sales team will contact you within 24 hours.');
    };

    const handleDownload = () => {
        const doc = new jsPDF();

        // Set font
        doc.setFont('helvetica');

        // Title
        doc.setFontSize(20);
        doc.setTextColor(37, 99, 235); // Blue color
        doc.text('STAFFING PLATFORM', 105, 20, { align: 'center' });

        doc.setFontSize(16);
        doc.text('Commercial Proposal', 105, 30, { align: 'center' });

        // Version and Date
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text(`Version ${proposalData.version} | Date: ${proposalData.date}`, 105, 40, { align: 'center' });

        // Line separator
        doc.setDrawColor(37, 99, 235);
        doc.setLineWidth(0.5);
        doc.line(20, 45, 190, 45);

        let yPos = 55;

        // Commercial Summary Section
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text('COMMERCIAL SUMMARY', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text(`Pricing Model: ${proposalData.pricing.model}`, 25, yPos);
        yPos += 7;
        doc.text(`Service Margin: ${proposalData.pricing.margin}`, 25, yPos);
        yPos += 7;
        doc.text(`Payment Terms: ${proposalData.pricing.paymentTerms}`, 25, yPos);
        yPos += 15;

        // SLA Section
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('SERVICE LEVEL AGREEMENT (SLA)', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text(`✓ Candidate Submission: ${proposalData.sla.candidateSubmission}`, 25, yPos);
        yPos += 7;
        doc.text(`✓ Replacement Guarantee: ${proposalData.sla.replacement}`, 25, yPos);
        yPos += 7;
        doc.text(`✓ Support Availability: ${proposalData.sla.support}`, 25, yPos);
        yPos += 15;

        // Scope of Services
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('SCOPE OF SERVICES', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        const services = [
            'End-to-end recruitment process management',
            'Candidate screening and shortlisting',
            'Background verification and reference checks',
            'Onboarding support and documentation',
            'Payroll processing and compliance management',
            'Dedicated account manager',
            'Monthly performance reports'
        ];

        services.forEach(service => {
            doc.text(`• ${service}`, 25, yPos);
            yPos += 7;
        });
        yPos += 8;

        // Terms & Conditions
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('TERMS & CONDITIONS', 20, yPos);
        yPos += 10;

        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        const terms = [
            'This proposal is valid for 30 days from the date of issue',
            'Pricing is subject to change based on volume and duration',
            'All statutory compliances will be maintained as per applicable laws',
            'Confidentiality and data protection as per agreement',
            'Either party may terminate with 30 days written notice'
        ];

        terms.forEach(term => {
            doc.text(`• ${term}`, 25, yPos);
            yPos += 6;
        });

        // Footer
        yPos = 280;
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text('Thank you for considering our proposal!', 105, yPos, { align: 'center' });

        // Save the PDF
        doc.save(`Staffing_Proposal_${proposalData.version}_${new Date().toISOString().split('T')[0]}.pdf`);
    };

    return (
        <div className="proposal-page">
            <Header />
            <ProgressTracker currentStep={4} />

            <div className="proposal-content">
                <div className="page-header">
                    <h1>Proposal & Commercial Terms</h1>
                    <p>Review our offering and pricing</p>
                </div>

                <Card className="proposal-card">
                    <CardBody>
                        <div className="proposal-header">
                            <div className="proposal-meta">
                                <span className="proposal-version">Version {proposalData.version}</span>
                                <span className="proposal-date">{proposalData.date}</span>
                            </div>
                            <Button
                                variant="outline"
                                size="sm"
                                icon={<Download size={16} />}
                                onClick={handleDownload}
                            >
                                Download PDF
                            </Button>
                        </div>

                        <div className="proposal-section">
                            <h2>Commercial Summary</h2>
                            <div className="proposal-grid">
                                <div className="proposal-item">
                                    <label>Pricing Model</label>
                                    <value>{proposalData.pricing.model}</value>
                                </div>
                                <div className="proposal-item">
                                    <label>Service Margin</label>
                                    <value>{proposalData.pricing.margin}</value>
                                </div>
                                <div className="proposal-item">
                                    <label>Payment Terms</label>
                                    <value>{proposalData.pricing.paymentTerms}</value>
                                </div>
                            </div>
                        </div>

                        <div className="proposal-section">
                            <h2>Service Level Agreement (SLA)</h2>
                            <div className="sla-list">
                                <div className="sla-item">
                                    <CheckCircle size={20} className="sla-icon" />
                                    <div>
                                        <strong>Candidate Submission</strong>
                                        <p>{proposalData.sla.candidateSubmission}</p>
                                    </div>
                                </div>
                                <div className="sla-item">
                                    <CheckCircle size={20} className="sla-icon" />
                                    <div>
                                        <strong>Replacement Guarantee</strong>
                                        <p>{proposalData.sla.replacement}</p>
                                    </div>
                                </div>
                                <div className="sla-item">
                                    <CheckCircle size={20} className="sla-icon" />
                                    <div>
                                        <strong>Support Availability</strong>
                                        <p>{proposalData.sla.support}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="proposal-section">
                            <h2>Scope of Services</h2>
                            <ul className="scope-list">
                                <li>End-to-end recruitment process management</li>
                                <li>Candidate screening and shortlisting</li>
                                <li>Background verification and reference checks</li>
                                <li>Onboarding support and documentation</li>
                                <li>Payroll processing and compliance management</li>
                                <li>Dedicated account manager</li>
                                <li>Monthly performance reports</li>
                            </ul>
                        </div>

                        <div className="proposal-section">
                            <h2>Terms & Conditions</h2>
                            <div className="terms-box">
                                <p>• This proposal is valid for 30 days from the date of issue</p>
                                <p>• Pricing is subject to change based on volume and duration</p>
                                <p>• All statutory compliances will be maintained as per applicable laws</p>
                                <p>• Confidentiality and data protection as per agreement</p>
                                <p>• Either party may terminate with 30 days written notice</p>
                            </div>
                        </div>
                    </CardBody>
                </Card>

                <div className="proposal-actions">
                    <Button
                        variant="outline"
                        size="lg"
                        icon={<Phone size={18} />}
                        onClick={handleRequestCallback}
                        disabled={loading}
                    >
                        Request Call Back
                    </Button>
                    <Button
                        size="lg"
                        icon={<CheckCircle size={18} />}
                        onClick={handleAccept}
                        loading={loading && action === 'accept'}
                    >
                        Accept Proposal
                    </Button>
                </div>


                <div className="proposal-note">
                    <p>By accepting this proposal, you agree to proceed with the agreement signing process.</p>
                </div>
            </div>
        </div>
    );
};

export default Proposal;
