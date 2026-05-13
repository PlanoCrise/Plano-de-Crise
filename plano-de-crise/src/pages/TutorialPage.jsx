import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser } from '../lib/supabase'
import Layout from '../components/Layout'

const STEPS = [
  {
    title: 'Apresentação direta',
    desc: 'Comece se identificando e explicando o contexto do vídeo.',
    example: '"Meu nome é Julia, e se você está vendo esse vídeo é porque eu estou em um momento de crise."',
  },
  {
    title: 'Descreva como é a sua crise',
    desc: 'Explique como você costuma ficar — isso ajuda quem estiver com você a entender o que está acontecendo.',
    example: '"Durante a minha crise, eu costumo ficar muito angustiada, chorar, ter dificuldade para falar e organizar meus pensamentos."',
  },
  {
    title: 'Diga claramente como te ajudar',
    desc: 'Essa é a parte mais importante. Você precisa orientar a pessoa sobre o que fazer.',
    example: '"Para me ajudar, você pode falar comigo com calma, me lembrar de respirar devagar e permanecer comigo até que eu me sinta um pouco mais estável."',
  },
  {
    title: 'Oriente o contato de emergência',
    desc: 'Direcione a ação caso a situação piore, informando onde encontrar seus contatos.',
    example: '"Por favor, acione o contato que está indicado no meu cartão de crise — é o número da minha filha."',
  },
  {
    title: 'Diga o que NÃO fazer',
    desc: 'Isso evita que a pessoa, sem querer, piore a situação.',
    example: '"O que você não deve fazer nesse momento é gritar comigo, me pressionar para falar rapidamente ou minimizar o que eu estou sentindo."',
  },
  {
    title: 'Finalize de forma simples',
    desc: 'Feche com algo humano e direto.',
    example: '"Obrigada."',
  },
]

export default function TutorialPage() {
  const [user, setUser] = useState(null)
  const [tab, setTab] = useState('video')
  const navigate = useNavigate()

  useEffect(() => { getUser().then(setUser) }, [])

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Tutorial: como gravar seu vídeo</div>
        <div className="page-sub">Assista ao vídeo explicativo e siga o roteiro sugerido</div>
      </div>

      <div className="tabs">
        <button className={`tab-btn ${tab === 'video' ? 'active' : ''}`} onClick={() => setTab('video')}>Vídeo tutorial</button>
        <button className={`tab-btn ${tab === 'roteiro' ? 'active' : ''}`} onClick={() => setTab('roteiro')}>Roteiro escrito</button>
      </div>

      {tab === 'video' && (
        <div>
          <div className="video-wrapper">
            <iframe
              src="https://drive.google.com/file/d/1Bz5OSgac7vJnfOLJa-57vyEU8Ql3X3hs/preview"
              width="100%"
              height="400"
              allow="autoplay"
              allowFullScreen
              style={{ border: 'none', display: 'block', borderRadius: 8 }}
              title="Vídeo tutorial"
            />
          </div>

          <div className="card">
            <div className="card-title">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={18} height={18} style={{ color: 'var(--green)' }}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
              Antes de gravar — checklist
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.5rem', marginTop: '.75rem' }}>
              {['Escolha um lugar com boa iluminação', 'Local silencioso', 'Posicione o celular na vertical', 'Máximo de 1 minuto', 'Tom de voz compreensível', 'Fale pausadamente e de forma direta'].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--gray-600)' }}>
                  <span style={{ color: 'var(--green)', fontSize: 16 }}>✓</span> {item}
                </div>
              ))}
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button className="btn btn-primary" onClick={() => navigate('/video')}>
              Estou pronta — fazer upload do meu vídeo →
            </button>
          </div>
        </div>
      )}

      {tab === 'roteiro' && (
        <div>
          <div className="card" style={{ marginBottom: '1.25rem' }}>
            <div className="card-title">Roteiro para a fala</div>
            <p className="card-sub">Siga esta estrutura. O objetivo é um vídeo claro, direto e com no máximo 1 minuto.</p>
          </div>

          <ol className="step-list">
            {STEPS.map((step, i) => (
              <li key={i} className="step-item">
                <div className="step-num">{i + 1}</div>
                <div>
                  <div className="step-title">{step.title}</div>
                  <div className="step-desc">{step.desc}</div>
                  <div className="step-example">{step.example}</div>
                </div>
              </li>
            ))}
          </ol>

          <div style={{ textAlign: 'center', marginTop: '1.5rem' }}>
            <button className="btn btn-primary" onClick={() => navigate('/video')}>
              Fazer upload do meu vídeo →
            </button>
          </div>
        </div>
      )}
    </Layout>
  )
}
