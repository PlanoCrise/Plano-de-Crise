import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getUser, getCrisisPlan, getVideoUrl, getContacts } from '../lib/supabase'
import Layout from '../components/Layout'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [plan, setPlan] = useState(null)
  const [profile, setProfile] = useState(null)
  const [contactCount, setContactCount] = useState(0)

  useEffect(() => {
    async function load() {
      const u = await getUser()
      setUser(u)
      if (!u) return
      const { data: p } = await getCrisisPlan(u.id)
      setPlan(p)
      const { data: prof } = await getVideoUrl(u.id)
      setProfile(prof)
      const { data: contacts } = await getContacts(u.id)
      setContactCount(contacts?.length || 0)
    }
    load()
  }, [])

  const name = user?.user_metadata?.full_name || user?.email || ''
  const firstName = name.split(' ')[0]
  const hasVideo = !!profile?.video_url
  const hasPlan = !!plan?.name

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Olá, {firstName} 👋</div>
        <div className="page-sub">Aqui está o resumo do seu plano de crise</div>
      </div>

      <div className="metrics">
        <div className="metric">
          <div className="metric-label">Plano de Crise</div>
          <div className="metric-value" style={{ color: hasPlan ? 'var(--green)' : 'var(--amber)' }}>
            {hasPlan ? '✓ Preenchido' : 'Pendente'}
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Vídeo pessoal</div>
          <div className="metric-value" style={{ color: hasVideo ? 'var(--green)' : 'var(--amber)' }}>
            {hasVideo ? '✓ Enviado' : 'Pendente'}
          </div>
        </div>
        <div className="metric">
          <div className="metric-label">Contatos</div>
          <div className="metric-value">{contactCount}</div>
        </div>
        <div className="metric">
          <div className="metric-label">QR Code</div>
          <div className="metric-value" style={{ color: hasVideo ? 'var(--green)' : 'var(--amber)' }}>
            {hasVideo ? '✓ Pronto' : 'Aguardando vídeo'}
          </div>
        </div>
      </div>

      {!hasVideo && (
        <div className="alert alert-info" style={{ marginBottom: '1.5rem' }}>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          Para gerar seu QR Code, você precisa fazer o upload do seu vídeo pessoal.{' '}
          <Link to="/tutorial" style={{ color: 'var(--blue)', fontWeight: 500 }}>Ver tutorial</Link>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <Link to="/plano" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
            <div className="card-title">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={18} height={18} style={{ color: 'var(--green)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              Plano de Crise
              <span className={`badge ${hasPlan ? 'badge-green' : 'badge-amber'}`} style={{ marginLeft: 'auto' }}>{hasPlan ? 'Completo' : 'Pendente'}</span>
            </div>
            <p className="card-sub">Suas informações pessoais e indicações de crise</p>
            <p style={{ marginTop: '.75rem', fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>Editar plano →</p>
          </div>
        </Link>
        <Link to="/tutorial" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
            <div className="card-title">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={18} height={18} style={{ color: 'var(--green)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M4 8h11a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V9a1 1 0 011-1z"/></svg>
              Tutorial do vídeo
            </div>
            <p className="card-sub">Aprenda como gravar seu vídeo de crise pessoal</p>
            <p style={{ marginTop: '.75rem', fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>Ver tutorial →</p>
          </div>
        </Link>
        <Link to="/contatos" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
            <div className="card-title">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={18} height={18} style={{ color: 'var(--green)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 5z"/></svg>
              Contatos de emergência
              <span className="badge badge-gray" style={{ marginLeft: 'auto' }}>{contactCount}</span>
            </div>
            <p className="card-sub">Pessoas e serviços para acionar em uma crise</p>
            <p style={{ marginTop: '.75rem', fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>Gerenciar contatos →</p>
          </div>
        </Link>
        <Link to="/qrcode" style={{ textDecoration: 'none' }}>
          <div className="card" style={{ cursor: 'pointer', height: '100%' }}>
            <div className="card-title">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={18} height={18} style={{ color: 'var(--green)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z"/></svg>
              QR Code do cartão
              <span className={`badge ${hasVideo ? 'badge-green' : 'badge-amber'}`} style={{ marginLeft: 'auto' }}>{hasVideo ? 'Pronto' : 'Aguardando'}</span>
            </div>
            <p className="card-sub">Gere e baixe seu QR Code para o cartão de crise</p>
            <p style={{ marginTop: '.75rem', fontSize: 13, color: 'var(--green)', fontWeight: 500 }}>Ver QR Code →</p>
          </div>
        </Link>
      </div>
    </Layout>
  )
}
