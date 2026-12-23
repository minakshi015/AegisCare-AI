import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import Navbar from '../components/Navbar'
import '../theme.css'

// Import existing assets
import wellnessAvatar from '../assets/wellness.png'
import medicalAvatar from '../assets/medical.png'
import crisisAvatar from '../assets/crisis.png'

export default function WelcomePage() {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)
    const [toast, setToast] = useState(null)

    useEffect(() => {
        const getUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            setUser(user)
        }
        getUser()
    }, [])

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    }

    const handleFeedbackSubmit = (e) => {
        e.preventDefault();
        setToast("Thank you for your feedback!");
        setTimeout(() => setToast(null), 3000);
        e.target.reset();
    }

    const agents = [
        {
            name: "Wellness Agent",
            role: "Daily Balance",
            img: wellnessAvatar,
            color: "var(--agent-wellness)",
            desc: "Stress, sleep, and emotional health."
        },
        {
            name: "Symptom Guidance",
            role: "Health Insights",
            img: medicalAvatar,
            color: "var(--agent-medical)",
            desc: "Understanding physical symptoms."
        },
        {
            name: "Crisis Guard",
            role: "Safety & Support",
            img: crisisAvatar,
            color: "var(--agent-crisis)",
            desc: "Immediate help in difficult times."
        }
    ]

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'var(--bg-primary)',
            scrollBehavior: 'smooth'
        }}>
            {/* Navbar with embedded Navigation */}
            <div style={{ position: 'sticky', top: 0, zIndex: 1000, background: 'rgba(18,18,18,0.8)', backdropFilter: 'blur(10px)' }}>
                <Navbar
                    user={user}
                    navLinks={[
                        { id: 'home', label: 'Home' },
                        { id: 'about', label: 'About' },
                        { id: 'contact', label: 'Contact' }
                    ]}
                />
            </div>

            {/* SECTION 1: HOME (Welcome) */}
            <section id="home" style={{
                minHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '40px 20px',
                textAlign: 'center'
            }}>
                <div style={{ marginBottom: '40px', animation: 'fadeIn 1s ease-out' }}>
                    <h1 style={{
                        fontSize: '3.5rem',
                        background: 'linear-gradient(135deg, #fff 0%, #a5b4fc 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '20px',
                        letterSpacing: '-1px'
                    }}>
                        Aegis Care AI
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '650px', margin: '0 auto', lineHeight: '1.6' }}>
                        Your intelligent AI care companion for wellness, mental health support, and early health insights.
                    </p>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px',
                    width: '100%',
                    maxWidth: '1000px',
                    marginBottom: '48px'
                }}>
                    {agents.map((agent, index) => (
                        <div key={index} className="agent-card glass-panel"
                            onClick={() => navigate('/dashboard')}
                            style={{
                                padding: '32px 24px',
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                cursor: 'pointer',
                                background: 'rgba(30,30,30,0.4)',
                                transition: 'all 0.3s ease'
                            }}>
                            <div style={{
                                width: '80px', height: '80px', borderRadius: '50%',
                                marginBottom: '20px',
                                border: `3px solid ${agent.color}`,
                                background: `url(${agent.img}) center/cover`,
                                boxShadow: `0 0 20px ${agent.color}30`
                            }} />
                            <h3 style={{ color: 'var(--text-primary)', marginBottom: '8px', fontSize: '1.2rem' }}>{agent.name}</h3>
                            <span style={{ color: agent.color, fontSize: '0.95rem', marginBottom: '12px', fontWeight: '500' }}>{agent.role}</span>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5' }}>{agent.desc}</p>
                        </div>
                    ))}
                </div>

                <button
                    className="aegis-btn activate-btn"
                    onClick={() => navigate('/dashboard')}
                    style={{
                        padding: '16px 48px',
                        fontSize: '1.1rem',
                        boxShadow: '0 4px 20px var(--accent-glow)'
                    }}
                >
                    Activate Aegis
                </button>
            </section>

            {/* SECTION 2: ABOUT */}
            <section id="about" style={{
                position: 'relative',
                padding: '100px 20px',
                background: 'linear-gradient(180deg, var(--bg-primary) 0%, #1a1a2e 100%)',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', color: 'var(--accent-primary)', marginBottom: '40px' }}>About Aegis Care AI</h2>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: '1.8', marginBottom: '60px' }}>
                        Aegis is an advanced agentic AI platform designed to democratize access to mental health support and early medical guidance.
                        Aligned with <strong>UN SDG 3 (Good Health and Well-being)</strong>, we bridge the gap between users and professional care through empathetic, intelligent conversation.
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '30px' }}>
                        {[
                            { title: "Agentic AI", desc: "Automated reasoning for triage and support." },
                            { title: "Mental Wellness", desc: "24/7 empathetic conversational therapy." },
                            { title: "Privacy First", desc: "Secure, anonymous, and ethical interaction." }
                        ].map((item, i) => (
                            <div key={i} className="glass-panel" style={{ padding: '24px', borderRadius: '16px', background: 'rgba(255,255,255,0.03)' }}>
                                <h3 style={{ color: 'white', marginBottom: '12px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 3: CONTACT */}
            <section id="contact" style={{
                padding: '100px 20px',
                background: 'var(--bg-primary)',
                textAlign: 'center'
            }}>
                <div style={{ maxWidth: '480px', margin: '0 auto' }}>
                    <h2 style={{ fontSize: '2.5rem', color: 'white', marginBottom: '10px' }}>Get in Touch</h2>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '40px' }}>We'd love to hear your feedback.</p>

                    <div className="glass-panel" style={{ padding: '40px', textAlign: 'left' }}>
                        <div style={{ marginBottom: '30px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '20px' }}>
                            <p style={{ color: 'var(--accent-primary)', fontWeight: 'bold' }}>Aegis Care AI Team</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pune, India</p>
                            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>contact@aegiscare.ai</p>
                        </div>

                        <form onSubmit={handleFeedbackSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Name</label>
                                <input required className="aegis-input" placeholder="Your Name" />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Email</label>
                                <input required type="email" className="aegis-input" placeholder="your@email.com" />
                            </div>
                            <div>
                                <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px', fontSize: '0.9rem' }}>Message</label>
                                <textarea required className="aegis-input" rows="4" placeholder="How can we improve?" style={{ resize: 'vertical' }} />
                            </div>
                            <button type="submit" className="aegis-btn-submit" style={{ marginTop: '10px' }}>Submit</button>
                        </form>
                    </div>
                </div>
            </section>

            {/* FOOTER */}
            <footer style={{
                padding: '30px',
                textAlign: 'center',
                background: '#0a0a0a',
                borderTop: '1px solid rgba(255,255,255,0.05)'
            }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>&copy; 2026 Aegis Care AI. All rights reserved.</p>
            </footer>

            {/* Toast Notification */}
            {toast && (
                <div style={{
                    position: 'fixed', bottom: '30px', right: '30px',
                    background: 'var(--accent-primary)', color: 'white',
                    padding: '12px 24px', borderRadius: '8px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
                    animation: 'fadeIn 0.3s ease-out',
                    zIndex: 2000
                }}>
                    {toast}
                </div>
            )}

            <style>{`
                .nav-link {
                    background: none;
                    border: none;
                    color: var(--text-secondary);
                    font-size: 1rem;
                    cursor: pointer;
                    padding: 8px 16px;
                    border-radius: 20px;
                    transition: all 0.2s;
                }
                .nav-link:hover {
                    color: white;
                    background: rgba(255,255,255,0.05);
                }
                .activate-btn {
                    border-radius: 999px !important;
                    transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
                    cursor: pointer;
                    background: var(--accent-primary);
                    color: white;
                    border: none;
                }
                .activate-btn:hover {
                    background: var(--accent-hover);
                    transform: translateY(-2px);
                    box-shadow: 0 8px 25px var(--accent-glow) !important;
                }
                .agent-card:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 15px 40px rgba(0,0,0,0.4);
                    background: rgba(40,40,40,0.6) !important;
                    border-color: rgba(255,255,255,0.1);
                }
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
        </div>
    )
}
