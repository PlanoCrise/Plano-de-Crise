import React, { useEffect, useState } from 'react'
import { getUser, getContacts, saveContact, deleteContact } from '../lib/supabase'
import Layout from '../components/Layout'

const EMPTY_CONTACT = { name: '', phone: '', relation: '', notes: '', is_public: true }

export default function ContatosPage() {
  const [user, setUser] = useState(null)
  const [contacts, setContacts] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState(EMPTY_CONTACT)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    async function load() {
      const u = await getUser()
      setUser(u)
      if (!u) return
      const { data } = await getContacts(u.id)
      setContacts(data || [])
    }
    load()
  }, [])

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    if (!form.name || !form.phone) return
    setSaving(true)
    await saveContact(user.id, form)
    const { data } = await getContacts(user.id)
    setContacts(data || [])
    setForm(EMPTY_CONTACT)
    setShowForm(false)
    setSaving(false)
  }

  async function handleDelete(id) {
    if (!window.confirm('Remover este contato?')) return
    await deleteContact(id)
    setContacts(c => c.filter(x => x.id !== id))
  }

  function initials(name) {
    return name.split(' ').slice(0, 2).map(n => n[0]).join('').toUpperCase()
  }

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Contatos de emergência</div>
        <div className="page-sub">Pessoas e serviços para acionar em uma crise</div>
      </div>

      <div className="alert alert-info">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
        Os contatos marcados como públicos aparecerão na página acessada pelo QR Code.
      </div>

      {contacts.length === 0 && !showForm && (
        <div className="card" style={{ textAlign: 'center', padding: '2rem' }}>
          <div style={{ fontSize: 2 + 'rem', marginBottom: '.75rem' }}>📞</div>
          <div className="card-title" style={{ justifyContent: 'center' }}>Nenhum contato ainda</div>
          <p className="card-sub" style={{ marginBottom: '1rem' }}>Adicione pessoas de confiança para acionar em caso de crise</p>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>Adicionar contato</button>
        </div>
      )}

      {contacts.map(c => (
        <div key={c.id} className="contact-item">
          <div className="contact-avatar">{initials(c.name)}</div>
          <div style={{ flex: 1 }}>
            <div className="contact-name">{c.name}</div>
            <div className="contact-meta">
              {c.relation && <span>{c.relation}</span>}
              {c.relation && c.phone && <span>·</span>}
              {c.phone && <span>{c.phone}</span>}
            </div>
            {c.notes && <div style={{ fontSize: 12, color: 'var(--gray-600)', marginTop: 2 }}>{c.notes}</div>}
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            {c.is_public && <span className="badge badge-green">Público</span>}
            <button className="btn btn-ghost btn-sm" onClick={() => handleDelete(c.id)} title="Remover">
              <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} width={16} height={16}><path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
            </button>
          </div>
        </div>
      ))}

      {showForm && (
        <div className="card">
          <div className="card-title" style={{ marginBottom: '1rem' }}>Novo contato</div>
          <form onSubmit={handleSave}>
            <div className="form-row">
              <div className="form-group"><label>Nome *</label><input value={form.name} onChange={set('name')} placeholder="Nome completo" required /></div>
              <div className="form-group"><label>Telefone *</label><input value={form.phone} onChange={set('phone')} placeholder="(48) 9 9999-9999" required /></div>
            </div>
            <div className="form-group"><label>Relação</label><input value={form.relation} onChange={set('relation')} placeholder="Ex: filha, psicóloga, CAPS..." /></div>
            <div className="form-group"><label>Observações</label><textarea value={form.notes} onChange={set('notes')} placeholder="Instruções ou informações adicionais" style={{ minHeight: 70 }} /></div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, textTransform: 'none', fontSize: 13 }}>
                <input type="checkbox" checked={form.is_public} onChange={e => setForm(f => ({ ...f, is_public: e.target.checked }))} style={{ width: 'auto' }} />
                Mostrar na página pública (QR Code)
              </label>
            </div>
            <div style={{ display: 'flex', gap: '.5rem', justifyContent: 'flex-end' }}>
              <button type="button" className="btn" onClick={() => { setShowForm(false); setForm(EMPTY_CONTACT) }}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Salvando...' : 'Salvar contato'}</button>
            </div>
          </form>
        </div>
      )}

      {!showForm && contacts.length > 0 && (
        <button className="btn btn-primary" onClick={() => setShowForm(true)} style={{ marginTop: '.5rem' }}>
          + Adicionar contato
        </button>
      )}
    </Layout>
  )
}
