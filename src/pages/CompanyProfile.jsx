import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, MapPin, User, Save } from 'lucide-react';
import { useOnboarding } from '../context/OnboardingContext';
import Header from '../components/layout/Header';
import ProgressTracker from '../components/layout/ProgressTracker';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Button from '../components/ui/Button';
import Card, { CardBody } from '../components/ui/Card';
import './CompanyProfile.css';

const CompanyProfile = () => {
    const navigate = useNavigate();
    const { companyProfile, updateCompanyProfile, nextStep } = useOnboarding();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        legalName: '',
        tradeName: '',
        industry: '',
        companySize: '',
        registeredAddress: '',
        city: '',
        state: '',
        pincode: '',
        gstNumber: '',
        spocName: '',
        spocDesignation: '',
        spocEmail: '',
        spocPhone: '',
        ...companyProfile
    });

    const industryOptions = [
        { value: 'it', label: 'Information Technology' },
        { value: 'manufacturing', label: 'Manufacturing' },
        { value: 'healthcare', label: 'Healthcare' },
        { value: 'finance', label: 'Finance & Banking' },
        { value: 'retail', label: 'Retail' },
        { value: 'education', label: 'Education' },
        { value: 'other', label: 'Other' }
    ];

    const companySizeOptions = [
        { value: '1-10', label: '1-10 employees' },
        { value: '11-50', label: '11-50 employees' },
        { value: '51-200', label: '51-200 employees' },
        { value: '201-500', label: '201-500 employees' },
        { value: '501-1000', label: '501-1000 employees' },
        { value: '1000+', label: '1000+ employees' }
    ];

    // Auto-save on field blur
    const handleBlur = () => {
        updateCompanyProfile(formData);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        // Save data
        updateCompanyProfile(formData);

        // Simulate API call
        setTimeout(() => {
            nextStep();
            setLoading(false);
            navigate('/hiring-requirement');
        }, 1000);
    };

    return (
        <div className="company-profile-page">
            <Header />
            <ProgressTracker currentStep={2} />

            <div className="company-profile-content">
                <div className="page-header">
                    <h1>Company Profile</h1>
                    <p>Tell us about your organization</p>
                </div>

                <form onSubmit={handleSubmit} className="company-profile-form">
                    <Card>
                        <CardBody>
                            <div className="form-section">
                                <div className="section-header">
                                    <Building2 size={24} />
                                    <h2>Company Information</h2>
                                </div>

                                <div className="form-grid">
                                    <Input
                                        label="Legal Company Name"
                                        name="legalName"
                                        value={formData.legalName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                        placeholder="As per registration"
                                    />

                                    <Input
                                        label="Trade Name (if different)"
                                        name="tradeName"
                                        value={formData.tradeName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="Brand name"
                                    />

                                    <Select
                                        label="Industry Type"
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        options={industryOptions}
                                        required
                                    />

                                    <Select
                                        label="Company Size"
                                        name="companySize"
                                        value={formData.companySize}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        options={companySizeOptions}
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
                                    <MapPin size={24} />
                                    <h2>Registered Address</h2>
                                </div>

                                <div className="form-grid">
                                    <div className="form-full-width">
                                        <Input
                                            label="Street Address"
                                            name="registeredAddress"
                                            value={formData.registeredAddress}
                                            onChange={handleChange}
                                            onBlur={handleBlur}
                                            required
                                            placeholder="Building, Street"
                                        />
                                    </div>

                                    <Input
                                        label="City"
                                        name="city"
                                        value={formData.city}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />

                                    <Input
                                        label="State"
                                        name="state"
                                        value={formData.state}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />

                                    <Input
                                        label="PIN Code"
                                        name="pincode"
                                        value={formData.pincode}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                        maxLength={6}
                                    />

                                    <Input
                                        label="GST Number (Optional)"
                                        name="gstNumber"
                                        value={formData.gstNumber}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        placeholder="22AAAAA0000A1Z5"
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    <Card>
                        <CardBody>
                            <div className="form-section">
                                <div className="section-header">
                                    <User size={24} />
                                    <h2>Primary Contact (SPOC)</h2>
                                </div>

                                <div className="form-grid">
                                    <Input
                                        label="Full Name"
                                        name="spocName"
                                        value={formData.spocName}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />

                                    <Input
                                        label="Designation"
                                        name="spocDesignation"
                                        value={formData.spocDesignation}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />

                                    <Input
                                        label="Email"
                                        type="email"
                                        name="spocEmail"
                                        value={formData.spocEmail}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />

                                    <Input
                                        label="Phone Number"
                                        type="tel"
                                        name="spocPhone"
                                        value={formData.spocPhone}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        required
                                    />
                                </div>
                            </div>
                        </CardBody>
                    </Card>

                    <div className="form-actions">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => navigate(-1)}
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

export default CompanyProfile;
