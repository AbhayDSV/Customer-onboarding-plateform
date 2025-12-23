import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { FileSignature, Download, CheckCircle, X } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import './Agreement.css';

const Agreement = () => {
    const navigate = useNavigate();
    const { saveData, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [showSignatureModal, setShowSignatureModal] = useState(false);
    const [signature, setSignature] = useState(null);
    const [isSigned, setIsSigned] = useState(false);
    const canvasRef = useRef(null);
    const [isDrawing, setIsDrawing] = useState(false);

    // Mock agreement content
    const agreementContent = `
    STAFFING SERVICES AGREEMENT
    
    This Agreement is entered into on ${new Date().toLocaleDateString()} between:
    
    SERVICE PROVIDER: [Staffing Company Name]
    CLIENT: [Client Company Name]
    
    1. SCOPE OF SERVICES
    The Service Provider agrees to provide staffing and recruitment services as outlined in the attached proposal.
    
    2. TERMS AND CONDITIONS
    2.1 Service Fee: As per the pricing model agreed in the commercial proposal
    2.2 Payment Terms: Net 30 days from invoice date
    2.3 Contract Duration: As specified in the hiring requirement
    
    3. OBLIGATIONS OF SERVICE PROVIDER
    3.1 Provide qualified candidates as per job requirements
    3.2 Conduct background verification and reference checks
    3.3 Ensure compliance with all statutory requirements
    3.4 Provide replacement guarantee as per SLA
    
    4. OBLIGATIONS OF CLIENT
    4.1 Provide accurate job descriptions and requirements
    4.2 Timely payment of invoices
    4.3 Provide necessary access and information
    4.4 Notify of any changes in requirements
    
    5. CONFIDENTIALITY
    Both parties agree to maintain confidentiality of all information shared during the engagement.
    
    6. TERMINATION
    Either party may terminate this agreement with 30 days written notice.
    
    7. GOVERNING LAW
    This agreement shall be governed by the laws of India.
  `;

    const startDrawing = (e) => {
        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ctx = canvas.getContext('2d');
        ctx.beginPath();
        ctx.moveTo(x, y);
        setIsDrawing(true);
    };

    const draw = (e) => {
        if (!isDrawing) return;

        const canvas = canvasRef.current;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const ctx = canvas.getContext('2d');
        ctx.lineTo(x, y);
        ctx.strokeStyle = '#000';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.stroke();
    };

    const stopDrawing = () => {
        setIsDrawing(false);
    };

    const clearSignature = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    const saveSignature = () => {
        const canvas = canvasRef.current;
        const signatureData = canvas.toDataURL();
        setSignature(signatureData);
        setIsSigned(true);
        setShowSignatureModal(false);
    };

    const handleSubmit = async () => {
        if (!isSigned) {
            alert('Please sign the agreement before proceeding');
            return;
        }

        setLoading(true);

        saveData({
            agreement: {
                content: agreementContent,
                signature: signature,
                signedAt: new Date().toISOString(),
                ipAddress: '192.168.1.1', // Mock IP
                status: 'signed'
            }
        });

        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/compliance');
        }, 1500);
    };

    return (
        <div className="agreement-page">
            <Header />
            <ProgressTracker currentStep={5} />

            <div className="agreement-content">
                <div className="page-header">
                    <h1>Agreement & E-Signature</h1>
                    <p>Review and sign the service agreement</p>
                </div>

                <Card className="agreement-card">
                    <CardBody>
                        <div className="agreement-header">
                            <h2>Staffing Services Agreement</h2>
                            <Button
                                variant="outline"
                                size="sm"
                                icon={<Download size={16} />}
                                onClick={() => alert('Agreement PDF downloaded!')}
                            >
                                Download
                            </Button>
                        </div>

                        <div className="agreement-document">
                            <pre>{agreementContent}</pre>
                        </div>

                        {isSigned && signature && (
                            <div className="signature-preview">
                                <label>Your Signature:</label>
                                <div className="signature-image-wrapper">
                                    <img src={signature} alt="Signature" />
                                    <button
                                        className="signature-remove"
                                        onClick={() => {
                                            setSignature(null);
                                            setIsSigned(false);
                                        }}
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                                <div className="signature-meta">
                                    <p>Signed on: {new Date().toLocaleString()}</p>
                                    <p>IP Address: 192.168.1.1</p>
                                </div>
                            </div>
                        )}

                        {!isSigned && (
                            <div className="signature-action">
                                <Button
                                    size="lg"
                                    icon={<FileSignature size={18} />}
                                    onClick={() => setShowSignatureModal(true)}
                                >
                                    Sign Agreement
                                </Button>
                            </div>
                        )}
                    </CardBody>
                </Card>

                <div className="agreement-actions">
                    <Button
                        variant="outline"
                        onClick={() => navigate('/proposal')}
                    >
                        Back
                    </Button>
                    <Button
                        icon={<CheckCircle size={18} />}
                        onClick={handleSubmit}
                        loading={loading}
                        disabled={!isSigned}
                    >
                        Submit & Continue
                    </Button>
                </div>
            </div>

            {/* Signature Modal */}
            {showSignatureModal && (
                <div className="signature-modal-overlay">
                    <div className="signature-modal">
                        <div className="signature-modal-header">
                            <h3>Sign Agreement</h3>
                            <button onClick={() => setShowSignatureModal(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="signature-modal-body">
                            <p>Please sign in the box below:</p>
                            <canvas
                                ref={canvasRef}
                                width={500}
                                height={200}
                                className="signature-canvas"
                                onMouseDown={startDrawing}
                                onMouseMove={draw}
                                onMouseUp={stopDrawing}
                                onMouseLeave={stopDrawing}
                            />
                        </div>
                        <div className="signature-modal-footer">
                            <Button variant="outline" onClick={clearSignature}>
                                Clear
                            </Button>
                            <Button onClick={saveSignature}>
                                Save Signature
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Agreement;
