import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import type { CharacterFormData } from '../../utils/validation';
import type { TierLevel } from '../../types/database';
import { VERITY_SUGGESTIONS, SPECIAL_TRAITS_OPTIONS } from '../../utils/constants';

interface VerityEditorProps {
  form: UseFormReturn<CharacterFormData>;
  tier: TierLevel;
}

const VerityEditor: React.FC<VerityEditorProps> = ({ form, tier }) => {
  const { register, formState: { errors }, watch, setValue } = form;
  const veritySuggestions = VERITY_SUGGESTIONS[tier];
  const hasVerity = tier !== 'ember' && tier !== 'oathbound';
  const currentVerityName = watch('verity_name');
  const currentTraits = watch('special_traits') || [];

  const handleVeritySuggestion = (suggestion: string) => {
    setValue('verity_name', suggestion);
  };

  const handleTraitToggle = (trait: string) => {
    const newTraits = currentTraits.includes(trait)
      ? currentTraits.filter(t => t !== trait)
      : [...currentTraits, trait];
    setValue('special_traits', newTraits);
  };

  if (!hasVerity) {
    return (
      <div className="bg-eclipse-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Abilities & Traits</h2>
        <div className="text-eclipse-400 p-4 bg-eclipse-700 rounded-lg mb-4">
          <p>Characters at {tier === 'ember' ? 'Ember' : 'Oathbound'} tier do not possess Verity powers.</p>
        </div>
        
        {/* Special Traits - available for all tiers */}
        <div>
          <h3 className="text-lg font-medium mb-3">Special Traits</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {SPECIAL_TRAITS_OPTIONS.slice(0, 12).map((trait) => (
              <button
                key={trait}
                type="button"
                onClick={() => handleTraitToggle(trait)}
                className={`px-3 py-2 rounded-md text-sm transition-colors ${
                  currentTraits.includes(trait)
                    ? 'bg-tier-ember text-white'
                    : 'bg-eclipse-700 hover:bg-eclipse-600 text-eclipse-300'
                }`}
              >
                {trait}
              </button>
            ))}
          </div>
          {currentTraits.length > 0 && (
            <div className="mt-3 text-sm text-eclipse-300">
              Selected: {currentTraits.join(', ')}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="bg-eclipse-800 rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Verity Powers & Traits</h2>
      
      {/* Verity Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium mb-2">
          Verity Power Name
        </label>
        <input
          {...register('verity_name')}
          type="text"
          className={`w-full px-3 py-2 bg-eclipse-700 border rounded-md focus:outline-none focus:ring-2 ${
            errors.verity_name 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-eclipse-600 focus:ring-tier-ember'
          }`}
          placeholder="Enter your Verity power name..."
        />
        {errors.verity_name && (
          <p className="text-red-400 text-xs mt-1">{errors.verity_name.message}</p>
        )}
        
        {/* Verity Suggestions */}
        {veritySuggestions.length > 0 && (
          <div className="mt-2">
            <p className="text-sm text-eclipse-400 mb-2">Tier-appropriate suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {veritySuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  onClick={() => handleVeritySuggestion(suggestion)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    currentVerityName === suggestion
                      ? 'bg-tier-vowguard text-white'
                      : 'bg-eclipse-700 hover:bg-eclipse-600 text-eclipse-300'
                  }`}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Verity Description */}
      <div className="mb-6">
        <label className="block text-sm font-medium mb-2">
          Verity Description
        </label>
        <textarea
          {...register('verity_description')}
          rows={3}
          className={`w-full px-3 py-2 bg-eclipse-700 border rounded-md focus:outline-none focus:ring-2 resize-none ${
            errors.verity_description 
              ? 'border-red-500 focus:ring-red-500' 
              : 'border-eclipse-600 focus:ring-tier-ember'
          }`}
          placeholder="Describe your Verity power's effects and abilities..."
        />
        {errors.verity_description && (
          <p className="text-red-400 text-xs mt-1">{errors.verity_description.message}</p>
        )}
      </div>

      {/* Special Traits */}
      <div>
        <h3 className="text-lg font-medium mb-3">Special Traits</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {SPECIAL_TRAITS_OPTIONS.map((trait) => (
            <button
              key={trait}
              type="button"
              onClick={() => handleTraitToggle(trait)}
              className={`px-3 py-2 rounded-md text-sm transition-colors ${
                currentTraits.includes(trait)
                  ? 'bg-tier-ascendant text-white'
                  : 'bg-eclipse-700 hover:bg-eclipse-600 text-eclipse-300'
              }`}
            >
              {trait}
            </button>
          ))}
        </div>
        {currentTraits.length > 0 && (
          <div className="mt-3 text-sm text-eclipse-300">
            Selected: {currentTraits.join(', ')}
          </div>
        )}
      </div>
    </div>
  );
};

export default VerityEditor;