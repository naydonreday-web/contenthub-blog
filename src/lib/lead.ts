import { createStore } from './storage'

/** The details a reader gave to unlock downloads, so the next one is one click. */
export interface Lead {
  name: string
  email: string
  role: string
}
export const leadStore = createStore<Lead | null>('lead', null)

/** Resource ids this browser has downloaded. */
export const downloadedStore = createStore<string[]>('downloaded', [])
