import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { signOut } from '../lib/supabase'

const HomeIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 9.75L12 3l9 6.75V21a.75.75 0 01-.75.75H15a.75.75 0 01-.75-.75v-5.25h-4.5V21a.75.75 0 01-.75.75H3.75A.75.75 0 013 21V9.75z"/></svg>
const ClipboardIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
const VideoIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 8h11a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/></svg>
const UploadIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"/></svg>
const PhoneIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 5z"/></svg>
const QRIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/></svg>
const LogoutIcon = () => <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>

const NAV = [
  { to: '/dashboard', label: 'Início', Icon: HomeIcon },
  { to: '/plano', label: 'Plano de Crise', Icon: ClipboardIcon },
  { to: '/tutorial', label: 'Tutorial do Vídeo', Icon: VideoIcon },
  { to: '/video', label: 'Meu Vídeo', Icon: UploadIcon },
  { to: '/contatos', label: 'Contatos', Icon: PhoneIcon },
  { to: '/qrcode', label: 'QR Code', Icon: QRIcon },
]

export default function Layout({ children, user }) {
  const navigate = useNavigate()
  const name = user?.user_metadata?.full_name || user?.email || 'Usuário'
  const initials = name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()

  async function handleLogout() {
    await signOut()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <nav className="topnav">
        <NavLink to="/dashboard" className="topnav-logo">
          <span className="logo-dot" />
          Plano de Crise
        </NavLink>
        <div className="topnav-right">
          <span className="user-chip">
            <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--green-light)', color: 'var(--green-dark)', fontSize: 11, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{initials}</span>
            {name.split(' ')[0]}
          </span>
          <button className="btn btn-ghost btn-sm" onClick={handleLogout} title="Sair">
            <LogoutIcon />
          </button>
        </div>
      </nav>
      <div className="page-body">
        <aside className="sidebar">
          {NAV.map(({ to, label, Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => `sidebar-link${isActive ? ' active' : ''}`}>
              <Icon /> {label}
            </NavLink>
          ))}
        </aside>
        <main className="page-content">{children}</main>
      </div>
    </div>
  )
}
