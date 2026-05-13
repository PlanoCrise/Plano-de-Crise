import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Auth ──────────────────────────────────────────────────────────────────────

export async function signUp(email, password, name) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } },
  })
  return { data, error }
}

export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  return { data, error }
}

export async function signOut() {
  return supabase.auth.signOut()
}

export async function getUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// ── Crisis Plan ───────────────────────────────────────────────────────────────

export async function saveCrisisPlan(userId, planData) {
  const { data, error } = await supabase
    .from('crisis_plans')
    .upsert({ user_id: userId, ...planData, updated_at: new Date().toISOString() })
    .select()
    .single()
  return { data, error }
}

export async function getCrisisPlan(userId) {
  const { data, error } = await supabase
    .from('crisis_plans')
    .select('*')
    .eq('user_id', userId)
    .single()
  return { data, error }
}

// ── Contacts ──────────────────────────────────────────────────────────────────

export async function getContacts(userId) {
  const { data, error } = await supabase
    .from('emergency_contacts')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: true })
  return { data, error }
}

export async function saveContact(userId, contact) {
  const { data, error } = await supabase
    .from('emergency_contacts')
    .upsert({ user_id: userId, ...contact })
    .select()
    .single()
  return { data, error }
}

export async function deleteContact(contactId) {
  const { error } = await supabase
    .from('emergency_contacts')
    .delete()
    .eq('id', contactId)
  return { error }
}

// ── Video ─────────────────────────────────────────────────────────────────────

export async function uploadVideo(userId, file, onProgress) {
  const ext = file.name.split('.').pop()
  const path = `${userId}/video-crise.${ext}`

  const { data, error } = await supabase.storage
    .from('crisis-videos')
    .upload(path, file, {
      upsert: true,
      onUploadProgress: ({ loaded, total }) => {
        if (onProgress) onProgress(Math.round((loaded / total) * 100))
      },
    })

  if (error) return { data: null, error }

  const { data: { publicUrl } } = supabase.storage
    .from('crisis-videos')
    .getPublicUrl(path)

  await supabase
    .from('profiles')
    .upsert({ id: userId, video_url: publicUrl, video_uploaded_at: new Date().toISOString() })

  return { data: { path, publicUrl }, error: null }
}

export async function getVideoUrl(userId) {
  const { data, error } = await supabase
    .from('profiles')
    .select('video_url, video_uploaded_at, public_slug')
    .eq('id', userId)
    .single()
  return { data, error }
}

export async function deleteVideo(userId) {
  const extensions = ['mp4', 'mov', 'avi', 'webm']
  for (const ext of extensions) {
    await supabase.storage.from('crisis-videos').remove([`${userId}/video-crise.${ext}`])
  }
  await supabase.from('profiles').upsert({ id: userId, video_url: null, video_uploaded_at: null })
}

// ── Public page ───────────────────────────────────────────────────────────────

export async function getPublicProfile(slug) {
  const { data, error } = await supabase
    .from('profiles')
    .select('id, public_slug, video_url')
    .eq('public_slug', slug)
    .single()

  if (error || !data) return { data: null, error }

  const { data: contacts } = await supabase
    .from('emergency_contacts')
    .select('name, phone, relation, notes')
    .eq('user_id', data.id)
    .eq('is_public', true)
    .order('created_at', { ascending: true })

  return { data: { ...data, contacts: contacts || [] }, error: null }
}
