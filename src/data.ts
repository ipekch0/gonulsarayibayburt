export const site = {
  name: 'Gönül Sarayı',
  city: 'Bayburt',
  tagline: 'Coffee & Food',
  phone: '0458 240 29 69',
  phoneHref: 'tel:+904582402969',
  email: 'bilgi@bayburtgonulsarayi.com',
  emailHref: 'mailto:bilgi@bayburtgonulsarayi.com',
  address: 'Zahit Mahallesi, Ayyıldız Caddesi 24/C, Bayburt Merkez',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=G%C3%B6n%C3%BCl+Saray%C4%B1+Bayburt+Ayy%C4%B1ld%C4%B1z',
  instagram: 'https://www.instagram.com/gonulsarayibayburt/',
  hours: 'Her gün 08:00 – 24:00',
  rating: '4.5',
}

export const navLinks: { href: string; label: string; route?: boolean }[] = [
  { href: '#hikaye', label: 'Hikâye' },
  { href: '/menu', label: 'Menü', route: true },
  { href: '#lezzetler', label: 'Lezzetler' },
  { href: '#mekan', label: 'Mekân' },
  { href: '#ziyaret', label: 'Ziyaret' },
]


export const menuHighlights = [
  {
    category: 'Kahvaltı',
    title: 'Serpme Kahvaltı',
    description:
      'Bayburt balı, tulum, telli peynir, helva, sigara böreği, sahanda yumurta ve mini kuymak veya menemen ile termos çay.',
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Yöresel',
    title: 'Kuymak',
    description:
      'Karadeniz’in klasik lezzeti — en orijinalinden, sıcak ve akışkan. Bayburt sabahlarının vazgeçilmezi.',
    image:
      'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Izgara',
    title: 'Saray Çökertme',
    description:
      'İç bonfile, kapya ve yeşil biber, soya sosu, patates cips, süzme yoğurt ve Gönül Sarayı özel sosları.',
    image:
      'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
  },
  {
    category: 'Tatlı',
    title: 'Fıstıklı Künefe',
    description:
      'Sıcak künefe, Antep fıstığı ve dondurma seçeneği. Kahvenin yanında gönülden bir final.',
    image:
      'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&w=1200&q=80',
  },
]

export const categories = [
  'Kahvaltılar',
  'Gözleme',
  'Yöresel',
  'Izgara',
  'Burger & Pizza',
  'Tatlılar',
  'Kahve & Çay',
]

export const images = {
  hero:
    'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=2000&q=85',
  story:
    'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80',
  atmosphere:
    'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80',
  coffee:
    'https://images.unsplash.com/photo-1511920170033-f8396924c348?auto=format&fit=crop&w=1200&q=80',
  notes:
    'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80',
}
