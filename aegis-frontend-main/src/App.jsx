import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import Otp from './pages/Otp'
import WelcomePage from './pages/WelcomePage'
import Dashboard from './pages/Dashboard'
import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'

function App() {
    const [session, setSession] = useState(null)

    useEffect(() => {
        supabase.auth.getSession().then(({ data: { session } }) => {
            setSession(session)
        })

        const {
            data: { subscription },
        } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })

        return () => subscription.unsubscribe()
    }, [])

    return (
        <Router>
            <Routes>
                <Route path="/login" element={!session ? <Login /> : <Navigate to="/welcome" />} />
                <Route path="/otp" element={!session ? <Otp /> : <Navigate to="/welcome" />} />
                <Route path="/welcome" element={session ? <WelcomePage /> : <Navigate to="/login" />} />
                <Route path="/dashboard" element={session ? <Dashboard /> : <Navigate to="/login" />} />
                <Route path="/" element={<Navigate to={session ? "/welcome" : "/login"} />} />
            </Routes>
        </Router>
    )
}

export default App
