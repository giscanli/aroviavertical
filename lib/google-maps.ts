import axios from 'axios';

export interface GooglePlace {
  place_id?: string;
  name: string;
  formatted_phone_number?: string;
  website?: string;
  formatted_address?: string;
  rating?: number;
  geometry?: {
    location: {
      lat: number;
      lng: number;
    };
  };
  types?: string[];
  opening_hours?: {
    weekday_text?: string[];
  };
}

export interface SearchPlacesParams {
  query: string;
  location?: string;
  radius?: number;
}

export async function searchPlaces({ query, location, radius }: SearchPlacesParams): Promise<GooglePlace[]> {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      throw new Error('GOOGLE_MAPS_API_KEY tanımlı değil');
    }

    const baseUrl = 'https://maps.googleapis.com/maps/api/place/textsearch/json';
    let searchQuery = query;
    if (location) {
      searchQuery = `${query} ${location}`;
    }
    const searchUrl = `${baseUrl}?query=${encodeURIComponent(searchQuery)}&key=${apiKey}&language=tr`;

    const response = await axios.get(searchUrl);

    if (response.data.status !== 'OK' && response.data.status !== 'ZERO_RESULTS') {
      console.error('Google Places API hatası:', response.data.status);
      return [];
    }

    return response.data.results || [];
  } catch (error) {
    console.error('Google Places arama hatası:', error);
    return [];
  }
}

export function extractCityFromAddress(address: string): string {
  if (!address) return 'Bilinmiyor';
  
  // Türkiye şehir isimlerini çıkarmaya çalış
  const turkishCities = [
    'İstanbul', 'Ankara', 'İzmir', 'Bursa', 'Antalya', 'Adana', 'Konya', 'Gaziantep',
    'Kayseri', 'Eskişehir', 'Diyarbakır', 'Mersin', 'Şanlıurfa', 'Malatya', 'Erzurum',
    'Van', 'Batman', 'Elazığ', 'Denizli', 'Samsun', 'Kahramanmaraş', 'Mardin', 'Muğla',
    'Trabzon', 'Balıkesir', 'Sakarya', 'Afyonkarahisar', 'Aydın', 'Tekirdağ', 'Manisa',
    'Sivas', 'Kocaeli', 'Hatay', 'Ağrı', 'Isparta', 'Osmaniye', 'Çorum', 'Kütahya',
    'Tokat', 'Uşak', 'Çanakkale', 'Rize', 'Giresun', 'Amasya', 'Yozgat', 'Kastamonu',
    'Nevşehir', 'Bolu', 'Kırşehir', 'Artvin', 'Sinop', 'Kırklareli', 'Edirne', 'Kars',
    'Ardahan', 'Iğdır', 'Hakkari', 'Şırnak', 'Siirt', 'Bitlis', 'Muş', 'Bingöl',
    'Tunceli', 'Erzincan', 'Bayburt', 'Gümüşhane', 'Ordu', 'Düzce', 'Karabük', 'Bartın',
    'Zonguldak', 'Kırıkkale', 'Aksaray', 'Niğde', 'Adıyaman', 'Bilecik', 'Yalova', 'Kilis'
  ];

  const addressLower = address.toLowerCase();
  for (const city of turkishCities) {
    if (addressLower.includes(city.toLowerCase())) {
      return city;
    }
  }

  // Adres virgülle ayrılmışsa son kısmı şehir olabilir
  const parts = address.split(',').map(p => p.trim());
  if (parts.length > 1) {
    return parts[parts.length - 1];
  }

  return 'Bilinmiyor';
}

export async function getPlaceDetails(placeId: string): Promise<GooglePlace | null> {
  try {
    const apiKey = process.env.GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      throw new Error('GOOGLE_MAPS_API_KEY tanımlı değil');
    }

    const baseUrl = 'https://maps.googleapis.com/maps/api/place/details/json';
    const detailsUrl = `${baseUrl}?place_id=${placeId}&fields=name,formatted_phone_number,website,formatted_address,rating,geometry,types,opening_hours&key=${apiKey}`;

    const response = await axios.get(detailsUrl);

    if (response.data.status !== 'OK') {
      console.error('Google Place Details API hatası:', response.data.status);
      return null;
    }

    return response.data.result || null;
  } catch (error) {
    console.error('Google Place Details hatası:', error);
    return null;
  }
}

export function extractSectorFromTypes(types: string[]): string {
  const sectorMapping: Record<string, string> = {
    restaurant: 'Restoran',
    cafe: 'Kafe',
    lodging: 'Otel',
    hair_care: 'Kuaför',
    beauty_salon: 'Güzellik Merkezi',
    spa: 'Spa',
  };

  for (const type of types) {
    if (sectorMapping[type]) {
      return sectorMapping[type];
    }
  }

  return 'Diğer';
}

