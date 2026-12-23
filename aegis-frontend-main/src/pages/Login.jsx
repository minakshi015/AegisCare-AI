import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate } from 'react-router-dom'
import '../theme.css'
import logo from '../assets/logo.png'
import illustration from '../assets/login_illustration.png'

export default function Login() {
    const [activeTab, setActiveTab] = useState('signin')
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        username: ''
    })
    const navigate = useNavigate()

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleSignIn = async (e) => {
        e.preventDefault()
        setLoading(true)
        const { error } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password,
        })

        if (error) {
            alert("Incorrect email or password.")
        } else {
            navigate('/welcome')
        }
        setLoading(false)
    }

    const handleCreateAccount = async (e) => {
        e.preventDefault()
        setLoading(true)
        const { error } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: { data: { username: formData.username } }
        })

        if (error) {
            alert(error.message)
        } else {
            navigate('/otp', { state: { email: formData.email } })
        }
        setLoading(false)
    }

    return (
        <div style={{
            minHeight: '100vh',
            background: 'var(--bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
        }}>
            <div className="glass-panel" style={{
                width: '100%',
                maxWidth: '1000px',
                minHeight: '600px',
                display: 'flex',
                overflow: 'hidden',
                borderRadius: '24px',
                border: '1px solid rgba(255,255,255,0.05)',
                boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}>
                {/* LEFT SIDE: Illustration (Desktop) */}
                <div className="login-illustration" style={{
                    flex: '1',
                    background: 'radial-gradient(circle at center, #1a1a2e 0%, #000 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    position: 'relative',
                    padding: '40px'
                }}>
                    <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                        background: 'url(https://grainy-gradients.vercel.app/noise.svg)',
                        opacity: 0.05
                    }} />
                    <img
                        src={illustration}
                        alt="AI Interface"
                        style={{
                            width: '100%',
                            maxWidth: '420px',
                            height: 'auto',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 0 20px rgba(138, 43, 226, 0.3))'
                        }}
                    />
                </div>

                {/* RIGHT SIDE: Auth Form */}
                <div style={{
                    flex: '1',
                    padding: '60px 40px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    background: 'rgba(255,255,255,0.01)',
                    backdropFilter: 'blur(10px)'
                }}>
                    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <div style={{
                            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px',
                            marginBottom: '16px'
                        }}>
                            <img src={logo} alt="Aegis Logo" style={{
                                width: '48px', height: '48px',
                                objectFit: 'contain',
                                mixBlendMode: 'screen',
                                filter: 'drop-shadow(0 0 8px rgba(138, 43, 226, 0.6))'
                            }} />
                            <h1 style={{
                                margin: 0,
                                fontSize: '1.8rem',
                                fontFamily: "'Orbitron', sans-serif",
                                fontWeight: 700,
                                letterSpacing: '1px',
                                background: 'linear-gradient(90deg, #FFFFFF 0%, #E6E6FA 60%, #8A2BE2 100%)',
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                textTransform: 'uppercase',
                            }}>
                                Aegis Care AI
                            </h1>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                            Your specialized health guardian.
                        </p>
                    </div>

                    {/* Tabs */}
                    <div style={{
                        display: 'flex',
                        marginBottom: '32px',
                        background: 'rgba(255,255,255,0.03)',
                        borderRadius: '12px',
                        padding: '4px'
                    }}>
                        <button
                            onClick={() => setActiveTab('signin')}
                            style={{
                                flex: 1, padding: '10px',
                                background: activeTab === 'signin' ? 'var(--accent-primary)' : 'transparent',
                                borderRadius: '8px',
                                border: 'none',
                                color: activeTab === 'signin' ? 'white' : 'var(--text-secondary)',
                                cursor: 'pointer', fontWeight: 600,
                                transition: 'all 0.3s ease',
                                boxShadow: activeTab === 'signin' ? '0 4px 12px rgba(138, 43, 226, 0.3)' : 'none'
                            }}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => setActiveTab('create')}
                            style={{
                                flex: 1, padding: '10px',
                                background: activeTab === 'create' ? 'var(--accent-primary)' : 'transparent',
                                borderRadius: '8px',
                                border: 'none',
                                color: activeTab === 'create' ? 'white' : 'var(--text-secondary)',
                                cursor: 'pointer', fontWeight: 600,
                                transition: 'all 0.3s ease',
                                boxShadow: activeTab === 'create' ? '0 4px 12px rgba(138, 43, 226, 0.3)' : 'none'
                            }}
                        >
                            Create Account
                        </button>
                    </div>

                    {/* SIGN IN */}
                    {activeTab === 'signin' && (
                        <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
                                <input
                                    className="aegis-input"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    style={{ padding: '14px', borderRadius: '12px' }}
                                />
                            </div>
                            <div>
                                <div style={{ marginBottom: '8px' }}>
                                    <label style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Password</label>
                                </div>
                                <input
                                    className="aegis-input"
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    style={{ padding: '14px', borderRadius: '12px' }}
                                />
                            </div>
                            <button className="aegis-btn activate-btn" style={{
                                marginTop: '16px',
                                width: '100%',
                                borderRadius: '16px',
                                background: 'linear-gradient(135deg, #8A2BE2 0%, #6A0DAD 100%)',
                                color: 'white',
                                padding: '16px',
                                fontSize: '1.05rem',
                                fontWeight: '600',
                                letterSpacing: '0.5px',
                                border: 'none',
                                boxShadow: '0 8px 20px rgba(138, 43, 226, 0.3)',
                                transition: 'all 0.3s ease'
                            }} disabled={loading}>
                                {loading ? 'Authenticating...' : 'Sign In'}
                            </button>
                        </form>
                    )}

                    {/* CREATE */}
                    {activeTab === 'create' && (
                        <form onSubmit={handleCreateAccount} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Full Name / Username</label>
                                <input
                                    className="aegis-input"
                                    name="username"
                                    type="text"
                                    required
                                    placeholder="How should we call you?"
                                    value={formData.username}
                                    onChange={handleInputChange}
                                    style={{ padding: '14px', borderRadius: '12px' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Email Address</label>
                                <input
                                    className="aegis-input"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="name@example.com"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    style={{ padding: '14px', borderRadius: '12px' }}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Create Password</label>
                                <input
                                    className="aegis-input"
                                    name="password"
                                    type="password"
                                    required
                                    placeholder="Min. 8 characters"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    style={{ padding: '14px', borderRadius: '12px' }}
                                />
                            </div>
                            <button className="aegis-btn activate-btn" style={{
                                marginTop: '16px',
                                width: '100%',
                                borderRadius: '16px',
                                background: 'linear-gradient(135deg, #8A2BE2 0%, #6A0DAD 100%)',
                                color: 'white',
                                padding: '16px',
                                fontSize: '1.05rem',
                                fontWeight: '600',
                                letterSpacing: '0.5px',
                                border: 'none',
                                boxShadow: '0 8px 20px rgba(138, 43, 226, 0.3)',
                                transition: 'all 0.3s ease'
                            }} disabled={loading}>
                                {loading ? 'Creating Account...' : 'Create Account'}
                            </button>
                        </form>
                    )}
                </div>
            </div>

            <style>{`
                @media (max-width: 768px) {
                    .login-illustration {
                        display: none !important;
                    }
                    .glass-panel {
                        flex-direction: column;
                    }
                }
            `}</style>
        </div >
    )
}
