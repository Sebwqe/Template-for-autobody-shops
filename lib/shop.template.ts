export const shop = {
  name: "Your Shop Name",
  phone: '(555) 555-5555',
  phoneHref: 'tel:+15555555555',
  description:
    'Brief shop description — what you do, how long you have been around, and what area you serve.',
  address: {
    street: '123 Main Street',
    city: 'Your City',
    state: 'NY',
    zip: '00000',
    area: 'Neighborhood · Route or Highway',
  },
  hours: {
    weekdays: 'Mon–Fri 8 AM – 6 PM',
    saturday: 'Sat 9 AM – 12 PM',
    sunday: 'Sun Closed',
  },
  established: 2000,
  certifications: [
    'Locally owned & operated',
    'Est. 2000',
    'Certification or badge here',
    'Lifetime warranty on repairs',
    'Fully licensed & insured',
    'Towing available',
    'Add more as needed',
  ],
  services: {
    collision: {
      title: 'Collision Repair',
      slug: 'collision',
      summary:
        'One sentence describing your collision repair service.',
      rentalNote:
        'Note about rental cars or loaner vehicles while repairs are underway.',
      points: [
        'Point one about your process or what sets you apart',
        'Point two — insurance help, estimates, etc.',
        'Point three — turnaround time, warranty, etc.',
        'Point four — any additional selling point',
      ],
    },
    restorations: {
      title: 'Custom & Restorations',
      slug: 'restorations',
      summary: 'One sentence describing your custom or restoration work.',
      items: [
        { title: 'Service One', desc: 'Brief description of this specialty service.' },
        { title: 'Service Two', desc: 'Brief description of this specialty service.' },
        { title: 'Service Three', desc: 'Brief description of this specialty service.' },
        { title: 'Service Four', desc: 'Brief description of this specialty service.' },
      ],
    },
    rentals: {
      title: 'Car & Truck Rentals',
      slug: 'rentals',
      summary: 'One sentence about on-site rental availability.',
      items: [
        { title: 'Rental Partner One', desc: 'Description of rental option.' },
        { title: 'Rental Partner Two', desc: 'Description of rental option.' },
      ],
    },
    specialty: {
      title: 'Specialty Service Name',
      slug: 'specialty-service',
      summary: 'Optional unique service or local offering worth highlighting.',
    },
  },
} as const
