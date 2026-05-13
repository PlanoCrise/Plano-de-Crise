import React, { useEffect, useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { getUser, uploadVideo, getVideoUrl, deleteVideo } from '../lib/supabase'
import Layout from '../components/Layout'

export default function VideoPage() {
  const [user, setUser] = useState(null)
  const [videoUrl, setVideoUrl] = useState(null)
  const [uploadedAt, setUploadedAt] = useState(null)
  const [progress, setProgress] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef()
  const navigate = useNavigate()

  useEffect(() => {
    async function load() {
      const u = await getUser()
      setUser(u)
      if (!u) return
      const { data } = await getVideoUrl(u.id)
      if (data?.video_url) { setVideoUrl(data.video_url); setUploadedAt(data.video_uploaded_at) }
    }
    load()
  }, [])

  async function handleFile(e) {
    const file = e.target.files?.[0]
    if (!file) return
    const allowed = ['video/mp4', 'video/quicktime', 'video/avi', 'video/webm']
    if (!allowed.includes(file.type)) { setError('Formato não suportado. Use MP4, MOV, AVI ou WebM.'); return }
    if (file.size > 100 * 1024 * 1024) { setError('O arquivo é muito grande. Máximo de 100MB.'); return }
    setError('')
    setUploading(true)
    setProgress(0)
    const { data, error } = await uploadVideo(user.id, file, setProgress)
    setUploading(false)
    if (error) { setError('Erro ao enviar o vídeo. Tente novamente.'); return }
    setVideoUrl(data.publicUrl)
    setUploadedAt(new Date().toISOString())
  }

  async function handleDelete() {
    if (!window.confirm('Tem certeza que deseja remover o vídeo?')) return
    await deleteVideo(user.id)
    setVideoUrl(null)
    setUploadedAt(null)
  }

  const formattedDate = uploadedAt
    ? new Date(uploadedAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
    : ''

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Meu vídeo de crise</div>
        <div className="page-sub">Faça upload do vídeo que você gravou seguindo o tutorial</div>
      </div>

      {!videoUrl && !uploading && (
        <>
          <div className="upload-area" onClick={() => fileRef.current?.click()}>
            <span className="upload-icon">📹</span>
            <p>Clique para selecionar seu vídeo</p>
            <small>Formatos aceitos: MP4, MOV, AVI, WebM — Máximo 1 minuto / 100MB</small>
          </div>
          <input ref={fileRef} type="file" accept="video/mp4,video/quicktime,video/avi,video/webm" style={{ display: 'none' }} onChange={handleFile} />
          {error && <p className="form-error" style={{ marginTop: '.5rem' }}>{error}</p>}
        </>
      )}

      {uploading && (
        <div className="card">
          <div className="card-title">Enviando vídeo...</div>
          <div style={{ fontSize: 13, color: 'var(--gray-600)', marginBottom: '.75rem' }}>{progress}%</div>
          <div className="progress-bar"><div className="progress-fill" style={{ width: `${progress}%` }} /></div>
        </div>
      )}

      {videoUrl && !uploading && (
        <>
          <div className="alert alert-success">
            <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            Vídeo enviado com sucesso! Agora você pode gerar seu QR Code.
          </div>

          <div className="card">
            <div className="card-title">
              <span>🎥</span> Seu vídeo de crise
              <span className="badge badge-green" style={{ marginLeft: 'auto' }}>Enviado</span>
            </div>
            {formattedDate && <p className="card-sub">Enviado em {formattedDate}</p>}
            <div className="video-wrapper" style={{ marginTop: '1rem' }}>
              <video controls src={videoUrl} style={{ width: '100%', maxHeight: 360, display: 'block' }} />
            </div>
            <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginTop: '.75rem' }}>
              <button className="btn btn-danger" onClick={handleDelete}>
                <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={16} height={16}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                Remover e enviar outro
              </button>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <button className="btn btn-primary" onClick={() => navigate('/qrcode')}>
              Gerar meu QR Code →
            </button>
          </div>
        </>
      )}
    </Layout>
  )
}
