'use client'

import { useEffect, useState } from "react"
import UseAuthStore from "./store"
import { apiFetch, getStoredToken } from "./lib/api"

async function currentSession() {
  const token = getStoredToken()
  if (!token) return null
  try {
    const response = await apiFetch<{ user: any }>("/auth/me", { token })
    return response.user ?? null
  } catch {
    return null
  }
}

export default function Home() {
  const userStore = UseAuthStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    currentSession()
      .then((user) => {
        if (user) {
          userStore.setUser(user)
          window.location.href = "/panel"
          return
        }
        window.location.href = "/login"
      })
      .catch(() => (window.location.href = "/login"))
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
    </div>
  )
}
