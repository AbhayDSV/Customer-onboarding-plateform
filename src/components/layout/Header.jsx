import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Building2, User, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import './Header.css';

const Header = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="header-logo">
                    <Building2 size={32} />
                    <span className="header-logo-text">Client Onboarding</span>
                </Link>

                {user && (
                    <div className="header-actions">
                        <div className="header-user">
                            <User size={20} />
                            <span className="header-user-name">{user.email}</span>
                            {user.role && (
                                <span className="header-user-role">{user.role}</span>
                            )}
                        </div>
                        <button onClick={handleLogout} className="header-logout">
                            <LogOut size={18} />
                            <span>Logout</span>
                        </button>
                    </div>
                )}
            </div>
        </header>
    );
};

export default Header;
