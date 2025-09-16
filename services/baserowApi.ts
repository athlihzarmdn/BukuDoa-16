const BASEROW_TOKEN = 'nhg3j7C6oD37cs9NObD3PI4fQd5HNf3L';
const TABLE_ID = '550282';
const BASE_URL = 'https://api.baserow.io/api/database';

export interface BaserowPrayer {
  id: number;
  "Nama Do'a": string;
  "Kalimat Do'a": string;
  "Arti Do'a": string;
}

export interface Prayer {
  id: number;
  name: string;
  arabic: string;
  translation: string;
}

export interface PrayerListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: BaserowPrayer[];
}

class BaserowApiService {
  private headers = {
    'Authorization': `Token ${BASEROW_TOKEN}`,
    'Content-Type': 'application/json',
  };

  async getFields() {
    try {
      const response = await fetch(`${BASE_URL}/fields/table/${TABLE_ID}/`, {
        method: 'GET',
        headers: this.headers,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching fields:', error);
      throw error;
    }
  }

  async getPrayers(page: number = 1, size: number = 6): Promise<PrayerListResponse> {
    try {
      const response = await fetch(
        `${BASE_URL}/rows/table/${TABLE_ID}/?page=${page}&size=${size}&user_field_names=true`,
        {
          method: 'GET',
          headers: this.headers,
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching prayers:', error);
      throw error;
    }
  }

  async getPrayerById(id: number): Promise<BaserowPrayer> {
    try {
      const response = await fetch(
        `${BASE_URL}/rows/table/${TABLE_ID}/${id}/?user_field_names=true`,
        {
          method: 'GET',
          headers: this.headers,
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching prayer by ID:', error);
      throw error;
    }
  }

  // Transform Baserow data to app format
  transformPrayer(baserowPrayer: BaserowPrayer): Prayer {
    return {
      id: baserowPrayer.id,
      name: baserowPrayer["Nama Do'a"] || '',
      arabic: baserowPrayer["Kalimat Do'a"] || '',
      translation: baserowPrayer["Arti Do'a"] || '',
    };
  }

  transformPrayers(baserowPrayers: BaserowPrayer[]): Prayer[] {
    return baserowPrayers.map(prayer => this.transformPrayer(prayer));
  }
}

export const baserowApi = new BaserowApiService();