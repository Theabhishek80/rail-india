export type Place = {
  id: string;
  name: string;
  city: string;
  state: string;
  category: string;
  description: string;
  lat: number;
  lng: number;
  image: string;
  videoId?: string;
  videoTitle?: string;
  videoSearch: string;
  tag: string;
};

export const places: Place[] = [
  {
    id: 'taj', name: 'Taj Mahal', city: 'Agra', state: 'Uttar Pradesh', category: 'UNESCO World Heritage',
    description: 'A marble monument celebrated for its symmetry, gardens and story of love.', lat: 27.1751, lng: 78.0421,
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1200&q=85',
    videoId: 'GwqbLvPiC9I', videoTitle: 'Taj Mahal · Incredible India', videoSearch: 'Taj Mahal Incredible India travel film', tag: 'Wonder of India'
  },
  {
    id: 'qutub', name: 'Qutub Minar', city: 'Delhi', state: 'Delhi', category: 'Historic monument',
    description: 'An extraordinary tower of victory surrounded by the Qutub archaeological complex.', lat: 28.5245, lng: 77.1855,
    image: 'https://images.unsplash.com/photo-1597040663342-45b6af3d91a3?auto=format&fit=crop&w=1200&q=85',
    videoId: '5gbLSceucs4', videoTitle: 'Qutub Minar · Incredible India', videoSearch: 'Qutub Minar Incredible India travel film', tag: 'Delhi heritage'
  },
  {
    id: 'hawa', name: 'Hawa Mahal', city: 'Jaipur', state: 'Rajasthan', category: 'Royal architecture',
    description: 'The Palace of Winds, famous for its pink façade and intricate jharokha windows.', lat: 26.9239, lng: 75.8267,
    image: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Hawa Mahal Jaipur Rajasthan tourism video', tag: 'Pink City'
  },
  {
    id: 'gateway', name: 'Gateway of India', city: 'Mumbai', state: 'Maharashtra', category: 'Waterfront landmark',
    description: 'Mumbai’s iconic basalt arch overlooking the Arabian Sea and the harbour.', lat: 18.9220, lng: 72.8347,
    image: 'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Gateway of India Mumbai travel film', tag: 'City icon'
  },
  {
    id: 'varanasi', name: 'Dashashwamedh Ghat', city: 'Varanasi', state: 'Uttar Pradesh', category: 'Riverfront & culture',
    description: 'A lively Ganga riverfront known for its evening aarti and boat-lined ghats.', lat: 25.3060, lng: 83.0107,
    image: 'https://images.unsplash.com/photo-1561361513-2d000a50f0dc?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Varanasi ghats Ganga aarti travel video', tag: 'Sacred riverfront'
  },
  {
    id: 'golden', name: 'Golden Temple', city: 'Amritsar', state: 'Punjab', category: 'Spiritual landmark',
    description: 'The Harmandir Sahib, surrounded by the sacred pool known as the Amrit Sarovar.', lat: 31.6200, lng: 74.8765,
    image: 'https://images.unsplash.com/photo-1609948543911-6f3e3b8a2c7b?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Golden Temple Amritsar tourism video', tag: 'Punjab'
  },
  {
    id: 'mysore', name: 'Mysore Palace', city: 'Mysuru', state: 'Karnataka', category: 'Royal palace',
    description: 'A richly decorated palace and one of the best-known landmarks of southern India.', lat: 12.3052, lng: 76.6552,
    image: 'https://images.unsplash.com/photo-1600100397608-f010a7f4f8f5?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Mysore Palace Karnataka tourism video', tag: 'Royal Karnataka'
  },
  {
    id: 'charminar', name: 'Charminar', city: 'Hyderabad', state: 'Telangana', category: 'Historic landmark',
    description: 'The four-minaret monument at the heart of Hyderabad’s old city and bazaar district.', lat: 17.3616, lng: 78.4747,
    image: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1200&q=85',
    videoSearch: 'Charminar Hyderabad tourism video', tag: 'Old Hyderabad'
  }
];
