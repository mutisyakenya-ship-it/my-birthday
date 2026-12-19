import type { Timestamp } from 'firebase/firestore'

export interface BirthdayMessage {
  id: string
  name: string
  message: string
  status: 'pending' | 'approved'
  createdAt: Timestamp
}