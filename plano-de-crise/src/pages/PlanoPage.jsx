import React, { useEffect, useState } from 'react'
import { getUser, getCrisisPlan, saveCrisisPlan } from '../lib/supabase'
import Layout from '../components/Layout'

const EMPTY = {
  name: '', phone: '', cell: '', address: '', birthdate: '', rg: '', sus_card: '', service: '', district: '',
  crisis_triggers: '', crisis_description: '', how_to_care: '',
  contact_name: '', contact_phone: '', contact_address: '', contact_tasks: '',
  team_name: '', team_address: '', team_phone: '',
  blood_type: '', allergies: '', diseases: '', limitations: '',
  clinical_meds: '', psychiatric_meds: '', forbidden_meds: '',
  hospitalization_preferred: '', hospitalization_avoid: '', hospitalization_approach: '', hospitalization_companion: '',
  hospitalization_notify: '', no_hospitalization_stay: '',
}

export default function PlanoPage() {
  const [user, setUser] = useState(null)
  const [form, setForm] = useState(EMPTY)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    async function load() {
      const u = await getUser()
      setUser(u)
      if (!u) return
      const { data } = await getCrisisPlan(u.id)
      if (data) setForm({ ...EMPTY, ...data })
    }
    load()
  }, [])

  function set(field) {
    return e => setForm(f => ({ ...f, [field]: e.target.value }))
  }

  async function handleSave(e) {
    e.preventDefault()
    setSaving(true)
    await saveCrisisPlan(user.id, form)
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <Layout user={user}>
      <div className="page-header">
        <div className="page-title">Plano de Crise</div>
        <div className="page-sub">Preencha com calma, quando estiver fora de uma crise</div>
      </div>

      <div className="alert alert-info">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"/></svg>
        <span>Suas informações são confidenciais e só podem ser acessadas por você.</span>
      </div>

      <form onSubmit={handleSave}>
        <div className="plan-section">
          <div className="plan-section-title">Identificação</div>
          <div className="form-group"><label>Serviço vinculado</label><input value={form.service} onChange={set('service')} placeholder="Ex: CAPS II Ponta do Coral" /></div>
          <div className="form-group"><label>Nome completo</label><input value={form.name} onChange={set('name')} placeholder="Seu nome completo" /></div>
          <div className="form-row">
            <div className="form-group"><label>Telefone</label><input value={form.phone} onChange={set('phone')} placeholder="(48) 3333-3333" /></div>
            <div className="form-group"><label>Celular</label><input value={form.cell} onChange={set('cell')} placeholder="(48) 9 9999-9999" /></div>
          </div>
          <div className="form-group"><label>Endereço</label><input value={form.address} onChange={set('address')} placeholder="Rua, número, bairro, cidade" /></div>
          <div className="form-row">
            <div className="form-group"><label>Data de nascimento</label><input type="date" value={form.birthdate} onChange={set('birthdate')} /></div>
            <div className="form-group"><label>RG / CPF</label><input value={form.rg} onChange={set('rg')} placeholder="Documento de identidade" /></div>
          </div>
          <div className="form-group"><label>Cartão do SUS</label><input value={form.sus_card} onChange={set('sus_card')} placeholder="Número do cartão SUS" /></div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Sobre a crise</div>
          <div className="form-group"><label>O que faz eu ter crise?</label><textarea value={form.crisis_triggers} onChange={set('crisis_triggers')} placeholder="Descreva os gatilhos que costumam provocar uma crise" /></div>
          <div className="form-group"><label>Como é a minha crise? Como ela costuma ocorrer?</label><textarea value={form.crisis_description} onChange={set('crisis_description')} placeholder="Descreva como você se sente e o que acontece durante uma crise" /></div>
          <div className="form-group"><label>Como devo ser cuidada numa situação de crise</label><textarea value={form.how_to_care} onChange={set('how_to_care')} placeholder="Descreva como as pessoas podem te ajudar melhor" /></div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Pessoa de referência</div>
          <div className="form-row">
            <div className="form-group"><label>Nome</label><input value={form.contact_name} onChange={set('contact_name')} placeholder="Nome da pessoa de confiança" /></div>
            <div className="form-group"><label>Telefone</label><input value={form.contact_phone} onChange={set('contact_phone')} placeholder="(48) 9 9999-9999" /></div>
          </div>
          <div className="form-group"><label>Endereço</label><input value={form.contact_address} onChange={set('contact_address')} placeholder="Endereço da pessoa de referência" /></div>
          <div className="form-group"><label>Tarefas da pessoa de contato</label><textarea value={form.contact_tasks} onChange={set('contact_tasks')} placeholder="O que essa pessoa deve fazer em caso de crise?" /></div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Equipe de referência</div>
          <div className="form-group"><label>Nome da equipe/serviço</label><input value={form.team_name} onChange={set('team_name')} placeholder="Ex: CAPS II Ponta do Coral" /></div>
          <div className="form-row">
            <div className="form-group"><label>Endereço</label><input value={form.team_address} onChange={set('team_address')} placeholder="Endereço do serviço" /></div>
            <div className="form-group"><label>Telefone</label><input value={form.team_phone} onChange={set('team_phone')} placeholder="(48) 3333-3333" /></div>
          </div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Saúde</div>
          <div className="form-row">
            <div className="form-group"><label>Tipo sanguíneo</label><input value={form.blood_type} onChange={set('blood_type')} placeholder="Ex: A+" /></div>
            <div className="form-group"><label>Alergias</label><input value={form.allergies} onChange={set('allergies')} placeholder="Liste as alergias" /></div>
          </div>
          <div className="form-group"><label>Doenças existentes</label><input value={form.diseases} onChange={set('diseases')} placeholder="Condições de saúde relevantes" /></div>
          <div className="form-group"><label>Limitações e deficiências</label><input value={form.limitations} onChange={set('limitations')} placeholder="Informe se houver" /></div>
          <div className="form-group"><label>Medicações clínicas diárias e doses</label><textarea value={form.clinical_meds} onChange={set('clinical_meds')} placeholder="Medicamentos que você usa regularmente" /></div>
          <div className="form-group"><label>Medicação psiquiátrica atual e dosagem</label><textarea value={form.psychiatric_meds} onChange={set('psychiatric_meds')} placeholder="Medicamentos psiquiátricos e dosagens" /></div>
          <div className="form-group"><label>Medicação que NÃO posso usar</label><textarea value={form.forbidden_meds} onChange={set('forbidden_meds')} placeholder="Medicamentos contraindicados e possíveis efeitos" /></div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Em caso de internação psiquiátrica</div>
          <div className="form-group"><label>Gostaria de ser internada em</label><input value={form.hospitalization_preferred} onChange={set('hospitalization_preferred')} placeholder="Nome do serviço ou local preferido" /></div>
          <div className="form-group"><label>Onde não gostaria de ser internada</label><input value={form.hospitalization_avoid} onChange={set('hospitalization_avoid')} placeholder="Locais que prefere evitar" /></div>
          <div className="form-group"><label>Como gostaria de ser abordada para a internação</label><textarea value={form.hospitalization_approach} onChange={set('hospitalization_approach')} placeholder="Descreva como prefere ser tratada nessa situação" /></div>
          <div className="form-group"><label>Quem gostaria que estivesse presente</label><input value={form.hospitalization_companion} onChange={set('hospitalization_companion')} placeholder="Nome da pessoa de confiança" /></div>
          <div className="form-group"><label>Avise essas pessoas que estou sendo internada</label><textarea value={form.hospitalization_notify} onChange={set('hospitalization_notify')} placeholder="Nomes e contatos de quem deve ser avisado" /></div>
        </div>

        <div className="plan-section">
          <div className="plan-section-title">Em caso de não internação</div>
          <div className="form-group"><label>Gostaria de ficar com (nome e local)</label><input value={form.no_hospitalization_stay} onChange={set('no_hospitalization_stay')} placeholder="Nome da pessoa e endereço" /></div>
        </div>

        <div style={{ display: 'flex', gap: '.75rem', justifyContent: 'flex-end', paddingBottom: '2rem' }}>
          <button type="button" className="btn" onClick={() => setForm(EMPTY)}>Limpar</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saved ? '✓ Salvo!' : saving ? 'Salvando...' : 'Salvar plano'}
          </button>
        </div>
      </form>
    </Layout>
  )
}
