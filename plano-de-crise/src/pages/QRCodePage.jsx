import React, { useEffect, useState, useRef } from 'react'
import { getUser, getVideoUrl } from '../lib/supabase'
import { supabase } from '../lib/supabase'
import Layout from '../components/Layout'
import QRCode from 'qrcode'

export default function QRCodePage() {
  const [user, setUser] = useState(null)
  const [profile, setProfile] = useState(null)
  const [qrUrl, setQrUrl] = useState('')
  const canvasRef = useRef()

  useEffect(() => {
    async function load() {
      const u = await getUser()
      setUser(u)
      if (!u) return
      const { data } = await getVideoUrl(u.id)
      setProfile(data)

      // Generate or get public slug
      let slug = data?.public_slug
      if (!slug) {
        slug = u.id.slice(0, 8)
        await supabase.from('profiles').upsert({ id: u.id, public_slug: slug })
      }

      const url = `${window.location.origin}/p/${slug}`
      setQrUrl(url)
    }
    load()
  }, [])

  useEffect(() => {
    if (qrUrl && canvasRef.current) {
      QRCode.toCanvas(canvasRef.current, qrUrl, { width: 220, margin: 2 })
    }
  }, [qrUrl])

  async function handleDownload() {
    const url = canvasRef.current.toDataURL('image/png')
    const a = document.createElement('a')
    a.href = url
    a.download = 'qrcode-crise.png'
    a.click()
  }

  function handlePrint() {
    const canvas = canvasRef.current
    const url = canvas.toDataURL('image/png')
    const win = window.open('')
    win.document.write(`
      <html><head><title>QR Code - Plano de Crise</title>
      <style>
        body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; margin: 0; padding: 2rem; }
        img { border: 1px solid #eee; border-radius: 8px; padding: 16px; }
        h2 { margin-bottom: 8px; font-size: 18px; }
        p { color: #666; font-size: 13px; margin-top: 8px; }
      </style></head>
      <body>
        <h2>Meu QR Code de Crise</h2>
        <img src="${url}" width="220" />
        <p>Escaneie para acessar o vídeo e contatos de emergência</p>
      </body></html>
    `)
    win.document.close()
    win.print()
  }

  const hasVideo = !!profile?.video_url

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Meu QR Code</div>
        <div className="page-sub">Escaneie para acessar seu vídeo de crise</div>
      </div>

      {!hasVideo && (
        <div className="alert alert-warning">
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>
          Você ainda não enviou seu vídeo. O QR Code só funcionará após o upload.
        </div>
      )}

      <div className="card qr-card">
        <canvas ref={canvasRef} style={{ display: 'block', margin: '0 auto', borderRadius: 8 }} />
        {qrUrl && <p className="qr-url" style={{ marginTop: '1rem' }}>{qrUrl}</p>}
        <div className="qr-actions">
          <button className="btn btn-primary" onClick={handleDownload}>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={16} height={16}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
            Baixar QR Code
          </button>
          <button className="btn" onClick={handlePrint}>
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={16} height={16}><path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/></svg>
            Imprimir
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Como usar o QR Code</div>
        <ol style={{ paddingLeft: '1.25rem', fontSize: 13, color: 'var(--gray-600)', lineHeight: 2 }}>
          <li>Baixe ou imprima o QR Code</li>
          <li>Cole no seu cartão de crise ou documento pessoal</li>
          <li>Em caso de crise, qualquer pessoa pode escanear</li>
          <li>O QR Code abre diretamente o seu vídeo de instruções</li>
        </ol>
      </div>
    </Layout>
  )
}
