import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Sparkles, ArrowRight, Download } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import Button from '../components/ui/Button';
import jsPDF from 'jspdf';
import './Activation.css';

const Activation = () => {
    const navigate = useNavigate();
    const { completeOnboarding, companyProfile, hiringRequirement } = useOnboarding();
    const [clientId, setClientId] = useState('');
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        // Generate Client ID
        const generatedId = `CLI${Date.now().toString().slice(-8)}`;
        setClientId(generatedId);
        completeOnboarding(generatedId);
        setShowConfetti(true);

        // Hide confetti after animation
        setTimeout(() => setShowConfetti(false), 3000);
    }, []);

    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // Header
        doc.setFontSize(24);
        doc.setTextColor(37, 99, 235);
        doc.text('WELCOME TO STAFFING PLATFORM', 105, 20, { align: 'center' });

        doc.setFontSize(14);
        doc.setTextColor(100, 100, 100);
        doc.text('Client Onboarding Welcome Kit', 105, 30, { align: 'center' });

        // Line separator
        doc.setDrawColor(37, 99, 235);
        doc.setLineWidth(0.5);
        doc.line(20, 35, 190, 35);

        let yPos = 50;

        // Client ID Section
        doc.setFontSize(16);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text('YOUR CLIENT ID', 20, yPos);
        yPos += 10;

        doc.setFontSize(20);
        doc.setTextColor(37, 99, 235);
        doc.text(clientId, 20, yPos);
        yPos += 15;

        // Welcome Message
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text('WELCOME MESSAGE', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(60, 60, 60);
        const welcomeText = 'Thank you for choosing our staffing services! We are excited to partner with you and help you find the best talent for your organization.';
        const splitWelcome = doc.splitTextToSize(welcomeText, 170);
        doc.text(splitWelcome, 20, yPos);
        yPos += splitWelcome.length * 7 + 10;

        // Next Steps
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'bold');
        doc.text('NEXT STEPS', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        const steps = [
            '1. Access your dashboard using your Client ID',
            '2. Submit your hiring requirements',
            '3. Review candidate profiles within 3-5 business days',
            '4. Schedule interviews with shortlisted candidates',
            '5. Track progress and communicate with your account manager'
        ];

        steps.forEach(step => {
            doc.text(step, 25, yPos);
            yPos += 7;
        });
        yPos += 10;

        // Contact Information
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('CONTACT INFORMATION', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        doc.text('Email: support@staffing.com', 25, yPos);
        yPos += 7;
        doc.text('Phone: +1 (555) 123-4567', 25, yPos);
        yPos += 7;
        doc.text('Website: www.staffingplatform.com', 25, yPos);
        yPos += 15;

        // Service Highlights
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text('OUR SERVICES', 20, yPos);
        yPos += 10;

        doc.setFontSize(11);
        doc.setFont('helvetica', 'normal');
        const services = [
            '✓ Contract Staffing',
            '✓ Permanent Hiring',
            '✓ Payroll Management',
            '✓ Background Verification',
            '✓ Onboarding Support',
            '✓ Dedicated Account Manager'
        ];

        services.forEach(service => {
            doc.text(service, 25, yPos);
            yPos += 7;
        });

        // Footer
        yPos = 280;
        doc.setFontSize(10);
        doc.setTextColor(100, 100, 100);
        doc.text('Thank you for partnering with us!', 105, yPos, { align: 'center' });

        // Save the PDF
        doc.save(`Welcome_Kit_${clientId}_${new Date().toISOString().split('T')[0]}.pdf`);
    };

    return (
        <div className="activation-page">
            <Header />

            {showConfetti && (
                <div className="confetti-container">
                    {[...Array(50)].map((_, i) => (
                        <div key={i} className="confetti" style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 3}s`,
                            backgroundColor: ['#3b82f6', '#a855f7', '#14b8a6', '#f59e0b'][Math.floor(Math.random() * 4)]
                        }} />
                    ))}
                </div>
            )}

            <div className="activation-content">
                <div className="success-animation">
                    <div className="success-circle">
                        <CheckCircle size={80} />
                    </div>
                    <Sparkles className="sparkle sparkle-1" size={24} />
                    <Sparkles className="sparkle sparkle-2" size={20} />
                    <Sparkles className="sparkle sparkle-3" size={28} />
                </div>

                <div className="activation-message">
                    <h1>Congratulations! 🎉</h1>
                    <p className="subtitle">Your account has been successfully activated</p>
                </div>

                <div className="client-id-card">
                    <label>Your Client ID</label>
                    <div className="client-id-display">
                        <span className="client-id">{clientId}</span>
                        <button
                            className="copy-btn"
                            onClick={() => {
                                navigator.clipboard.writeText(clientId);
                                alert('Client ID copied to clipboard!');
                            }}
                        >
                            Copy
                        </button>
                    </div>
                    <p className="id-note">Please save this ID for future reference</p>
                </div>

                <div className="next-steps-section">
                    <h2>What's Next?</h2>
                    <div className="steps-grid">
                        <div className="next-step-card">
                            <div className="step-icon">📋</div>
                            <h3>Submit Requirements</h3>
                            <p>Start submitting your hiring requirements through the dashboard</p>
                        </div>
                        <div className="next-step-card">
                            <div className="step-icon">👥</div>
                            <h3>Review Candidates</h3>
                            <p>We'll send you qualified candidates within 3-5 business days</p>
                        </div>
                        <div className="next-step-card">
                            <div className="step-icon">📊</div>
                            <h3>Track Progress</h3>
                            <p>Monitor all activities and SLAs from your dashboard</p>
                        </div>
                        <div className="next-step-card">
                            <div className="step-icon">💬</div>
                            <h3>Stay Connected</h3>
                            <p>Your dedicated account manager will reach out soon</p>
                        </div>
                    </div>
                </div>

                <div className="activation-actions">
                    <Button
                        size="lg"
                        icon={<ArrowRight size={20} />}
                        onClick={() => navigate('/client-dashboard')}
                    >
                        Go to Dashboard
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        icon={<Download size={20} />}
                        onClick={handleDownloadPDF}
                    >
                        Download Welcome Kit
                    </Button>
                </div>

                <div className="support-note">
                    <p>Need help? Contact your account manager or email us at support@staffing.com</p>
                </div>
            </div>
        </div>
    );
};

export default Activation;
