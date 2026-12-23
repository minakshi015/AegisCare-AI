import { useState } from 'react'
import { supabase } from '../supabaseClient'
import { useNavigate, useLocation } from 'react-router-dom'

export default function Otp() {
    const [loading, setLoading] = useState(false)
    const [token, setToken] = useState('')
    const navigate = useNavigate()
    const location = useLocation()
    const email = location.state?.email

    const handleVerify = async (e) => {
        e.preventDefault()
        if (!email) {
            alert("Email not found. Please restart the login process.")
            navigate('/login')
            return
        }

        setLoading(true)
        const { error } = await supabase.auth.verifyOtp({
            email,
            token,
            type: 'signup',
        })

        if (error) {
            alert(error.message)
        } else {
            navigate('/welcome')
        }
        setLoading(false)
    }

    return (
        <div className="container" style={{ padding: '50px 0 0 0' }}>
            <div className="row justify-content-center">
                <div className="col-4">
                    <h1 className="header">Verify OTP</h1>
                    <p>Please enter the 6-digit code sent to <strong>{email}</strong></p>
                    <form onSubmit={handleVerify}>
                        <div className="mb-3">
                            <input
                                className="form-control"
                                type="text"
                                placeholder="000000"
                                value={token}
                                required={true}
                                onChange={(e) => setToken(e.target.value)}
                            />
                        </div>
                        <div className="d-grid gap-2">
                            <button className={'btn btn-primary'} disabled={loading}>
                                {loading ? <span>Verifying...</span> : <span>Verify Code</span>}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
