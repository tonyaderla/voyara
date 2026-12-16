// 💡 CONCEPT: Initial mock trips data representing our future MySQL Database records
export const INITIAL_TRIPS = [
  {
    id: 'trip-1',
    title: 'Amalfi Coast Sovereign Expedition',
    destination: 'Positano, Italy',
    dates: 'Oct 24 – Oct 27, 2026',
    status: 'Upcoming',
    coverImage: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1200&q=80',
    days: [
      {
        dayNumber: 1,
        title: 'Arrival & Cliffside Check-in',
        activities: [
          { id: 'act-1', time: '09:00 AM', title: 'Helicopter transfer from Naples', tag: 'Logistics', done: true },
          { id: 'act-2', time: '01:00 PM', title: 'Villa San Giacomo Check-in', tag: 'Stay', done: true },
          { id: 'act-3', time: '07:30 PM', title: 'Estate Wine Cellar Tasting', tag: 'Culinary', done: false },
        ],
      },
      {
        dayNumber: 2,
        title: 'Capri Maritime Cruise',
        activities: [
          { id: 'act-4', time: '10:00 AM', title: 'Private yacht charter to Capri', tag: 'Expedition', done: false },
          { id: 'act-5', time: '02:30 PM', title: 'Blue Grotto private access', tag: 'Adventure', done: false },
          { id: 'act-6', time: '07:00 PM', title: 'Cliffside dinner at La Sponda', tag: 'Culinary', done: false },
        ],
      },
      {
        dayNumber: 3,
        title: 'Historic Ravello & Departure',
        activities: [
          { id: 'act-7', time: '11:00 AM', title: 'Villa Cimbrone Infinity Terrace tour', tag: 'Culture', done: false },
          { id: 'act-8', time: '04:00 PM', title: 'Executive departure to Rome', tag: 'Logistics', done: false },
        ],
      },
    ],
  },
  {
    id: 'trip-2',
    title: 'Kyoto Ancient Sanctuary Retreat',
    destination: 'Kyoto, Japan',
    dates: 'Nov 12 – Nov 15, 2026',
    status: 'Planning',
    coverImage: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80',
    days: [
      {
        dayNumber: 1,
        title: 'Zen Arrival & Tea Ceremony',
        activities: [
          { id: 'act-9', time: '10:00 AM', title: 'Bullet train arrival at Kyoto Station', tag: 'Logistics', done: true },
          { id: 'act-10', time: '02:00 PM', title: 'Private Tea Ceremony with Zen Master', tag: 'Culture', done: false },
        ],
      },
      {
        dayNumber: 2,
        title: 'Arashiyama Bamboo Exploration',
        activities: [
          { id: 'act-11', time: '06:30 AM', title: 'Sunrise photography in Bamboo Grove', tag: 'Leisure', done: false },
          { id: 'act-12', time: '01:00 PM', title: 'Tenryu-ji Temple garden meditation', tag: 'Culture', done: false },
        ],
      },
    ],
  },
];
