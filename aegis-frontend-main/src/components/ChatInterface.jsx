import React, { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import '../theme.css'

// Import assets directly
import wellnessAvatar from '../assets/wellness.png'
import medicalAvatar from '../assets/medical.png'
import crisisAvatar from '../assets/crisis.png'

export default function ChatInterface() {
    const [messages, setMessages] = useState([])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const [currentAgent, setCurrentAgent] = useState('Wellness Agent') // Track active agent
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    useEffect(() => {
        setMessages([{
            role: 'assistant',
            content: "Hello! I am Aegis, your AI care coordinator. How can I support you today?",
            agent: 'Wellness Agent'
        }])
    }, [])

    const getAgentAvatar = (agentName) => {
        if (!agentName) return wellnessAvatar;
        if (agentName.includes('Guidance')) return medicalAvatar;
        if (agentName.includes('Crisis')) return crisisAvatar;
        return wellnessAvatar;
    }

    const getAgentColor = (agentName) => {
        if (!agentName) return 'var(--accent-primary)';
        if (agentName.includes('Guidance')) return 'var(--agent-medical)';
        if (agentName.includes('Crisis')) return 'var(--agent-crisis)';
        return 'var(--agent-wellness)';
    }

    const sendMessage = async () => {
        if (!input.trim()) return

        const userMessage = { role: 'user', content: input }
        setMessages(prev => [...prev, userMessage])
        setInput('')
        setLoading(true)

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/chat`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: userMessage.content }),
            })

            const data = await response.json()

            if (response.ok) {
                const agent = data.agent || 'Wellness Agent'
                setCurrentAgent(agent); // Update active agent indicator

                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: data.response,
                    agent: agent
                }])
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: "I'm having trouble connecting. Please try again." }])
            }
        } catch (error) {
            console.error('Error:', error)
            setMessages(prev => [...prev, { role: 'assistant', content: "Network error. Please check your connection." }])
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="chat-wrapper glass-panel">
            {/* Header / Context */}
            <div style={{
                padding: '20px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: '8px',
                zIndex: 10
            }}>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', letterSpacing: '0.5px' }}>
                    Aegis Secure Protocol active
                </span>
            </div>

            {/* Messages Area */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '20px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: '24px'
            }}>
                {messages.map((msg, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start',
                        width: '100%'
                    }}>

                        {msg.role === 'assistant' && (
                            <div style={{ display: 'flex', gap: '16px', maxWidth: '85%' }}>
                                {/* Avatar next to message */}
                                <div className="avatar-container" style={{ paddingTop: '4px' }}>
                                    <img
                                        src={getAgentAvatar(msg.agent)}
                                        alt="Agent"
                                        className="agent-avatar speaking"
                                        style={{
                                            borderColor: getAgentColor(msg.agent),
                                            borderWidth: '2px',
                                            borderStyle: 'solid',
                                            boxShadow: `0 0 15px ${getAgentColor(msg.agent)}`,
                                        }}
                                    />
                                </div>

                                {/* Message Bubble */}
                                <div>
                                    <div className="message-bubble msg-assistant" style={{
                                        borderLeft: `3px solid ${getAgentColor(msg.agent)}`
                                    }}>
                                        <ReactMarkdown
                                            components={{
                                                p: ({ node, ...props }) => <p style={{ margin: '0 0 12px 0' }} {...props} />,
                                                ul: ({ node, ...props }) => <ul style={{ margin: '0 0 12px 20px', paddingLeft: '0' }} {...props} />,
                                                ol: ({ node, ...props }) => <ol style={{ margin: '0 0 12px 20px', paddingLeft: '0' }} {...props} />,
                                                li: ({ node, ...props }) => <li style={{ margin: '4px 0', paddingLeft: '4px' }} {...props} />,
                                                h1: ({ node, ...props }) => <h1 style={{ fontSize: '1.4rem', fontWeight: 'bold', margin: '16px 0 12px 0', color: 'var(--accent-primary)' }} {...props} />,
                                                h2: ({ node, ...props }) => <h2 style={{ fontSize: '1.2rem', fontWeight: 'bold', margin: '14px 0 10px 0', color: 'var(--accent-primary)' }} {...props} />,
                                                strong: ({ node, ...props }) => <strong style={{ fontWeight: '600', color: 'white' }} {...props} />,
                                            }}
                                        >
                                            {msg.content}
                                        </ReactMarkdown>
                                    </div>
                                    <span style={{
                                        fontSize: '0.8rem',
                                        color: getAgentColor(msg.agent),
                                        marginTop: '6px',
                                        display: 'block',
                                        marginLeft: '12px',
                                        opacity: 0.8
                                    }}>
                                        {msg.agent}
                                    </span>
                                </div>
                            </div>
                        )}

                        {msg.role === 'user' && (
                            <div className="message-bubble msg-user">
                                {msg.content}
                            </div>
                        )}
                    </div>
                ))}

                {loading && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginLeft: '60px', color: 'var(--text-secondary)' }}>
                        <div className="spinner" style={{
                            width: '16px',
                            height: '16px',
                            border: '2px solid var(--text-secondary)',
                            borderTopColor: 'transparent',
                            borderRadius: '50%',
                            animation: 'spin 1s linear infinite'
                        }}></div>
                        <span style={{ fontSize: '0.9rem' }}>Thinking...</span>
                    </div>
                )}

                {/* Spacer removed as we used flex layout now */}

                <div ref={messagesEndRef} />
            </div>

            {/* Floating Input Area */}
            <div className="floating-input-container">
                {/* Agent Indicator Row */}
                <div className="agent-indicators">
                    <div
                        title="Wellness Agent"
                        className={`agent-dot ${currentAgent.includes('Wellness') ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${wellnessAvatar})`, borderColor: 'var(--agent-wellness)' }}
                    />
                    <div
                        title="Symptom Guidance"
                        className={`agent-dot ${currentAgent.includes('Guidance') ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${medicalAvatar})`, borderColor: 'var(--agent-medical)' }}
                    />
                    <div
                        title="Crisis Guard"
                        className={`agent-dot ${currentAgent.includes('Crisis') ? 'active' : ''}`}
                        style={{ backgroundImage: `url(${crisisAvatar})`, borderColor: 'var(--agent-crisis)' }}
                    />
                </div>

                {/* Pill Input */}
                <div className="input-pill-wrapper">
                    <input
                        className="chat-input"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        placeholder="Type your message here..."
                        disabled={loading}
                    />
                    <button
                        className="send-btn-circle"
                        onClick={sendMessage}
                        disabled={loading || !input.trim()}
                        title="Send Message"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>

            <style>{`
                @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
            `}</style>
        </div>
    )
}
