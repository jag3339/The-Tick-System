import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { characterFormSchema, createTierConstrainedSchema, type CharacterFormData } from '../../utils/validation';
import { tiersApi, charactersApi } from '../../api/characters';
import { generateCharacterTemplate, calculateMentalMultiplier } from '../../utils/crown-eclipse';
import { DEFAULT_CHARACTER_VALUES } from '../../utils/constants';
import type { Tier } from '../../types/database';

import TierSelector from './TierSelector';
import StatEditor from './StatEditor';
import VerityEditor from './VerityEditor';
import CharacterPreview from './CharacterPreview';

const CharacterBuilder: React.FC = () => {
  const [selectedTier, setSelectedTier] = useState<Tier | null>(null);
  const [tiers, setTiers] = useState<Tier[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form setup with dynamic schema based on selected tier
  const form = useForm<CharacterFormData>({
    resolver: zodResolver(
      selectedTier 
        ? createTierConstrainedSchema(selectedTier)
        : characterFormSchema
    ),
    defaultValues: {
      ...DEFAULT_CHARACTER_VALUES,
      name: '',
      tier: 'ember',
    },
    mode: 'onChange'
  });

  const { watch, setValue, reset } = form;
  const watchedValues = watch();

  // Load tiers data on component mount
  useEffect(() => {
    const loadTiers = async () => {
      try {
        setIsLoading(true);
        const response = await tiersApi.getAll();
        
        if (response.success && response.data) {
          setTiers(response.data);
          // Set default tier (ember)
          const emberTier = response.data.find(t => t.name === 'ember');
          if (emberTier) {
            setSelectedTier(emberTier);
            applyTierTemplate(emberTier);
          }
        } else {
          throw new Error(response.error || 'Failed to load tiers');
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load tier data');
        console.error('Error loading tiers:', err);
      } finally {
        setIsLoading(false);
      }
    };

    loadTiers();
  }, []);

  // Apply tier template when tier changes
  const applyTierTemplate = (tier: Tier) => {
    const template = generateCharacterTemplate(tier);
    
    // Reset form with new tier constraints
    reset({
      ...DEFAULT_CHARACTER_VALUES,
      name: watchedValues.name || '', // Keep the name
      tier: tier.name,
      ...template
    });
  };

  // Handle tier selection
  const handleTierChange = (tierName: string) => {
    const tier = tiers.find(t => t.name === tierName);
    if (tier) {
      setSelectedTier(tier);
      setValue('tier', tier.name as any);
      applyTierTemplate(tier);
    }
  };

  // Calculate mental multiplier in real-time
  const mentalMultiplier = calculateMentalMultiplier(
    watchedValues.int_ops || 0,
    watchedValues.wis_cjp || 0
  );

  // Handle form submission
  const onSubmit = async (data: CharacterFormData) => {
    try {
      console.log('Creating character:', data);
      const response = await charactersApi.create(data);
      
      if (response.success) {
        alert(`Character "${data.name}" created successfully! ID: ${response.data?.id}`);
        // Optionally reset form or redirect
      } else {
        throw new Error(response.error || 'Failed to create character');
      }
    } catch (err) {
      console.error('Error creating character:', err);
      alert(`Failed to create character: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-tier-ember"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-900/20 border border-red-500 rounded-lg p-4 text-center">
        <h3 className="text-lg font-semibold text-red-400 mb-2">Error Loading Character Creator</h3>
        <p className="text-red-300">{error}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 rounded transition-colors"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left column - Character Builder */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Tier Selection */}
            <div className="bg-eclipse-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Tier Selection</h2>
              <TierSelector
                tiers={tiers}
                selectedTier={selectedTier?.name || 'ember'}
                onTierChange={handleTierChange}
              />
            </div>

            {/* Basic Information */}
            <div className="bg-eclipse-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">Character Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Character Name
                  </label>
                  <input
                    {...form.register('name')}
                    type="text"
                    className="w-full px-3 py-2 bg-eclipse-700 border border-eclipse-600 rounded-md focus:outline-none focus:ring-2 focus:ring-tier-ember"
                    placeholder="Enter character name..."
                  />
                  {form.formState.errors.name && (
                    <p className="text-red-400 text-sm mt-1">
                      {form.formState.errors.name.message}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Combat Role
                  </label>
                  <select
                    {...form.register('role')}
                    className="w-full px-3 py-2 bg-eclipse-700 border border-eclipse-600 rounded-md focus:outline-none focus:ring-2 focus:ring-tier-ember"
                  >
                    <option value="all_rounder">All-Rounder</option>
                    <option value="tank">Tank</option>
                    <option value="speedster">Speedster</option>
                    <option value="precision">Precision</option>
                    <option value="hybrid">Hybrid</option>
                    <option value="glass_cannon">Glass Cannon</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Stats Editor */}
            {selectedTier && (
              <StatEditor
                form={form}
                tier={selectedTier}
                mentalMultiplier={mentalMultiplier}
              />
            )}

            {/* Verity Editor */}
            <VerityEditor
              form={form}
              tier={selectedTier?.name || 'ember'}
            />

          </div>

          {/* Right column - Character Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <CharacterPreview
                character={watchedValues}
                tier={selectedTier}
                mentalMultiplier={mentalMultiplier}
              />
              
              {/* Submit Button */}
              <div className="mt-6">
                <button
                  type="submit"
                  disabled={!form.formState.isValid}
                  className="w-full px-6 py-3 bg-tier-ember hover:bg-red-600 disabled:bg-eclipse-600 disabled:cursor-not-allowed rounded-lg font-semibold transition-colors"
                >
                  Create Character
                </button>
              </div>
            </div>
          </div>

        </div>
      </form>
    </div>
  );
};

export default CharacterBuilder;