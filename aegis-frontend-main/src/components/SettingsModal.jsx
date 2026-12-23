import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom';
import '../theme.css';

const SettingsModal = ({ user, onClose }) => {
    const [name, setName] = useState('');
    const [dob, setDob] = useState('');

    useEffect(() => {
        // Load saved settings
        const savedName = localStorage.getItem('user_name') || '';
        setName(savedName);
    }, []);

    const handleSave = () => {
        localStorage.setItem('user_name', name);
        onClose();
    };

    return ReactDOM.createPortal(
        <div style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 9999 // Ensure it's on top of everything
        }}>
            <div className="glass-panel" style={{ width: '400px', padding: '24px' }}>
                <h2 style={{ marginTop: 0 }}>Profile Settings</h2>

                <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px' }}>Email</label>
                    <input className="aegis-input" value={user?.email} disabled style={{ opacity: 0.6 }} />
                </div>

                <div style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px' }}>Display Name</label>
                    <input
                        className="aegis-input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="How should we call you?"
                    />
                </div>

                <div style={{ marginBottom: '24px' }}>
                    <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '8px' }}>Date of Birth</label>
                    <input
                        className="aegis-input"
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                    />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <button
                        onClick={onClose}
                        style={{
                            background: 'transparent', border: '1px solid #444', color: 'var(--text-secondary)',
                            padding: '8px 16px', borderRadius: '8px', cursor: 'pointer'
                        }}
                    >
                        Close
                    </button>
                    <button className="aegis-btn" onClick={handleSave}>
                        Save Changes
                    </button>
                </div>
            </div>
        </div>,
        document.body
    );
};

export default SettingsModal;
