import { apiClient } from './client';
import type {
  Character,
  CreateCharacterRequest,
  ApiResponse,
  PaginatedResponse,
  Tier,
  Weapon,
  Armor
} from '../types/database';

// Character API endpoints
export const charactersApi = {
  // Get all characters with pagination
  getAll: async (page = 1, limit = 10): Promise<PaginatedResponse<Character>> => {
    return apiClient.get<PaginatedResponse<Character>>(
      `/api/characters?page=${page}&limit=${limit}`
    );
  },

  // Get character by ID
  getById: async (id: string): Promise<ApiResponse<Character>> => {
    return apiClient.get<ApiResponse<Character>>(`/api/characters/${id}`);
  },

  // Create new character
  create: async (character: CreateCharacterRequest): Promise<ApiResponse<Character>> => {
    return apiClient.post<ApiResponse<Character>>('/api/characters', character);
  },

  // Update existing character
  update: async (id: string, character: Partial<CreateCharacterRequest>): Promise<ApiResponse<Character>> => {
    return apiClient.put<ApiResponse<Character>>(`/api/characters/${id}`, character);
  },

  // Delete character
  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<ApiResponse<void>>(`/api/characters/${id}`);
  },

  // Get characters by tier
  getByTier: async (tier: string): Promise<ApiResponse<Character[]>> => {
    return apiClient.get<ApiResponse<Character[]>>(`/api/characters/tier/${tier}`);
  },

  // Validate character stats against tier constraints
  validateStats: async (character: CreateCharacterRequest): Promise<ApiResponse<{ valid: boolean; errors: string[] }>> => {
    return apiClient.post<ApiResponse<{ valid: boolean; errors: string[] }>>(
      '/api/characters/validate', 
      character
    );
  }
};

// Tiers API endpoints
export const tiersApi = {
  getAll: async (): Promise<ApiResponse<Tier[]>> => {
    return apiClient.get<ApiResponse<Tier[]>>('/api/tiers');
  },

  getByName: async (name: string): Promise<ApiResponse<Tier>> => {
    return apiClient.get<ApiResponse<Tier>>(`/api/tiers/${name}`);
  }
};

// Weapons API endpoints
export const weaponsApi = {
  getAll: async (): Promise<ApiResponse<Weapon[]>> => {
    return apiClient.get<ApiResponse<Weapon[]>>('/api/weapons');
  },

  getById: async (id: string): Promise<ApiResponse<Weapon>> => {
    return apiClient.get<ApiResponse<Weapon>>(`/api/weapons/${id}`);
  },

  getByClass: async (weaponClass: string): Promise<ApiResponse<Weapon[]>> => {
    return apiClient.get<ApiResponse<Weapon[]>>(`/api/weapons/class/${weaponClass}`);
  },

  // Check if character can wield weapon
  canWield: async (characterId: string, weaponId: string): Promise<ApiResponse<{ canWield: boolean; reason?: string }>> => {
    return apiClient.post<ApiResponse<{ canWield: boolean; reason?: string }>>(
      '/api/weapons/can-wield',
      { characterId, weaponId }
    );
  }
};

// Armor API endpoints
export const armorApi = {
  getAll: async (): Promise<ApiResponse<Armor[]>> => {
    return apiClient.get<ApiResponse<Armor[]>>('/api/armor');
  },

  getById: async (id: string): Promise<ApiResponse<Armor>> => {
    return apiClient.get<ApiResponse<Armor>>(`/api/armor/${id}`);
  },

  getByTier: async (tier: string): Promise<ApiResponse<Armor[]>> => {
    return apiClient.get<ApiResponse<Armor[]>>(`/api/armor/tier/${tier}`);
  }
};