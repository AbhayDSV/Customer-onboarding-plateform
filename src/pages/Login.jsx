import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, Users, TrendingUp, Award, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Select from '../components/ui/Select';
import './Login.css';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        role: 'client'
    });
    const [errors, setErrors] = useState({});

    const roleOptions = [
        { value: 'client', label: 'Client' },
        { value: 'sales', label: 'Sales Team' },
        { value: 'legal', label: 'Legal Team' },
        { value: 'operations', label: 'Operations Team' },
        { value: 'admin', label: 'Admin' }
    ];

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }

        if (!formData.password) {
            newErrors.password = 'Password is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setLoading(true);

        try {
            await login(formData.email, formData.password, formData.role);

            // Navigate based on role
            if (formData.role === 'client') {
                navigate('/company-profile');
            } else {
                navigate(`/dashboard/${formData.role}`);
            }
        } catch (error) {
            setErrors({ general: 'Invalid credentials' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">
            <div className="login-split-container">
                {/* Left Panel - Visual Content */}
                <div className="login-left-panel">
                    <div className="login-left-content">
                        <div className="login-brand">
                            <div className="brand-icon">
                                <Users size={32} />
                            </div>
                            <h2>Staffing Platform</h2>
                        </div>

                        <div className="login-hero">
                            <h1>Welcome Back to Your Digital Onboarding Hub</h1>
                            <p>Streamline your hiring process with our comprehensive staffing solution</p>
                        </div>

                        <div className="login-features">
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <CheckCircle size={24} />
                                </div>
                                <div className="feature-text">
                                    <h3>Seamless Onboarding</h3>
                                    <p>Complete client onboarding in minutes</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <TrendingUp size={24} />
                                </div>
                                <div className="feature-text">
                                    <h3>Real-time Tracking</h3>
                                    <p>Monitor progress at every step</p>
                                </div>
                            </div>
                            <div className="feature-item">
                                <div className="feature-icon">
                                    <Award size={24} />
                                </div>
                                <div className="feature-text">
                                    <h3>Trusted Platform</h3>
                                    <p>Secure and compliant processes</p>
                                </div>
                            </div>
                        </div>

                        <div className="login-decorative-shapes">
                            <div className="shape shape-1"></div>
                            <div className="shape shape-2"></div>
                            <div className="shape shape-3"></div>
                        </div>
                    </div>
                </div>

                {/* Right Panel - Login Form */}
                <div className="login-right-panel">
                    <div className="login-form-container">
                        <div className="login-form-header">
                            <h2>Sign In</h2>
                            <p>Enter your credentials to access your account</p>
                        </div>

                        <form onSubmit={handleSubmit} className="login-form">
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
                                label="Password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                icon={<Lock size={18} />}
                                placeholder="Enter your password"
                                required
                                error={errors.password}
                            />

                            <Select
                                label="Login As"
                                name="role"
                                value={formData.role}
                                onChange={handleChange}
                                options={roleOptions}
                            />

                            {errors.general && (
                                <div className="error-message">{errors.general}</div>
                            )}

                            <Button type="submit" fullWidth size="lg" loading={loading}>
                                Sign In
                            </Button>

                            <div className="login-links">
                                <Link to="/forgot-password" className="forgot-link">
                                    Forgot password?
                                </Link>
                            </div>
                        </form>

                        <div className="login-footer">
                            <p>Don't have an account? <Link to="/register">Create one now</Link></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
