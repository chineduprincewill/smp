import { useContext, useEffect, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { AppContext } from '../../context/AppContext'

function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(json)
  } catch {
    return null
  }
}

function isTokenExpired(token, skewSeconds = 30) {
  if (!token) return true
  const payload = decodeJwt(token)
  if (!payload || typeof payload.exp !== 'number') return true
  const now = Math.floor(Date.now() / 1000)
  return payload.exp - skewSeconds <= now
}

const CHECK_INTERVAL_MS = 30_000

export default function AuthWatcher({ children }) {
  const { token } = useContext(AppContext)
  const navigate = useNavigate()

  const [expired, setExpired] = useState(false)

  const check = useCallback(() => {
    const currentToken = token || localStorage.getItem('authToken')
    if (isTokenExpired(currentToken)) {
      setExpired(true)
      return true
    }
    return false
  }, [token])

  useEffect(() => {
    setExpired(false)
    check()
  }, [check])

  useEffect(() => {
    const id = setInterval(check, CHECK_INTERVAL_MS)
    return () => clearInterval(id)
  }, [check])

  useEffect(() => {
    const onVisibility = () => {
      if (document.visibilityState === 'visible') check()
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [check])

  const handleRelogin = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('authUser')
    setExpired(false)
    navigate('/', { replace: true })   // ← make this your login route
  }

  return (
    <>
      {children}

      <AlertDialog open={expired}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Session expired</AlertDialogTitle>
            <AlertDialogDescription>
              Your login session has expired. Please sign in again to continue
              where you left off.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleRelogin}>
              Re-login
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}