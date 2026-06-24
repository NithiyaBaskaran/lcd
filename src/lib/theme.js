export const theme = {
  cream:     '#FFF8F0',
  white:     '#FFFFFF',
  clay:      '#E8C9A0',
  rose:      '#E8A598',
  sky:       '#A8CADE',
  mint:      '#A8D5B5',
  sun:       '#F5D06A',
  charcoal:  '#2C2C2C',
  gray:      '#7A7A7A',
  lightGray: '#F0EFED',
  accent:    '#D4614B',
  accentDark:'#B8503D',
  green:     '#2E7D32',
}

export const badgeColors = {
  'Bestseller': { bg: '#F5D06A', text: '#2C2C2C' },
  'New':        { bg: '#A8CADE', text: '#2C2C2C' },
  'Top Rated':  { bg: '#A8D5B5', text: '#2C2C2C' },
}

// Price stored in paise in DB → display in rupees
export const toRupees = (paise) => Math.round(paise / 100)
export const formatPrice = (paise) => `₹${toRupees(paise)}`
