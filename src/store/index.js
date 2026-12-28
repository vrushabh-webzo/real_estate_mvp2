import { configureStore } from '@reduxjs/toolkit'
import filters from './filtersSlice'
import saved from './savedSlice'

export const store = configureStore({ reducer: { filters, saved } })

let last = store.getState().saved
store.subscribe(() => {
  const { saved } = store.getState()
  if (saved === last) return
  last = saved
  try {
    localStorage.setItem('arcova.saved', JSON.stringify(saved))
  } catch {
    // Storage can be blocked; saved homes then last for this visit only.
  }
})
