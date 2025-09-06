import React from 'react';
import type { CharacterFormData } from '../../utils/validation';
import type { Tier } from '../../types/database';
import { tierColors, tierNames } from '../../utils/crown-eclipse';
import { calculateDodgeScore } from '../../utils/crown-eclipse';
import { conversions } from '../../utils/crown-eclipse';
import { STAT_FORMATS } from '../../utils/constants';

interface CharacterPreviewProps {
  character: CharacterFormData;
  tier: Tier | null;
  mentalMultiplier: number;
}

const CharacterPreview: React.FC<CharacterPreviewProps> = ({
  character,
  tier,
  mentalMultiplier
}) => {
  // Calculate derived stats
  const dodgeScore = character.spd_mph && character.rea_ms 
    ? calculateDodgeScore(character.rea_ms, character.spd_mph)
    : 0;

  const speedFtPer6s = character.spd_mph ? conversions.mphToFtPer6s(character.spd_mph) : 0;
  const strKn = character.str_lbf ? conversions.lbfToKn(character.str_lbf) : 0;
  const defKn = character.def_lbf ? conversions.lbfToKn(character.def_lbf) : 0;

  // Mock combat effectiveness (simplified version since we don't have full Character object)
  const combatEffectiveness = character.str_lbf && character.spd_mph && character.dur_kj
    ? Math.round(
        ((character.str_lbf / 1000) + (character.spd_mph / 10) + (character.def_lbf || 0) / 1000) +
        (mentalMultiplier * 10) +
        (character.dur_kj / 10)
      ) * (character.intent_bonus || 1.0)
    : 0;

  const tierColor = tier ? tierColors[tier.name] : 'eclipse-500';

  return (
    <div className="bg-eclipse-800 rounded-lg p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Character Preview</h2>
        {character.name && (
          <h3 className="text-xl text-eclipse-300">{character.name}</h3>
        )}
      </div>

      {/* Tier Badge */}
      {tier && (
        <div className={`text-center p-3 rounded-lg border-2 border-${tierColor}`}>
          <div className="flex items-center justify-center gap-2 mb-1">
            <div className={`w-3 h-3 rounded-full bg-${tierColor}`}></div>
            <span className="font-semibold">{tierNames[tier.name]}</span>
          </div>
          <span className="text-sm text-eclipse-400 capitalize">{character.role?.replace('_', ' ')}</span>
        </div>
      )}

      {/* Core Stats */}
      <div className="space-y-4">
        <h4 className="font-semibold text-tier-ember">Physical Stats</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-eclipse-400">Speed:</span>
            <span className="font-mono">
              {character.spd_mph ? STAT_FORMATS.spd_mph(character.spd_mph) : '—'}
              {speedFtPer6s > 0 && (
                <span className="text-eclipse-500 ml-1">({Math.round(speedFtPer6s)} ft/6s)</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Strength:</span>
            <span className="font-mono">
              {character.str_lbf ? STAT_FORMATS.str_lbf(character.str_lbf) : '—'}
              {strKn > 0 && (
                <span className="text-eclipse-500 ml-1">({strKn.toFixed(2)} kN)</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Defense:</span>
            <span className="font-mono">
              {character.def_lbf ? STAT_FORMATS.def_lbf(character.def_lbf) : '—'}
              {defKn > 0 && (
                <span className="text-eclipse-500 ml-1">({defKn.toFixed(2)} kN)</span>
              )}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Cut Resistance:</span>
            <span className="font-mono">
              {character.cut_res_psi ? STAT_FORMATS.cut_res_psi(character.cut_res_psi) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Reaction:</span>
            <span className="font-mono">
              {character.rea_ms ? STAT_FORMATS.rea_ms(character.rea_ms) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Dodge Score:</span>
            <span className="font-mono text-tier-vowguard">
              {dodgeScore > 0 ? dodgeScore.toFixed(1) : '—'}
            </span>
          </div>
        </div>
      </div>

      {/* Mental Stats */}
      <div className="space-y-4">
        <h4 className="font-semibold text-tier-vowguard">Mental Stats</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-eclipse-400">Intelligence:</span>
            <span className="font-mono">
              {character.int_ops ? STAT_FORMATS.int_ops(character.int_ops) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Wisdom:</span>
            <span className="font-mono">
              {character.wis_cjp ? STAT_FORMATS.wis_cjp(character.wis_cjp) : '—'}
            </span>
          </div>
          <div className="flex justify-between col-span-2">
            <span className="text-eclipse-400">Mental Multiplier:</span>
            <span className="font-mono text-tier-vowguard font-semibold">
              {STAT_FORMATS.mental_multiplier(mentalMultiplier)}
            </span>
          </div>
        </div>
      </div>

      {/* Combat Stats */}
      <div className="space-y-4">
        <h4 className="font-semibold text-tier-ascendant">Combat Stats</h4>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="flex justify-between">
            <span className="text-eclipse-400">Verity:</span>
            <span className="font-mono">
              {character.vrt_percent !== undefined ? STAT_FORMATS.vrt_percent(character.vrt_percent) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Endurance:</span>
            <span className="font-mono">
              {character.end_percent !== undefined ? STAT_FORMATS.end_percent(character.end_percent) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Durability:</span>
            <span className="font-mono">
              {character.dur_kj ? STAT_FORMATS.dur_kj(character.dur_kj) : '—'}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-eclipse-400">Intent Bonus:</span>
            <span className="font-mono">
              {character.intent_bonus ? `×${character.intent_bonus}` : '×1.0'}
            </span>
          </div>
        </div>
      </div>

      {/* Weapon Integration */}
      {(character.weapon_psi_min || character.weapon_psi_max) && (
        <div className="space-y-4">
          <h4 className="font-semibold text-tier-disciple">Weapon Integration</h4>
          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex justify-between">
              <span className="text-eclipse-400">Weapon PSI Range:</span>
              <span className="font-mono">
                {character.weapon_psi_min?.toLocaleString() || '—'} - {character.weapon_psi_max?.toLocaleString() || '—'} PSI
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Verity Power */}
      {character.verity_name && (
        <div className="space-y-2">
          <h4 className="font-semibold text-tier-great_one">Verity Power</h4>
          <div className="bg-eclipse-700 rounded-lg p-3">
            <div className="font-medium text-tier-great_one">{character.verity_name}</div>
            {character.verity_description && (
              <p className="text-sm text-eclipse-300 mt-1">{character.verity_description}</p>
            )}
          </div>
        </div>
      )}

      {/* Special Traits */}
      {character.special_traits && character.special_traits.length > 0 && (
        <div className="space-y-2">
          <h4 className="font-semibold">Special Traits</h4>
          <div className="flex flex-wrap gap-1">
            {character.special_traits.map((trait, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-eclipse-700 text-xs rounded-full text-eclipse-300"
              >
                {trait}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Combat Effectiveness */}
      {combatEffectiveness > 0 && (
        <div className="text-center p-4 bg-eclipse-700 rounded-lg">
          <div className="text-sm text-eclipse-400 mb-1">Combat Effectiveness</div>
          <div className="text-2xl font-bold text-tier-ember">{combatEffectiveness}</div>
        </div>
      )}
    </div>
  );
};

export default CharacterPreview;