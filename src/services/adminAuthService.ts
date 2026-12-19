
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'

import type { User } from 'firebase/auth'
import { auth } from '../firebase/auth'

export function adminLogin(email: string, password: string) {
  return signInWithEmailAndPassword(auth, email, password)
}

export function adminLogout() {
  return signOut(auth)
}

export function observeAdminAuth(
  callback: (user: User | null) => void,
) {
  return onAuthStateChanged(auth, callback)
}
