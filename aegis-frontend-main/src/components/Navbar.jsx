import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import ReactDOM from 'react-dom';
import { supabase } from '../supabaseClient';
import SettingsModal from './SettingsModal';
import '../theme.css';
import logo from '../assets/logo.png';

const Navbar = ({ user, navLinks = [] }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [showDropdown, setShowDropdown] = useState(false);
    const [showSidebar, setShowSidebar] = useState(false);
    const [showSettings, setShowSettings] = useState(false);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate('/login');
    };

    const handleProfileClick = () => {
        if (window.innerWidth <= 1024) {
            setShowSidebar(true);
        } else {
            setShowDropdown(!showDropdown);
        }
    };

    const handleNavClick = (link) => {
        setShowSidebar(false);
        if (location.pathname === '/' || location.pathname === '/welcome') {
            // If we are on welcome page, scroll to section
            const el = document.getElementById(link.id);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        } else {
            // Navigate to home and hash (hash handling requires useEffect in Welcome, but for now just navigate home)
            navigate('/');
            // Simple hack: wait for nav then scroll? Not robust without context.
            // Given requirement "Desktop behavior unchanged", we assume WelcomePage usage mostly.
            setTimeout(() => {
                const el = document.getElementById(link.id);
                if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 500);
        }
    };

    const displayName = localStorage.getItem('user_name') || user?.email?.split('@')[0] || 'User';

    return (
        <>
            <nav className="glass-panel" style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '16px 32px', marginBottom: '24px', borderRadius: '0 0 16px 16px'
            }}>
                {/* Logo Area */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <img src={logo} alt="Aegis Logo" style={{
                        width: '40px', height: '40px',
                        objectFit: 'contain',
                        mixBlendMode: 'screen',
                        filter: 'drop-shadow(0 0 8px rgba(138, 43, 226, 0.6))'
                    }} />
                    <h1 style={{
                        margin: 0,
                        fontSize: '1.5rem',
                        fontFamily: "'Orbitron', sans-serif",
                        fontWeight: 700,
                        letterSpacing: '2px',
                        background: 'linear-gradient(90deg, #FFFFFF 0%, #E6E6FA 60%, #8A2BE2 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        textTransform: 'uppercase',
                        lineHeight: 1
                    }}>
                        Aegis Care AI
                    </h1>
                </div>

                {/* Middle Area (Desktop Navigation) */}
                <div className="desktop-nav" style={{ flex: 1, display: 'flex', justifyContent: 'center', gap: '30px' }}>
                    {navLinks.map((link) => (
                        <button
                            key={link.id}
                            onClick={() => handleNavClick(link)}
                            className="nav-link"
                        >
                            {link.label}
                        </button>
                    ))}
                </div>

                {/* Profile Area */}
                <div style={{ position: 'relative' }}>
                    <div
                        onClick={handleProfileClick}
                        style={{
                            display: 'flex', alignItems: 'center', gap: '10px',
                            cursor: 'pointer', padding: '4px 8px', borderRadius: '8px',
                            transition: 'background 0.2s'
                        }}
                    >
                        <span className="desktop-nav" style={{ color: 'var(--text-secondary)' }}>{displayName}</span>
                        <div style={{
                            width: '36px', height: '36px', borderRadius: '50%',
                            background: 'linear-gradient(45deg, var(--accent-primary), #6A5ACD)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: '0 2px 8px rgba(0,0,0,0.2)'
                        }}>
                            {displayName[0]?.toUpperCase()}
                        </div>
                    </div>

                    {/* Desktop Dropdown */}
                    {showDropdown && (
                        <div className="glass-panel desktop-dropdown" style={{
                            position: 'absolute', top: '50px', right: 0, width: '200px',
                            padding: '8px', display: 'flex', flexDirection: 'column', gap: '4px', zIndex: 100
                        }}>
                            <button
                                onClick={() => { setShowSettings(true); setShowDropdown(false); }}
                                style={{
                                    background: 'transparent', border: 'none', color: 'var(--text-primary)',
                                    textAlign: 'left', padding: '10px', borderRadius: '8px', cursor: 'pointer'
                                }}
                                onMouseOver={(e) => e.target.style.background = 'rgba(255,255,255,0.05)'}
                                onMouseOut={(e) => e.target.style.background = 'transparent'}
                            >
                                Settings
                            </button>
                            <button
                                onClick={handleLogout}
                                style={{
                                    background: 'transparent', border: 'none', color: '#ff6b6b',
                                    textAlign: 'left', padding: '10px', borderRadius: '8px', cursor: 'pointer'
                                }}
                                onMouseOver={(e) => e.target.style.background = 'rgba(255,107,107,0.1)'}
                                onMouseOut={(e) => e.target.style.background = 'transparent'}
                            >
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </nav>

            {/* Mobile Sidebar Portal */}
            {showSidebar && ReactDOM.createPortal(
                <>
                    <div className="sidebar-overlay" onClick={() => setShowSidebar(false)} />
                    <div className={`sidebar-drawer ${showSidebar ? 'open' : ''}`}>
                        <div style={{ marginBottom: '30px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%',
                                background: 'linear-gradient(45deg, var(--accent-primary), #6A5ACD)',
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                fontSize: '1.2rem', fontWeight: 'bold'
                            }}>
                                {displayName[0]?.toUpperCase()}
                            </div>
                            <span style={{ fontSize: '1.2rem', fontWeight: 600 }}>{displayName}</span>
                        </div>

                        {navLinks.map((link) => (
                            <button key={link.id} className="sidebar-item" onClick={() => handleNavClick(link)}>
                                {link.label}
                            </button>
                        ))}

                        {navLinks.length > 0 && <div className="sidebar-divider" />}

                        <button className="sidebar-item" onClick={() => { setShowSettings(true); setShowSidebar(false); }}>
                            Settings
                        </button>
                        <button className="sidebar-item" onClick={handleLogout} style={{ color: '#ff6b6b' }}>
                            Logout
                        </button>
                    </div>
                </>,
                document.body
            )}

            {showSettings && <SettingsModal user={user} onClose={() => setShowSettings(false)} />}
        </>
    );
};

export default Navbar;
