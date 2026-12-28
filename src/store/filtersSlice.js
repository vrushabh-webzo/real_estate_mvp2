import { createSelector, createSlice } from '@reduxjs/toolkit'
import { properties } from '../data/properties'

const initialState = { deal: 'buy', query: '', type: 'any', beds: 0, maxPrice: 0, sort: 'newest' }

const slice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilters: (state, { payload }) => {
      // Sale and rent prices are on different scales, so a price cap never carries over.
      if (payload.deal && payload.deal !== state.deal) state.maxPrice = 0
      Object.assign(state, payload)
    },
    resetFilters: (state) => ({ ...initialState, deal: state.deal }),
  },
})

export const { setFilters, resetFilters } = slice.actions
export default slice.reducer

const sorters = {
  newest: (a, b) => b.listed.localeCompare(a.listed),
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  size: (a, b) => b.sqft - a.sqft,
}

export const selectResults = createSelector(
  (state) => state.filters,
  (f) => {
    const q = f.query.trim().toLowerCase()
    return properties
      .filter(
        (p) =>
          p.deal === f.deal &&
          (f.type === 'any' || p.type === f.type) &&
          p.beds >= f.beds &&
          (!f.maxPrice || p.price <= f.maxPrice) &&
          (!q || `${p.title} ${p.address} ${p.area}`.toLowerCase().includes(q)),
      )
      .sort(sorters[f.sort])
  },
)
