// Personal feature (digit 1): filter by category. A pure function, no React, no Firebase.
export function filterByCategory(items, category) {
 if (category === 'All') return items
 return items.filter((item) => item.category === category)
}
