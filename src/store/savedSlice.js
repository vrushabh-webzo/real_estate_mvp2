import { createSlice } from '@reduxjs/toolkit'
import { byId } from '../data/properties'

const load = () => {
  try {
    const ids = JSON.parse(localStorage.getItem('arcova.saved'))
    return Array.isArray(ids) ? ids.filter(byId) : [] // forget homes that are no longer listed
  } catch {
    return []
  }
}

const slice = createSlice({
  name: 'saved',
  initialState: load,
  reducers: {
    toggleSaved: (state, { payload }) =>
      state.includes(payload) ? state.filter((id) => id !== payload) : [...state, payload],
  },
})

export const { toggleSaved } = slice.actions
export default slice.reducer
