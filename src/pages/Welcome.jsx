import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
    UserPlus,
    Building2,
    Briefcase,
    FileText,
    FileSignature,
    Shield,
    CheckCircle2,
    ArrowRight,
    Clock
} from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import './Welcome.css';

const Welcome = () => {
    const navigate = useNavigate();

    const steps = [
        { icon: <UserPlus size={32} />, title: 'Registration', description: 'Create your account' },
        { icon: <Building2 size={32} />, title: 'Company Details', description: 'Share your organization info' },
        { icon: <Briefcase size={32} />, title: 'Hiring Requirement', description: 'Define your staffing needs' },
        { icon: <FileText size={32} />, title: 'Proposal & Commercial', description: 'Review our offering' },
        { icon: <FileSignature size={32} />, title: 'Agreement', description: 'Sign the contract digitally' },
        { icon: <Shield size={32} />, title: 'Compliance', description: 'Upload required documents' },
        { icon: <FileText size={32} />, title: 'Process Document', description: 'Finalize operational details' },
        { icon: <CheckCircle2 size={32} />, title: 'Activation', description: 'Get your Client ID' }
    ];

    return (
        <div className="welcome-page">
            <div className="welcome-hero">
                <div className="welcome-hero-content">
                    <h1 className="welcome-title animate-fadeIn">
                        Welcome to Digital Client Onboarding
                    </h1>
                    <p className="welcome-subtitle animate-fadeIn">
                        Transform your staffing journey with our streamlined, digital-first onboarding experience
                    </p>
                    <div className="welcome-stats animate-fadeIn">
                        <div className="welcome-stat">
                            <Clock size={24} />
                            <div>
                                <div className="stat-value">15-20 min</div>
                                <div className="stat-label">Estimated Time</div>
                            </div>
                        </div>
                        <div className="welcome-stat">
                            <CheckCircle2 size={24} />
                            <div>
                                <div className="stat-value">8 Steps</div>
                                <div className="stat-label">Simple Process</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="welcome-content">
                <div className="container">
                    <div className="welcome-section">
                        <h2 className="section-title">Your Onboarding Journey</h2>
                        <p className="section-description">
                            Follow these simple steps to become an active client and start hiring top talent
                        </p>

                        <div className="steps-grid">
                            {steps.map((step, index) => (
                                <Card key={index} className="step-card" hover>
                                    <div className="step-number">{index + 1}</div>
                                    <div className="step-icon">{step.icon}</div>
                                    <h3 className="step-title">{step.title}</h3>
                                    <p className="step-description">{step.description}</p>
                                </Card>
                            ))}
                        </div>
                    </div>

                    <div className="welcome-benefits">
                        <h2 className="section-title">Why Choose Our Platform?</h2>
                        <div className="benefits-grid">
                            <div className="benefit-item">
                                <div className="benefit-icon">⚡</div>
                                <h3>Fast & Efficient</h3>
                                <p>Complete onboarding in under 20 minutes</p>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">🔒</div>
                                <h3>Secure & Compliant</h3>
                                <p>Bank-grade security for your data</p>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">📱</div>
                                <h3>Fully Digital</h3>
                                <p>No paperwork, no hassle</p>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">🎯</div>
                                <h3>Transparent Process</h3>
                                <p>Track your progress every step</p>
                            </div>
                        </div>
                    </div>

                    <div className="welcome-cta">
                        <Button
                            size="lg"
                            onClick={() => navigate('/register')}
                            icon={<ArrowRight size={20} />}
                        >
                            Start Onboarding
                        </Button>
                        <p className="cta-note">
                            Already have an account? <a href="/login">Sign in here</a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Welcome;
