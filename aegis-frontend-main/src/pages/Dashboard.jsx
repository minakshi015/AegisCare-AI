import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'
import ChatInterface from '../components/ChatInterface'
import Navbar from '../components/Navbar'

const Dashboard = () => {
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const checkUser = async () => {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) {
                navigate('/login')
            } else {
                setUser(user)
            }
        }
        checkUser()
    }, [navigate])

    return (
        <div style={{
            height: '100vh',
            background: 'var(--bg-primary)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        }}>
            <div style={{ flexShrink: 0, position: 'relative', zIndex: 100 }}>
                <Navbar user={user} />
            </div>

            {/* Back to Welcome Arrow */}
            <button
                onClick={() => navigate('/welcome')}
                style={{
                    position: 'absolute',
                    top: '90px',
                    left: '20px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    width: '40px',
                    height: '40px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                    zIndex: 20
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.1)'
                    e.currentTarget.style.color = 'white'
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)'
                    e.currentTarget.style.color = 'var(--text-secondary)'
                }}
                title="Back to Welcome Screen"
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
            </button>

            {/* Content Area */}
            <div style={{
                flex: 1,
                padding: '0 20px 20px 20px',
                minHeight: 0, /* Crucial for nested scroll */
                display: 'flex',
                justifyContent: 'center'
            }}>
                <div style={{ width: '100%', height: '100%', maxWidth: '1200px' }}>
                    <ChatInterface />
                </div>
            </div>
        </div>
    )
}

export default Dashboard
