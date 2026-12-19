
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore'

import { db } from '../firebase/firestore'
import type { BirthdayMessage } from '../types/guestbook'

const messagesCollection = collection(db, 'birthdayMessages')

// Submit a new message for approval.
export async function submitBirthdayMessage(
  name: string,
  message: string,
) {
  const cleanName = name.trim()
  const cleanMessage = message.trim()

  if (!cleanName || cleanName.length > 40) {
    throw new Error('Please enter a name between 1 and 40 characters.')
  }

  if (!cleanMessage || cleanMessage.length > 500) {
    throw new Error('Your message must be between 1 and 500 characters.')
  }

  await addDoc(messagesCollection, {
    name: cleanName,
    message: cleanMessage,
    status: 'pending',
    createdAt: serverTimestamp(),
  })
}

// Public visitors only receive approved messages.
export function subscribeToBirthdayMessages(
  onMessages: (messages: BirthdayMessage[]) => void,
  onError?: (error: Error) => void,
) {
  const messagesQuery = query(
    messagesCollection,
    where('status', '==', 'approved'),
    orderBy('createdAt', 'desc'),
  )

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      })) as BirthdayMessage[]

      onMessages(messages)
    },
    (error) => onError?.(error),
  )
}

// Admin can retrieve all messages.
export function subscribeToAllMessages(
  onMessages: (messages: BirthdayMessage[]) => void,
  onError?: (error: Error) => void,
) {
  const messagesQuery = query(
    messagesCollection,
    orderBy('createdAt', 'desc'),
  )

  return onSnapshot(
    messagesQuery,
    (snapshot) => {
      const messages = snapshot.docs.map((document) => ({
        id: document.id,
        ...document.data(),
      })) as BirthdayMessage[]

      onMessages(messages)
    },
    (error) => onError?.(error),
  )
}

// Admin approves a message.
export async function approveBirthdayMessage(id: string) {
  await updateDoc(doc(db, 'birthdayMessages', id), {
    status: 'approved',
  })
}

// Admin deletes a message.
export async function deleteBirthdayMessage(id: string) {
  await deleteDoc(doc(db, 'birthdayMessages', id))
}
