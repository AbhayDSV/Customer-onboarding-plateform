import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Phone, CheckCircle, Rocket, Shield, Zap, Users } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useOnboarding } from '../context/OnboardingContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import './Registration.css';

const Registration = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const { setCurrentStep } = useOnboarding();
    const [step, setStep] = useState(1); // 1: Details, 2: OTP
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        mobile: '',
        password: '',
        confirmPassword: '',
        otp: '',
        termsAccepted: false
    });
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validateStep1 = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.mobile) {
            newErrors.mobile = 'Mobile number is required';
        } else if (!/^\d{10}$/.test(formData.mobile)) {
            newErrors.mobile = 'Mobile number must be 10 digits';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (formData.password.length < 8) {
            newErrors.password = 'Password must be at least 8 characters';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Passwords do not match';
        }

        if (!formData.termsAccepted) {
            newErrors.termsAccepted = 'You must accept the terms and conditions';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSendOTP = async (e) => {
        e.preventDefault();

        if (!validateStep1()) {
            return;
        }

        setLoading(true);
        // Simulate OTP sending
        setTimeout(() => {
            setLoading(false);
            setStep(2);
        }, 1000);
    };

    const handleVerifyOTP = async (e) => {
        e.preventDefault();

        if (!formData.otp || formData.otp.length !== 6) {
            setErrors({ otp: 'Please enter a valid 6-digit OTP' });
            return;
        }

        setLoading(true);
        // Simulate OTP verification and registration
        setTimeout(async () => {
            await register(formData.email, formData.password, formData.mobile);
            setCurrentStep(2);
            setLoading(false);
            navigate('/company-profile');
        }, 1000);
    };

    return (
        <div className="registration-page">
            <div className="registration-split-container">
                {/* Left Panel - Visual Content */}
                <div className="registration-left-panel">
                    <div className="registration-left-content">
                        <div className="registration-brand">
                            <div className="brand-icon">
                                <Users size={32} />
                            </div>
                            <h2>Staffing Platform</h2>
                        </div>

                        <div className="registration-hero">
                            <h1>Start Your Journey with Us</h1>
                            <p>Join thousands of businesses streamlining their hiring process</p>
                        </div>

                        <div className="registration-benefits">
                            <div className="benefit-item">
                                <div className="benefit-icon">
                                    <Rocket size={24} />
                                </div>
                                <div className="benefit-text">
                                    <h3>Quick Setup</h3>
                                    <p>Get started in under 5 minutes</p>
                                </div>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">
                                    <Shield size={24} />
                                </div>
                                <div className="benefit-text">
                                    <h3>Secure & Compliant</h3>
                                    <p>Your data is protected with enterprise-grade security</p>
                                </div>
                            </div>
                            <div className="benefit-item">
                                <div className="benefit-icon">
                                    <Zap size={24} />
                                </div>
                                <div className="benefit-text">
                                    <h3>Instant Access</h3>
                                    <p>Start onboarding clients immediately</p>
                                </div>
                            </div>
                        </div>

                        <div className="registration-decorative-shapes">
                            <div className="shape shape-1"></div>
                            <div className="shape shape-2"></div>
                            <div className="shape shape-3"></div>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Registration Form */}
                <div className="registration-right-panel">
                    <div className="registration-form-container">
                        <div className="registration-form-header">
                            <h2>{step === 1 ? 'Create Account' : 'Verify OTP'}</h2>
                            <p>{step === 1 ? 'Fill in your details to get started' : 'Enter the code sent to your mobile'}</p>
                        </div>

                        {step === 1 ? (
                            <form onSubmit={handleSendOTP} className="registration-form">
                                <Input
                                    label="Email Address"
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    icon={<Mail size={18} />}
                                    placeholder="your@email.com"
                                    required
                                    error={errors.email}
                                />

                                <Input
                                    label="Mobile Number"
                                    type="tel"
                                    name="mobile"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                    icon={<Phone size={18} />}
                                    placeholder="10-digit mobile number"
                                    required
                                    error={errors.mobile}
                                />

                                <Input
                                    label="Password"
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    icon={<Lock size={18} />}
                                    placeholder="Minimum 8 characters"
                                    required
                                    error={errors.password}
                                />

                                <Input
                                    label="Confirm Password"
                                    type="password"
                                    name="confirmPassword"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    icon={<Lock size={18} />}
                                    placeholder="Re-enter password"
                                    required
                                    error={errors.confirmPassword}
                                />

                                <div className="terms-checkbox">
                                    <input
                                        type="checkbox"
                                        id="terms"
                                        name="termsAccepted"
                                        checked={formData.termsAccepted}
                                        onChange={handleChange}
                                    />
                                    <label htmlFor="terms">
                                        I accept the <a href="/terms">Terms & Conditions</a> and <a href="/privacy">Privacy Policy</a>
                                    </label>
                                </div>
                                {errors.termsAccepted && (
                                    <span className="error-text">{errors.termsAccepted}</span>
                                )}

                                <Button type="submit" fullWidth size="lg" loading={loading}>
                                    Send OTP
                                </Button>
                            </form>
                        ) : (
                            <form onSubmit={handleVerifyOTP} className="registration-form">
                                <div className="otp-success-message">
                                    <CheckCircle size={48} className="success-icon" />
                                    <h3>OTP Sent Successfully!</h3>
                                    <p>We've sent a 6-digit code to {formData.mobile}</p>
                                </div>

                                <Input
                                    label="Enter OTP"
                                    type="text"
                                    name="otp"
                                    value={formData.otp}
                                    onChange={handleChange}
                                    placeholder="6-digit code"
                                    maxLength={6}
                                    required
                                    error={errors.otp}
                                />

                                <div className="otp-actions">
                                    <Button type="submit" fullWidth size="lg" loading={loading}>
                                        Verify & Continue
                                    </Button>
                                    <button
                                        type="button"
                                        className="resend-link"
                                        onClick={() => alert('OTP resent!')}
                                    >
                                        Didn't receive? Resend OTP
                                    </button>
                                </div>
                            </form>
                        )}

                        <div className="registration-footer">
                            <p>Already have an account? <Link to="/login">Sign in here</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Registration;
