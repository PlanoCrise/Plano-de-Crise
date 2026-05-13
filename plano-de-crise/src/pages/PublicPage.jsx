import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getPublicProfile } from '../lib/supabase'

export default function PublicPage() {
  const { slug } = useParams()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    async function load() {
      const { data } = await getPublicProfile(slug)
      if (!data) { setNotFound(true); setLoading(false); return }
      setProfile(data)
      setLoading(false)
    }
    load()
  }, [slug])

  if (loading) return (
    <div className="loading-screen"><div className="loading-dot" /></div>
  )

  if (notFound) return (
    <div className="public-page" style={{ textAlign: 'center', paddingTop: '4rem' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
      <h2 style={{ marginBottom: '.5rem' }}>Página não encontrada</h2>
      <p style={{ color: 'var(--gray-600)', fontSize: 14 }}>Este QR Code pode estar desatualizado.</p>
    </div>
  )

  return (
    <div className="public-page">
      <div className="public-header">
        <div className="public-avatar">🫀</div>
        <div className="public-name">Plano de Crise</div>
        <div className="public-label">Esta pessoa está passando por uma crise. Assista ao vídeo abaixo.</div>
      </div>

      {profile.video_url ? (
        <div style={{ marginBottom: '1.5rem' }}>
          <div className="video-wrapper">
            <video
              controls
              autoPlay
              src={profile.video_url}
              style={{ width: '100%', maxHeight: 500, display: 'block' }}
            />
          </div>
        </div>
      ) : (
        <div className="alert alert-warning" style={{ marginBottom: '1.5rem' }}>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          Vídeo não disponível no momento.
        </div>
      )}

      {profile.contacts && profile.contacts.length > 0 && (
        <div>
          <div className="public-section-title">Contatos de emergência</div>
          {profile.contacts.map((c, i) => (
            <div key={i} className="public-contact">
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 500, fontSize: 15 }}>{c.name}</div>
                {c.relation && <div style={{ fontSize: 13, color: 'var(--gray-600)' }}>{c.relation}</div>}
                {c.notes && <div style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: 2 }}>{c.notes}</div>}
              </div>
              {c.phone && (
                <a href={`tel:${c.phone}`} className="call-btn">
                  <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={14} height={14}><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 5z"/></svg>
                  Ligar
                </a>
              )}
            </div>
          ))}
        </div>
      )}

      <div style={{ marginTop: '2rem', padding: '1rem', background: 'var(--green-light)', borderRadius: 'var(--radius-sm)', fontSize: 13, color: 'var(--green-dark)', lineHeight: 1.7 }}>
        <strong>O que fazer agora:</strong><br />
        Assista ao vídeo acima para entender como ajudar. Fale com calma, permaneça presente e acione os contatos de emergência se necessário.
      </div>
    </div>
  )
}
