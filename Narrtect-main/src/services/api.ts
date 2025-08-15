const API_BASE_URL = 'http://localhost:5000/api';

export interface Story {
  _id: string;
  title: string;
  description: string;
  storyteller: string;
  originalLanguage: string;
  region: string;
  culturalContext: string;
  duration: number;
  audioUrl: string;
  transcription: string;
  translations: Array<{
    language: string;
    text: string;
    translatedAt: string;
  }>;
  summary?: string;
  likes: number;
  playCount: number;
  rewardPoints: number;
  availableLanguages: string[];
  culturalNote?: string;
  genre: string;
  allowTranslation: boolean;
  allowDataset: boolean;
  licenseType: string;
  uploadedAt: string;
  status: string;
}

export interface StoryUploadData {
  title: string;
  description: string;
  storyteller: string;
  originalLanguage: string;
  region: string;
  culturalContext: string;
  genre: string;
  allowTranslation: boolean;
  allowDataset: boolean;
  licenseType: string;
  audioBlob: Blob;
}

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${API_BASE_URL}${endpoint}`;
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('API request failed:', error);
      return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  // Get all stories with filters
  async getStories(params: {
    page?: number;
    limit?: number;
    language?: string;
    region?: string;
    genre?: string;
    search?: string;
  } = {}): Promise<ApiResponse<{ stories: Story[]; totalPages: number; currentPage: number; total: number }>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) queryParams.append(key, value.toString());
    });

    return this.request(`/stories?${queryParams.toString()}`);
  }

  // Get story by ID
  async getStory(id: string): Promise<ApiResponse<Story>> {
    return this.request(`/stories/${id}`);
  }

  // Upload new story
  async uploadStory(storyData: StoryUploadData): Promise<ApiResponse<{ storyId: string }>> {
    try {
      // Convert blob to base64 for transmission
      const base64Audio = await this.blobToBase64(storyData.audioBlob);
      
      const response = await fetch(`${API_BASE_URL}/stories/upload`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...storyData,
          audioBlob: base64Audio,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      console.error('Story upload failed:', error);
      return { error: error instanceof Error ? error.message : 'Unknown error' };
    }
  }

  // Translate story
  async translateStory(storyId: string, targetLanguage: string): Promise<ApiResponse<{ translation: string }>> {
    return this.request(`/stories/${storyId}/translate`, {
      method: 'POST',
      body: JSON.stringify({ targetLanguage }),
    });
  }

  // Generate summary
  async summarizeStory(storyId: string): Promise<ApiResponse<{ summary: string }>> {
    return this.request(`/stories/${storyId}/summarize`, {
      method: 'POST',
    });
  }

  // Like story
  async likeStory(storyId: string): Promise<ApiResponse<{ likes: number }>> {
    return this.request(`/stories/${storyId}/like`, {
      method: 'POST',
    });
  }

  // Search stories
  async searchStories(query: string, params: { page?: number; limit?: number } = {}): Promise<ApiResponse<{ stories: Story[]; totalPages: number; currentPage: number; total: number }>> {
    const queryParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) queryParams.append(key, value.toString());
    });

    return this.request(`/stories/search/${encodeURIComponent(query)}?${queryParams.toString()}`);
  }

  // Helper: Convert blob to base64
  private async blobToBase64(blob: Blob): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result as string;
        // Remove data:audio/webm;base64, prefix
        const base64 = result.split(',')[1];
        resolve(base64);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  // Helper: Convert base64 to blob
  async base64ToBlob(base64: string, mimeType: string): Promise<Blob> {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length);
    
    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    
    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: mimeType });
  }

  // Get audio URL for playback
  getAudioUrl(filename: string): string {
    return `${API_BASE_URL.replace('/api', '')}/uploads/${filename}`;
  }
}

export const apiService = new ApiService();
export default apiService;
