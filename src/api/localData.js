/** @typedef {Object} Event
 * @property {string} id
 * @property {string} title
 * @property {string} artist
 * @property {string} category
 * @property {string} location
 * @property {string} city
 * @property {string} country
 * @property {string} [continent]
 * @property {string} date
 * @property {string} created_date
 * @property {number} price_regular
 * @property {number} price_vip
 * @property {number} price_backstage
 * @property {number} tickets_sold
 * @property {number} capacity
 * @property {boolean} is_trending
 * @property {number} [discount_percent]
 * @property {string} [discount_label]
 * @property {string} image_url
 * @property {string} description
 */

/** @typedef {Object} TicketData
 * @property {string} event_id
 * @property {number} [quantity]
 * @property {string} [status]
 * @property {*} [other]
 */

const STORAGE_KEYS = {
  events: 'skyqueens_events',
  wishlist: 'skyqueens_wishlist',
  tickets: 'skyqueens_tickets',
  newsletter: 'skyqueens_newsletter',
};

const isBrowser = typeof window !== 'undefined';
const storage = isBrowser ? window.localStorage : null;
const continentByCountry = {
  USA: 'North America',
  Canada: 'North America',
  UK: 'Europe',
  Germany: 'Europe',
  France: 'Europe',
  Spain: 'Europe',
};

/** @param {Event} event */
const normalizeEvent = (event) => ({
  ...event,
  continent: event.continent || continentByCountry[event.country] || 'Other',
});

/** @param {Event[]} events */
const normalizeEvents = (events) => {
  if (!Array.isArray(events)) return [];
  return events.map(normalizeEvent);
};

const defaultEvents = [
  {
    id: 'event-1',
    title: 'SkyQueens Summer Festival',
    artist: 'Luna Starr',
    category: 'festivals',
    location: 'Sunset Gardens',
    city: 'Austin',
    country: 'USA',
    date: '2026-08-22T20:00:00.000Z',
    created_date: '2026-05-01T08:00:00.000Z',
    price_regular: 85,
    price_vip: 140,
    price_backstage: 220,
    tickets_sold: 4120,
    capacity: 12000,
    is_trending: true,
    discount_percent: 15,
    discount_label: '15% Off',
    image_url: 'https://images.unsplash.com/photo-1518976024611-488c6c0e9f16?auto=format&fit=crop&w=1200&q=80',
    description: 'Experience a sunset party with live performances, vibrant stages, and premium food courts. Celebrate summer in style.',
  },
  {
    id: 'event-2',
    title: 'Midnight City Concert',
    artist: 'Nova Pulse',
    category: 'concerts',
    location: 'Neon Arena',
    city: 'Miami',
    country: 'USA',
    date: '2026-09-10T21:00:00.000Z',
    created_date: '2026-05-15T11:00:00.000Z',
    price_regular: 65,
    price_vip: 110,
    price_backstage: 185,
    tickets_sold: 7800,
    capacity: 10000,
    is_trending: true,
    discount_percent: 10,
    discount_label: '10% Off',
    image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description: 'A high-energy night filled with electronic beats, lasers, and special stage guests. Perfect for fans of modern pop and EDM.',
  },
  {
    id: 'event-3',
    title: 'Global Sports Showcase',
    artist: 'Champions United',
    category: 'sports',
    location: 'Victory Stadium',
    city: 'London',
    country: 'UK',
    date: '2026-10-05T17:00:00.000Z',
    created_date: '2026-06-01T09:00:00.000Z',
    price_regular: 120,
    price_vip: 200,
    price_backstage: 320,
    tickets_sold: 15200,
    capacity: 18000,
    is_trending: false,
    image_url: 'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80',
    description: 'Witness the biggest names in sports compete in a thrilling international showcase event.',
  },
  {
    id: 'event-4',
    title: 'Neon Nights Party',
    artist: 'DJ Aura',
    category: 'parties',
    location: 'Skyline Club',
    city: 'Berlin',
    country: 'Germany',
    date: '2026-09-28T22:30:00.000Z',
    created_date: '2026-06-05T10:30:00.000Z',
    price_regular: 55,
    price_vip: 95,
    price_backstage: 160,
    tickets_sold: 6200,
    capacity: 9000,
    is_trending: true,
    image_url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80',
    description: 'A high-energy nightlife experience with immersive lighting, live DJs, and premium bottle service.',
  },
  {
    id: 'event-5',
    title: 'Symphony Under Stars',
    artist: 'Orchestra Vera',
    category: 'shows',
    location: 'Grand Pavilion',
    city: 'Paris',
    country: 'France',
    date: '2026-11-18T19:30:00.000Z',
    created_date: '2026-06-10T13:00:00.000Z',
    price_regular: 95,
    price_vip: 150,
    price_backstage: 260,
    tickets_sold: 3100,
    capacity: 6000,
    is_trending: false,
    image_url: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80',
    description: 'An elegant evening of classical music under the stars, featuring world-class soloists and orchestral arrangements.',
  },
  {
    id: 'event-6',
    title: 'Island Beats Festival',
    artist: 'Tropic Vibe',
    category: 'festivals',
    location: 'Coral Bay',
    city: 'Barcelona',
    country: 'Spain',
    date: '2026-10-22T18:00:00.000Z',
    created_date: '2026-06-20T12:00:00.000Z',
    price_regular: 90,
    price_vip: 145,
    price_backstage: 240,
    tickets_sold: 9600,
    capacity: 14000,
    is_trending: true,
    discount_percent: 20,
    discount_label: '20% Off',
    image_url: 'https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1200&q=80',
    description: 'A sunny festival celebration with live bands, beach lounges, and exotic cocktails.',
  },
  {
    id: 'event-7',
    title: 'Midnight Jazz Lounge',
    artist: 'The Velvet Trio',
    category: 'shows',
    location: 'Moonlight Hall',
    city: 'New York',
    country: 'USA',
    date: '2026-09-06T20:30:00.000Z',
    created_date: '2026-06-25T14:00:00.000Z',
    price_regular: 75,
    price_vip: 115,
    price_backstage: 175,
    tickets_sold: 4300,
    capacity: 7000,
    is_trending: false,
    image_url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    description: 'Enjoy smooth jazz, craft cocktails, and intimate performances in a luxurious lounge atmosphere.',
  },
  {
    id: 'event-8',
    title: 'Arena Rock Retrospekt',
    artist: 'The Voltage Kings',
    category: 'concerts',
    location: 'Thunder Dome',
    city: 'Toronto',
    country: 'Canada',
    date: '2026-10-15T19:00:00.000Z',
    created_date: '2026-07-01T15:00:00.000Z',
    price_regular: 88,
    price_vip: 145,
    price_backstage: 230,
    tickets_sold: 8900,
    capacity: 12000,
    is_trending: false,
    image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'A stadium rock experience with vintage riffs, pyrotechnics, and unforgettable anthems.',
  },
];

/** @param {string} key */
const getStorageValue = (key) => {
  if (!storage) return null;
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

/** @param {string} key @param {*} value */
const setStorageValue = (key, value) => {
  if (!storage) return;
  storage.setItem(key, JSON.stringify(value));
};

const initEvents = () => {
  const savedEvents = getStorageValue(STORAGE_KEYS.events);
  const seededEvents = normalizeEvents(defaultEvents);

  if (!savedEvents || !Array.isArray(savedEvents) || savedEvents.length === 0) {
    setStorageValue(STORAGE_KEYS.events, seededEvents);
    return seededEvents;
  }

  const usingSeedData = savedEvents.every((event) =>
    seededEvents.some((seedEvent) => seedEvent.id === event.id)
  );
  const allSavedEventsAreInPast = savedEvents.length > 0
    && savedEvents.every((event) => new Date(event.date).getTime() < Date.now());

  if (usingSeedData && allSavedEventsAreInPast) {
    setStorageValue(STORAGE_KEYS.events, seededEvents);
    return seededEvents;
  }

  const normalizedEvents = normalizeEvents(savedEvents);
  const shouldSync = savedEvents.some((event) => !event?.continent);

  if (shouldSync) {
    setStorageValue(STORAGE_KEYS.events, normalizedEvents);
  }

  return normalizedEvents;
};

const getEvents = () => {
  const events = initEvents();
  return Array.isArray(events) ? normalizeEvents(events) : normalizeEvents(defaultEvents);
};

/** @param {string} id */
const findEventById = (id) => getEvents().find((event) => event.id === id);

/** @param {Event[]} events @param {string} sortBy */
const sortEvents = (events, sortBy) => {
  if (!sortBy) return events;

  const direction = sortBy.startsWith('-') ? -1 : 1;
  const field = sortBy.replace(/^-/, '');

  return [...events].sort((a, b) => {
    // @ts-ignore
    const aValue = a[field] ?? '';
    // @ts-ignore
    const bValue = b[field] ?? '';
    if (aValue < bValue) return -1 * direction;
    if (aValue > bValue) return 1 * direction;
    return 0;
  });
};

const listEvents = async (sortBy = '-created_date', limit = 50) => {
  const events = sortEvents(getEvents(), sortBy);
  return events.slice(0, limit);
};

/** @param {string} id */
const getEventById = async (id) => {
  return findEventById(id);
};

const getWishlist = () => {
  const wishlist = getStorageValue(STORAGE_KEYS.wishlist);
  return Array.isArray(wishlist) ? wishlist : [];
};

const listWishlist = async () => {
  return getWishlist();
};

/** @param {{event_id: string, event_title: string}} param0 */
const createWishlistItem = async ({ event_id, event_title }) => {
  const wishlist = getWishlist();
  const exists = wishlist.some((item) => item.event_id === event_id);
  if (exists) {
    return wishlist.find((item) => item.event_id === event_id);
  }
  const item = {
    id: `wishlist-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    event_id,
    event_title,
  };
  const next = [...wishlist, item];
  setStorageValue(STORAGE_KEYS.wishlist, next);
  return item;
};

/** @param {string} id */
const deleteWishlistItem = async (id) => {
  const wishlist = getWishlist();
  const next = wishlist.filter((item) => item.id !== id);
  setStorageValue(STORAGE_KEYS.wishlist, next);
  return {
    id,
    success: true,
  };
};

const getTickets = () => {
  const tickets = getStorageValue(STORAGE_KEYS.tickets);
  return Array.isArray(tickets) ? tickets : [];
};

const listTickets = async () => {
  return getTickets().sort((a, b) => (a.created_date < b.created_date ? 1 : -1));
};

/** @param {Event[]} events */
const saveEvents = (events) => {
  setStorageValue(STORAGE_KEYS.events, normalizeEvents(events));
};

/** @param {TicketData} ticketData */
const createTicket = async (ticketData) => {
  const tickets = getTickets();
  const ticket = {
    id: `ticket-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    created_date: new Date().toISOString(),
    ...ticketData,
    status: ticketData.status || 'confirmed',
  };
  setStorageValue(STORAGE_KEYS.tickets, [...tickets, ticket]);

  const events = getEvents();
  const eventIndex = events.findIndex((event) => event.id === ticketData.event_id);
  if (eventIndex >= 0) {
    events[eventIndex] = {
      ...events[eventIndex],
      tickets_sold: (events[eventIndex].tickets_sold || 0) + (ticketData.quantity || 1),
    };
    saveEvents(events);
  }

  return ticket;
};

/** @param {string} email */
const createNewsletter = async (email) => {
  const newsletters = getStorageValue(STORAGE_KEYS.newsletter) || [];
  const normalized = (email || '').trim().toLowerCase();
  if (!normalized) return null;
  if (!newsletters.includes(normalized)) {
    setStorageValue(STORAGE_KEYS.newsletter, [...newsletters, normalized]);
  }
  return { email: normalized, subscribed: true };
};

export const localData = {
  listEvents,
  getEventById,
  listWishlist,
  createWishlistItem,
  deleteWishlistItem,
  listTickets,
  createTicket,
  createNewsletter,
};
