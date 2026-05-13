import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Onboarding() {
  const navigate = useNavigate()
  return (
    <div className="auth-outer">
      <div className="auth-card" style={{ maxWidth: 460 }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: 'var(--gray-600)', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '.5rem' }}>
            Bem-vinda ao Plano de Crise
          </div>
          <h1 className="auth-title">Quer começar pelo seu Plano de Crise?</h1>
          <p className="auth-sub" style={{ marginTop: 6 }}>Você pode preencher agora ou depois, a qualquer momento.</p>
        </div>

        <div style={{ background: 'var(--green-light)', borderRadius: 'var(--radius-sm)', padding: '12px 14px', marginBottom: '1.5rem', fontSize: 13, color: 'var(--green-dark)', lineHeight: 1.7 }}>
          <strong>O que é o Plano de Crise?</strong><br />
          Um documento pessoal com informações importantes para auxiliar profissionais e pessoas próximas a saberem como agir em momentos de crise psíquica. É preenchido quando você está fora da crise.
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem' }}>
          <button className="btn btn-primary" onClick={() => navigate('/plano')}>
            Preencher agora
          </button>
          <button className="btn" onClick={() => navigate('/dashboard')}>
            Pular por agora — entrar no início
          </button>
        </div>
      </div>
    </div>
  )
}
