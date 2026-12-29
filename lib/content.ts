// Everything on the site that is likely to change lives here.

export const links = {
  facebook: 'https://www.facebook.com/hwvciph',
  instagram: 'https://www.instagram.com/hwvci_arrowheads',
  messenger: 'https://www.messenger.com/t/1444734995826323',
}

export const mapLink = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`

export const navLinks = [
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Branches', id: 'branches' },
  { label: 'FAQ', id: 'faq' },
  { label: 'Contact', id: 'contact' },
]

export const mainBranch = {
  name: 'Muntinlupa',
  address: '92RV+77P, Putatan, Muntinlupa, Metro Manila',
}

export const gatherings = [
  {
    title: 'Sunday School',
    when: 'Sundays, 10:00 AM to 12:00 PM',
    description:
      'Bible stories, crafts and games for the kids, held while the main service is going on.',
    photo: { name: 'sunday-school', height: 675 },
    alt: 'A teacher talking with a group of small children around a table',
  },
  {
    title: 'Youth Fellowship',
    when: '2nd and 4th Sunday of the month, 2:00 to 4:00 PM',
    description:
      'An afternoon for young people to hang out, talk about faith and get to know each other.',
    photo: { name: 'youth-fellowship', height: 503 },
    alt: 'The youth group squeezed together for a photo after a meeting',
  },
  {
    title: 'Koinonia',
    when: 'Last Sunday of the month, 12:00 to 2:00 PM',
    description:
      'Koinonia is Greek for fellowship. For us that means staying after the service to eat together.',
    photo: { name: 'koinonia', height: 506 },
    alt: 'A table of shared food: baked macaroni, pizza, fruit salad and bananas',
  },
]

export interface Branch {
  name: string
  address?: string
  photo: string
  height: number
}

export const branches: { country: string; list: Branch[] }[] = [
  {
    country: 'Philippines',
    list: [
      { name: 'Las Piñas', address: 'C2G2+FWR, Las Piñas, 1740 Metro Manila', photo: 'laspinas', height: 181 },
      { name: 'Bicol', address: '2PXV+9R, Legazpi City, Albay', photo: 'bicol', height: 179 },
      { name: 'Batangas', address: 'R8HQ+GCV, San Juan, Batangas', photo: 'batangas', height: 193 },
      { name: 'Calamba', photo: 'calamba', height: 180 },
    ],
  },
  {
    country: 'Japan',
    list: [
      { name: 'Mie', address: '3 Chome-2-6 Nomachinaka, Suzuka, Mie 510-0216, Japan', photo: 'mie', height: 190 },
      { name: 'Anjo', address: 'Ikenishi-69 Ikeuracho, Anjo, Aichi 446-0066, Japan', photo: 'anjo', height: 169 },
    ],
  },
]

export const faqs = [
  {
    question: 'What time is the Sunday service?',
    answer:
      'At the main branch in Muntinlupa, 9:30 AM to 12:00 PM. Try to come about 15 minutes early so you have time to find a seat and say hello.',
  },
  {
    question: 'Can I come if I’m not a member?',
    answer:
      'Yes. Anyone can walk in, whatever your background or beliefs, and you don’t need to tell us ahead of time.',
  },
  {
    question: 'Is there parking?',
    answer:
      'Yes, parking at the main branch is free. There are accessible spaces near the main entrance.',
  },
  {
    question: 'Can I watch online?',
    answer: 'Yes. We stream the Sunday service on Facebook Live, on our Facebook page.',
  },
  {
    question: 'Is there something for my kids?',
    answer:
      'Sunday School runs during the service, from 10:00 AM. Older kids can join the Youth Fellowship, and we also hold summer camps.',
  },
  {
    question: 'How do I find out about upcoming events?',
    answer: 'We post them on Facebook and Instagram.',
  },
]
