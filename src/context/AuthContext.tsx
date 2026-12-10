import React, { createContext, useContext, useEffect, useState } from 'react'
import { COLLEGE_CONFIG } from '@/config/college'
import { isSupabaseConfigured, supabase } from '@/lib/supabase'
import type { UserProfile, UserRole } from '@/types/auth'

interface LoginResult {
  success: boolean
  error?: string
  user?: UserProfile
}

interface ResetResult {
  success: boolean
  message: string
}

interface AuthContextValue {
  user: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
  isBackendConnected: boolean
  isDevPreview: boolean
  login: (email: string, password: string) => Promise<LoginResult>
  enterDevPreview: (role: UserRole) => void
  sendPasswordReset: (email: string) => Promise<ResetResult>
  refreshProfile: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

async function fetchProfileFromSupabase(userId: string): Promise<{
  profile: UserProfile | null
  error?: string
}> {
  if (!supabase) {
    return { profile: null, error: 'Supabase client is not configured.' }
  }

  const { data: profileRow, error: profileError } = await supabase
    .from('profiles')
    .select('id, email, full_name, role, is_active')
    .eq('id', userId)
    .maybeSingle()

  if (profileError) {
    return {
      profile: null,
      error: `Profile lookup failed: ${profileError.message}`,
    }
  }

  if (!profileRow) {
    return {
      profile: null,
      error:
        'Account profile not found in public.profiles for this Auth user. Run the profile SQL in Supabase SQL Editor.',
    }
  }

  if (!profileRow.is_active) {
    return {
      profile: null,
      error: 'Your account has been deactivated. Please contact the HOD.',
    }
  }

  const role = profileRow.role as UserRole
  if (!['hod', 'admin', 'faculty'].includes(role)) {
    return {
      profile: null,
      error: 'Your account does not have an authorized institutional role.',
    }
  }

  let facultyId: string | undefined
  let designation: string | undefined

  if (role === 'faculty') {
    const { data: facultyRow } = await supabase
      .from('faculty')
      .select('id, designation, account_status')
      .eq('profile_id', userId)
      .maybeSingle()

    if (facultyRow && facultyRow.account_status !== 'active') {
      return {
        profile: null,
        error: 'Your faculty account is currently inactive. Please contact the HOD.',
      }
    }
    facultyId = facultyRow?.id
    designation = facultyRow?.designation
  }

  return {
    profile: {
      id: profileRow.id,
      email: profileRow.email,
      fullName: profileRow.full_name,
      role,
      department: COLLEGE_CONFIG.department,
      designation:
        designation ||
        (role === 'hod'
          ? 'Head of Department'
          : role === 'admin'
            ? 'Department Administrator'
            : 'Faculty'),
      facultyId,
    },
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [isDevPreview, setIsDevPreview] = useState(false)
  const [isLoading, setIsLoading] = useState<boolean>(isSupabaseConfigured)

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      return
    }

    const client = supabase
    let mounted = true

    const initSession = async () => {
      try {
        const {
          data: { session },
        } = await client.auth.getSession()

        if (session?.user && mounted) {
          const { profile } = await fetchProfileFromSupabase(session.user.id)
          if (mounted && profile) {
            setUser(profile)
          }
        }
      } finally {
        if (mounted) setIsLoading(false)
      }
    }

    void initSession()

    const {
      data: { subscription },
    } = client.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT') {
        if (mounted) setUser(null)
        return
      }
      if (!session?.user) {
        return
      }
      if (event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED') {
        // Defer outside the auth lock callback to prevent Supabase client deadlock
        const uid = session.user.id
        setTimeout(() => {
          if (!mounted) return
          void fetchProfileFromSupabase(uid).then(({ profile }) => {
            if (mounted && profile) {
              setUser(profile)
            }
          })
        }, 0)
      }
    })

    return () => {
      mounted = false
      subscription.unsubscribe()
    }
  }, [])

  const login = async (email: string, password: string): Promise<LoginResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        error:
          'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.',
      }
    }

    setIsLoading(true)
    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    })

    if (error || !data.user) {
      setIsLoading(false)
      return { success: false, error: error?.message || 'Invalid email or password.' }
    }

    const { profile, error: profileError } = await fetchProfileFromSupabase(data.user.id)
    if (!profile) {
      await supabase.auth.signOut()
      setIsLoading(false)
      return { success: false, error: profileError || 'Unauthorized account.' }
    }

    setUser(profile)
    setIsLoading(false)
    return { success: true, user: profile }
  }

  const sendPasswordReset = async (email: string): Promise<ResetResult> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        success: false,
        message:
          'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local first.',
      }
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), {
      redirectTo: `${window.location.origin}/login`,
    })

    if (error) {
      return { success: false, message: error.message }
    }

    return {
      success: true,
      message: `If an account exists for ${email.trim().toLowerCase()}, a password reset link has been sent.`,
    }
  }

  const refreshProfile = async () => {
    if (!isSupabaseConfigured || !supabase || !user) return
    const { profile } = await fetchProfileFromSupabase(user.id)
    if (profile) {
      setUser(profile)
    }
  }

  const enterDevPreview = (role: UserRole) => {
    if (!import.meta.env.DEV) return
    setIsDevPreview(true)
    setUser({
      id: `dev-preview-${role}`,
      email: `${role}@rymec.edu.in`,
      fullName:
        role === 'hod'
          ? 'Dr. HOD (Preview)'
          : role === 'admin'
            ? 'Dept Admin (Preview)'
            : 'Prof. Faculty (Preview)',
      role,
      department: COLLEGE_CONFIG.department,
      designation:
        role === 'hod'
          ? 'Head of Department'
          : role === 'admin'
            ? 'Department Administrator'
            : 'Assistant Professor',
    })
  }

  const logout = async () => {
    if (isSupabaseConfigured && supabase && !isDevPreview) {
      await supabase.auth.signOut()
    }
    setIsDevPreview(false)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        isBackendConnected: isSupabaseConfigured,
        isDevPreview,
        login,
        enterDevPreview,
        sendPasswordReset,
        refreshProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return ctx
}
