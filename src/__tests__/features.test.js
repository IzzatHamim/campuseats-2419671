import { describe, it, expect } from 'vitest'
import { filterByCategory } from '../features.js'

const menu = [
 { id: 'a', name: 'Nasi Kandaq', category: 'Rice' },
 { id: 'b', name: 'Mee Kolok', category: 'Noodles' },
 { id: 'c', name: 'Nasi Lemak', category: 'Rice' },
]

describe('filterByCategory', () => {
 it('keeps only the items of one category', () => {
  const result = filterByCategory(menu, 'Rice')
  expect(result.map((i) => i.id)).toEqual(['a', 'c'])
 })

 it('returns every item for "All"', () => {
  expect(filterByCategory(menu, 'All')).toHaveLength(3)
 })

 it('returns an empty list for an unknown category', () => {
  expect(filterByCategory(menu, 'Dessert')).toEqual([])
 })
})
