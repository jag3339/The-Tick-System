import React from 'react';
import type { Tier, TierLevel } from '../../types/database';
import { tierColors } from '../../utils/crown-eclipse';

interface TierSelectorProps {
  tiers: Tier[];
  selectedTier: TierLevel;
  onTierChange: (tierName: TierLevel) => void;
}

const TierSelector: React.FC<TierSelectorProps> = ({
  tiers,
  selectedTier,
  onTierChange
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onTierChange(e.target.value as TierLevel);
  };

  const selectedTierData = tiers.find(t => t.name === selectedTier);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">
          Select Tier
        </label>
        <select
          value={selectedTier}
          onChange={handleChange}
          className="w-full px-3 py-2 bg-eclipse-700 border border-eclipse-600 rounded-md focus:outline-none focus:ring-2 focus:ring-tier-ember"
        >
          {tiers.map((tier) => (
            <option key={tier.name} value={tier.name}>
              {tier.display_name}
            </option>
          ))}
        </select>
      </div>

      {selectedTierData && (
        <div className={`p-4 rounded-lg border-2 border-${tierColors[selectedTier]}`}>
          <div className="flex items-center gap-2 mb-2">
            <div className={`w-3 h-3 rounded-full bg-${tierColors[selectedTier]}`}></div>
            <h3 className="font-semibold text-lg">{selectedTierData.display_name}</h3>
          </div>
          
          {selectedTierData.description && (
            <p className="text-eclipse-300 mb-3">{selectedTierData.description}</p>
          )}

          <div className="text-sm text-eclipse-400 space-y-1">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <span>SPD: {selectedTierData.min_spd_mph}-{selectedTierData.max_spd_mph} mph</span>
              <span>STR: {selectedTierData.min_str_lbf.toLocaleString()}-{selectedTierData.max_str_lbf.toLocaleString()} lbf</span>
              <span>DEF: {selectedTierData.min_def_lbf.toLocaleString()}-{selectedTierData.max_def_lbf.toLocaleString()} lbf</span>
              <span>CUT: {selectedTierData.min_cut_res_psi.toLocaleString()}-{selectedTierData.max_cut_res_psi.toLocaleString()} PSI</span>
              <span>REA: {selectedTierData.min_rea_ms}-{selectedTierData.max_rea_ms}ms</span>
              <span>DUR: {selectedTierData.min_dur_kj}-{selectedTierData.max_dur_kj} kJ</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TierSelector;