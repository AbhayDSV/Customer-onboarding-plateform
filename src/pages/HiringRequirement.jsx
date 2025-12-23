import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Briefcase, FileText, Save } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import FileUpload from '../components/ui/FileUpload';
import Card, { CardBody } from '../components/ui/Card';
import './HiringRequirement.css';

const HiringRequirement = () => {
    const navigate = useNavigate();
    const { hiringRequirement, updateHiringRequirement, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [useSmartForm, setUseSmartForm] = useState(false);
    const [formData, setFormData] = useState({
        serviceType: '',
        jobTitle: '',
        department: '',
        location: '',
        numberOfPositions: '',
        contractDuration: '',
        expectedJoiningDate: '',
        jdFiles: [],
        skills: '',
        experienceMin: '',
        experienceMax: '',
        shiftDetails: '',
        budgetRange: '',
        ...hiringRequirement
    });

    const serviceTypeOptions = [
        { value: 'contract', label: 'Contract Staffing' },
        { value: 'payroll', label: 'Payroll / Payrolling' },
        { value: 'permanent', label: 'Permanent Hiring' }
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (files) => {
        setFormData(prev => ({ ...prev, jdFiles: files }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        updateHiringRequirement(formData);

        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/proposal');
        }, 1000);
    };

    return (
        <div className="hiring-requirement-page">
            <Header />
            <ProgressTracker currentStep={3} />

            <div className="hiring-requirement-content">
                <div className="page-header">
                    <h1>Hiring Requirement</h1>
                    <p>Tell us about your staffing needs</p>
                </div>

                <form onSubmit={handleSubmit} className="hiring-requirement-form">
                    <Card>
                        <CardBody>
                            <div className="form-section">
                                <div className="section-header">
                                    <Briefcase size={24} />
                                    <h2>Service Type & Basic Details</h2>
                                </div>

                                <div className="form-grid">
                                    <Select
                                        label="Type of Service"
                                        name="serviceType"
                                        value={formData.serviceType}
                                        onChange={handleChange}
                                        options={serviceTypeOptions}
                                        required
                                    />

                                    <Input
                                        label="Job Title"
                                        name="jobTitle"
                                        value={formData.jobTitle}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Software Engineer"
                                    />

                                    <Input
                                        label="Department"
                                        name="department"
                                        value={formData.department}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Engineering"
                                    />

                                    <Input
                                        label="Location"
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        required
                                        placeholder="e.g., Bangalore, Mumbai"
                                    />

                                    <Input
                                        label="Number of Positions"
                                        name="numberOfPositions"
                                        type="number"
                                        value={formData.numberOfPositions}
                                        onChange={handleChange}
                                        required
                                        min="1"
                                    />

                                    <Input
                                        label="Contract Duration (if applicable)"
                                        name="contractDuration"
                                        value={formData.contractDuration}
                                        onChange={handleChange}
                                        placeholder="e.g., 6 months, 1 year"
                                    />

                                    <Input
                                        label="Expected Joining Date"
                                        name="expectedJoiningDate"
                                        type="date"
                                        value={formData.expectedJoiningDate}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    <Card>
                        <CardBody>
                            <div className="form-section">
                                <div className="section-header">
                                    <FileText size={24} />
                                    <h2>Job Description</h2>
                                </div>

                                <div className="jd-toggle">
                                    <button
                                        type="button"
                                        className={`toggle-btn ${!useSmartForm ? 'active' : ''}`}
                                        onClick={() => setUseSmartForm(false)}
                                    >
                                        Upload JD
                                    </button>
                                    <button
                                        type="button"
                                        className={`toggle-btn ${useSmartForm ? 'active' : ''}`}
                                        onClick={() => setUseSmartForm(true)}
                                    >
                                        Smart JD Form
                                    </button>
                                </div>

                                {!useSmartForm ? (
                                    <FileUpload
                                        label="Upload Job Description"
                                        accept=".pdf,.doc,.docx"
                                        multiple={false}
                                        maxSize={5}
                                        onChange={handleFileChange}
                                        helperText="Upload PDF or Word document (Max 5MB)"
                                    />
                                ) : (
                                    <div className="form-grid">
                                        <div className="form-full-width">
                                            <Input
                                                label="Required Skills"
                                                name="skills"
                                                value={formData.skills}
                                                onChange={handleChange}
                                                placeholder="e.g., React, Node.js, MongoDB"
                                                helperText="Comma-separated skills"
                                            />
                                        </div>

                                        <Input
                                            label="Minimum Experience (years)"
                                            name="experienceMin"
                                            type="number"
                                            value={formData.experienceMin}
                                            onChange={handleChange}
                                            min="0"
                                        />

                                        <Input
                                            label="Maximum Experience (years)"
                                            name="experienceMax"
                                            type="number"
                                            value={formData.experienceMax}
                                            onChange={handleChange}
                                            min="0"
                                        />

                                        <Input
                                            label="Shift Details"
                                            name="shiftDetails"
                                            value={formData.shiftDetails}
                                            onChange={handleChange}
                                            placeholder="e.g., Day shift, 9 AM - 6 PM"
                                        />

                                        <Input
                                            label="Budget Range (Optional)"
                                            name="budgetRange"
                                            value={formData.budgetRange}
                                            onChange={handleChange}
                                            placeholder="e.g., 5-8 LPA"
                                        />
                                    </div>
                                )}
                            </div>
                        </CardBody>
                    </Card>

                    <div className="form-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate('/company-profile')}
                        >
                            Back
                        </Button>
                        <Button
                            type="submit"
                            loading={loading}
                            icon={<Save size={18} />}
                        >
                            Save & Continue
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default HiringRequirement;
