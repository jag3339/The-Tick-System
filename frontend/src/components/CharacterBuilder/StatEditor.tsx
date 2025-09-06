import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import type { CharacterFormData } from '../../utils/validation';
import type { Tier } from '../../types/database';
import { STAT_FORMATS, STAT_DESCRIPTIONS, FIELD_LABELS } from '../../utils/constants';

interface StatEditorProps {
  form: UseFormReturn<CharacterFormData>;
  tier: Tier;
  mentalMultiplier: number;
}

interface StatInputProps {
  name: keyof CharacterFormData;
  label: string;
  form: UseFormReturn<CharacterFormData>;
  type?: 'number' | 'text';
  min?: number;
  max?: number;
  step?: number;
  description?: string;
}

const StatInput: React.FC<StatInputProps> = ({
  name,
  label,
  form,
  type = 'number',
  min,
  max,
  step,
  description
}) => {
  const { register, formState: { errors } } = form;
  const error = errors[name];

  return (
    <div>
      <label className="block text-sm font-medium mb-1" title={description}>
        {label}
      </label>
      <input
        {...register(name, { valueAsNumber: type === 'number' })}
        type={type}
        min={min}
        max={max}
        step={step}
        className={`w-full px-3 py-2 bg-eclipse-700 border rounded-md focus:outline-none focus:ring-2 ${
          error 
            ? 'border-red-500 focus:ring-red-500' 
            : 'border-eclipse-600 focus:ring-tier-ember'
        }`}
      />
      {error && (
        <p className="text-red-400 text-xs mt-1">{error.message}</p>
      )}
    </div>
  );
};

const StatEditor: React.FC<StatEditorProps> = ({ form, tier, mentalMultiplier }) => {
  return (
    <div className="bg-eclipse-800 rounded-lg p-6 space-y-6">
      <h2 className="text-xl font-semibold mb-4">Character Stats</h2>
      
      {/* Physical Stats */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-tier-ember">Physical Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatInput
            name="spd_mph"
            label={FIELD_LABELS.spd_mph}
            form={form}
            min={tier.min_spd_mph}
            max={tier.max_spd_mph}
            description={STAT_DESCRIPTIONS.spd_mph}
          />
          <StatInput
            name="str_lbf"
            label={FIELD_LABELS.str_lbf}
            form={form}
            min={tier.min_str_lbf}
            max={tier.max_str_lbf}
            step={10}
            description={STAT_DESCRIPTIONS.str_lbf}
          />
          <StatInput
            name="def_lbf"
            label={FIELD_LABELS.def_lbf}
            form={form}
            min={tier.min_def_lbf}
            max={tier.max_def_lbf}
            step={10}
            description={STAT_DESCRIPTIONS.def_lbf}
          />
          <StatInput
            name="cut_res_psi"
            label={FIELD_LABELS.cut_res_psi}
            form={form}
            min={tier.min_cut_res_psi}
            max={tier.max_cut_res_psi}
            step={100}
            description={STAT_DESCRIPTIONS.cut_res_psi}
          />
          <StatInput
            name="rea_ms"
            label={FIELD_LABELS.rea_ms}
            form={form}
            min={tier.min_rea_ms}
            max={tier.max_rea_ms}
            description={STAT_DESCRIPTIONS.rea_ms}
          />
        </div>
      </div>

      {/* Mental Stats */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-tier-vowguard">Mental Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatInput
            name="int_ops"
            label={FIELD_LABELS.int_ops}
            form={form}
            min={tier.min_int_ops}
            max={tier.max_int_ops}
            description={STAT_DESCRIPTIONS.int_ops}
          />
          <StatInput
            name="wis_cjp"
            label={FIELD_LABELS.wis_cjp}
            form={form}
            min={tier.min_wis_cjp}
            max={tier.max_wis_cjp}
            description={STAT_DESCRIPTIONS.wis_cjp}
          />
          <div>
            <label className="block text-sm font-medium mb-1" title={STAT_DESCRIPTIONS.mental_multiplier}>
              Mental Multiplier
            </label>
            <div className="px-3 py-2 bg-eclipse-600 border border-eclipse-500 rounded-md text-tier-vowguard font-mono">
              {STAT_FORMATS.mental_multiplier(mentalMultiplier)}
            </div>
          </div>
        </div>
      </div>

      {/* Combat Stats */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-tier-ascendant">Combat Stats</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <StatInput
            name="vrt_percent"
            label={FIELD_LABELS.vrt_percent}
            form={form}
            min={tier.min_vrt_percent}
            max={tier.max_vrt_percent}
            description={STAT_DESCRIPTIONS.vrt_percent}
          />
          <StatInput
            name="end_percent"
            label={FIELD_LABELS.end_percent}
            form={form}
            min={tier.min_end_percent}
            max={tier.max_end_percent}
            description={STAT_DESCRIPTIONS.end_percent}
          />
          <StatInput
            name="dur_kj"
            label={FIELD_LABELS.dur_kj}
            form={form}
            min={tier.min_dur_kj}
            max={tier.max_dur_kj}
            step={0.1}
            description={STAT_DESCRIPTIONS.dur_kj}
          />
        </div>
      </div>

      {/* Weapon Integration */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-tier-disciple">Weapon Integration</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatInput
            name="weapon_psi_min"
            label={FIELD_LABELS.weapon_psi_min}
            form={form}
            min={1}
            max={50000000}
            step={100}
          />
          <StatInput
            name="weapon_psi_max"
            label={FIELD_LABELS.weapon_psi_max}
            form={form}
            min={1}
            max={50000000}
            step={100}
          />
        </div>
      </div>

      {/* Intent Bonus */}
      <div>
        <h3 className="text-lg font-medium mb-3 text-tier-great_one">Combat Intent</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <StatInput
            name="intent_bonus"
            label={FIELD_LABELS.intent_bonus}
            form={form}
            min={0.1}
            max={1.5}
            step={0.1}
            description={STAT_DESCRIPTIONS.intent_bonus}
          />
        </div>
      </div>
    </div>
  );
};

export default StatEditor;