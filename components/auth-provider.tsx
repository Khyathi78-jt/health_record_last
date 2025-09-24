"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"

interface AuthContextType {
  isLoggedIn: boolean
  userEmail: string | null
  login: (email: string) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check login state from localStorage
    const loginState = localStorage.getItem("isLoggedIn")
    const email = localStorage.getItem("userEmail")

    if (loginState === "true" && email) {
      setIsLoggedIn(true)
      setUserEmail(email)
    }
    setIsLoading(false)
  }, [])

  const login = (email: string) => {
    setIsLoggedIn(true)
    setUserEmail(email)
    localStorage.setItem("isLoggedIn", "true")
    localStorage.setItem("userEmail", email)
  }

  const logout = () => {
    setIsLoggedIn(false)
    setUserEmail(null)
    localStorage.removeItem("isLoggedIn")
    localStorage.removeItem("userEmail")
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <div className="w-8 h-8 bg-white rounded-full" />
          </div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return <AuthContext.Provider value={{ isLoggedIn, userEmail, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
