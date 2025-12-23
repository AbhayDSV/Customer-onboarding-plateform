import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, CheckCircle, AlertCircle } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Button from '../components/ui/Button';
import FileUpload from '../components/ui/FileUpload';
import Card, { CardBody } from '../components/ui/Card';
import './Compliance.css';

const Compliance = () => {
    const navigate = useNavigate();
    const { saveData, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [documents, setDocuments] = useState({
        nda: [],
        panCard: [],
        gstCertificate: [],
        incorporationCertificate: [],
        bankDetails: [],
        otherDocs: []
    });

    const requiredDocs = [
        { id: 'nda', label: 'Non-Disclosure Agreement (NDA)', required: true },
        { id: 'panCard', label: 'PAN Card', required: true },
        { id: 'gstCertificate', label: 'GST Certificate', required: false },
        { id: 'incorporationCertificate', label: 'Certificate of Incorporation', required: true },
        { id: 'bankDetails', label: 'Bank Account Details / Cancelled Cheque', required: true },
        { id: 'otherDocs', label: 'Other Regulatory Documents', required: false }
    ];

    const handleFileChange = (docId, files) => {
        setDocuments(prev => ({
            ...prev,
            [docId]: files
        }));
    };

    const isFormValid = () => {
        return requiredDocs
            .filter(doc => doc.required)
            .every(doc => documents[doc.id] && documents[doc.id].length > 0);
    };

    const getUploadedCount = () => {
        return Object.values(documents).filter(files => files.length > 0).length;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!isFormValid()) {
            alert('Please upload all required documents');
            return;
        }

        setLoading(true);

        saveData({
            complianceDocuments: {
                documents: documents,
                uploadedAt: new Date().toISOString(),
                status: 'submitted'
            }
        });

        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/process-document');
        }, 1500);
    };

    return (
        <div className="compliance-page">
            <Header />
            <ProgressTracker currentStep={6} />

            <div className="compliance-content">
                <div className="page-header">
                    <h1>Compliance & Document Upload</h1>
                    <p>Upload required documents for verification</p>
                </div>

                <div className="compliance-progress">
                    <div className="progress-info">
                        <Shield size={24} />
                        <div>
                            <strong>Upload Progress</strong>
                            <p>{getUploadedCount()} of {requiredDocs.length} documents uploaded</p>
                        </div>
                    </div>
                    <div className="progress-bar">
                        <div
                            className="progress-fill"
                            style={{ width: `${(getUploadedCount() / requiredDocs.length) * 100}%` }}
                        />
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="compliance-form">
                    <div className="documents-grid">
                        {requiredDocs.map((doc) => (
                            <Card key={doc.id} className="document-card">
                                <CardBody>
                                    <div className="document-header">
                                        <div className="document-title">
                                            <h3>{doc.label}</h3>
                                            {doc.required ? (
                                                <span className="required-badge">Required</span>
                                            ) : (
                                                <span className="optional-badge">Optional</span>
                                            )}
                                        </div>
                                        {documents[doc.id] && documents[doc.id].length > 0 && (
                                            <div className="upload-status">
                                                <CheckCircle size={20} className="status-icon success" />
                                                <span>Uploaded</span>
                                            </div>
                                        )}
                                    </div>

                                    <FileUpload
                                        key={`${doc.id}-upload`}
                                        id={`upload-${doc.id}`}
                                        files={documents[doc.id] || []}
                                        accept=".pdf,.jpg,.jpeg,.png"
                                        multiple={true}
                                        maxSize={10}
                                        onChange={(files) => handleFileChange(doc.id, files)}
                                        helperText="Accepted formats: PDF, JPG, PNG (Max 10MB per file)"
                                    />
                                </CardBody>
                            </Card>
                        ))}
                    </div>

                    <div className="compliance-note">
                        <AlertCircle size={20} />
                        <div>
                            <strong>Important Note:</strong>
                            <p>All documents will be verified by our legal team. Please ensure all documents are clear, valid, and up-to-date. You will be notified if any additional documents are required.</p>
                        </div>
                    </div>

                    <div className="form-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate('/agreement')}
                        >
                            Back
                        </Button>
                        <Button
                            type="submit"
                            loading={loading}
                            disabled={!isFormValid()}
                            icon={<CheckCircle size={18} />}
                        >
                            Submit Documents
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Compliance;
