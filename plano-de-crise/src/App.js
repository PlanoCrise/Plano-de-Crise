import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import Register from './pages/Register'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import PlanoPage from './pages/PlanoPage'
import TutorialPage from './pages/TutorialPage'
import VideoPage from './pages/VideoPage'
import ContatosPage from './pages/ContatosPage'
import QRCodePage from './pages/QRCodePage'
import PublicPage from './pages/PublicPage'
import './styles.css'

function PrivateRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />
  return children
}

export default function App() {
  const [user, setUser] = useState(undefined)

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (user === undefined) {
    return (
      <div className="loading-screen">
        <div className="loading-dot"></div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login />} />
        <Route path="/cadastro" element={user ? <Navigate to="/dashboard" /> : <Register />} />
        <Route path="/p/:slug" element={<PublicPage />} />
        <Route path="/onboarding" element={<PrivateRoute user={user}><Onboarding /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute user={user}><Dashboard /></PrivateRoute>} />
        <Route path="/plano" element={<PrivateRoute user={user}><PlanoPage /></PrivateRoute>} />
        <Route path="/tutorial" element={<PrivateRoute user={user}><TutorialPage /></PrivateRoute>} />
        <Route path="/video" element={<PrivateRoute user={user}><VideoPage /></PrivateRoute>} />
        <Route path="/contatos" element={<PrivateRoute user={user}><ContatosPage /></PrivateRoute>} />
        <Route path="/qrcode" element={<PrivateRoute user={user}><QRCodePage /></PrivateRoute>} />
        <Route path="*" element={<Navigate to={user ? '/dashboard' : '/login'} />} />
      </Routes>
    </BrowserRouter>
  )
}
