import React, { useState } from 'react';
import { CharacterConfig, GenderType } from '../types';
import {
  BAG_STYLES,
  BANGS_STYLES,
  BEARD_STYLES,
  CLOTH_PALETTES,
  EYE_PALETTES,
  GEEK_ITEMS,
  GLASSES_STYLES,
  HAIR_PALETTES,
  HAIR_STYLES,
  HAT_STYLES,
  PANTS_STYLES,
  PCD_STYLES,
  SHIRT_STYLES,
  SHOES_STYLES,
  SKIN_PALETTES
} from '../data/gameData';
import { PixelAvatar } from './PixelAvatar';

interface Props {
  title: string;
  config: CharacterConfig;
  onChange: (updated: CharacterConfig) => void;
  onNext: () => void;
  onBack: () => void;
}

type TabId = 'skin' | 'eyes' | 'hair' | 'beard' | 'shirt' | 'pants' | 'shoes' | 'hat' | 'glasses' | 'bag' | 'pcd' | 'geek';

const TABS: { id: TabId; label: string }[] = [
  { id: 'skin', label: 'PELE' },
  { id: 'eyes', label: 'OLHOS' },
  { id: 'hair', label: 'CABELO' },
  { id: 'beard', label: 'BARBA' },
  { id: 'shirt', label: 'ROUPA' },
  { id: 'pants', label: 'CALÇA / SAIA' },
  { id: 'shoes', label: 'SAPATOS' },
  { id: 'hat', label: 'CHAPÉU / LAÇO' },
  { id: 'glasses', label: 'ÓCULOS' },
  { id: 'bag', label: 'MÃO / BOLSA' },
  { id: 'pcd', label: 'ACESSIBILIDADE' },
  { id: 'geek', label: 'GEEK (MÚLTIPLO)' }
];

const PURE_BLACK = '#000000';

export const CharacterCreator: React.FC<Props> = ({
  title,
  config,
  onChange,
  onNext,
  onBack
}) => {
  const [activeTab, setActiveTab] = useState<TabId>('hair');
  const cfgAny = config as any;

  const setGender = (gender: GenderType) => {
    onChange({
      ...config,
      gender,
      hairStyle: gender === 'female' ? 17 : 1,
      shirtStyle: gender === 'female' ? 12 : 0
    });
  };

  const toggleGeek = (id: string) => {
    const current = config.geekItems || [];
    const updated = current.includes(id)
      ? current.filter((item) => item !== id)
      : [...current, id];
    onChange({ ...config, geekItems: updated });
  };

  const randomize = () => {
    const gender: GenderType = Math.random() < 0.5 ? 'male' : 'female';
    const eye = Math.floor(Math.random() * EYE_PALETTES.length);
    const hCol = Math.floor(Math.random() * HAIR_PALETTES.length);
    onChange({
      ...config,
      gender,
      skin: Math.floor(Math.random() * SKIN_PALETTES.length),
      eyeColor: eye,
      rightEyeColor: Math.random() < 0.25 ? Math.floor(Math.random() * EYE_PALETTES.length) : eye,
      customEyeColor: undefined,
      customRightEyeColor: undefined,
      hairStyle: Math.floor(Math.random() * HAIR_STYLES.length),
      bangsStyle: Math.floor(Math.random() * BANGS_STYLES.length),
      hairColor: hCol,
      customHairColor: undefined,
      beardStyle: gender === 'male' && Math.random() < 0.45 ? Math.floor(Math.random() * BEARD_STYLES.length) : 0,
      beardColor: hCol,
      customBeardColor: undefined,
      shirtStyle: Math.floor(Math.random() * SHIRT_STYLES.length),
      shirtColor: Math.floor(Math.random() * CLOTH_PALETTES.length),
      pantsStyle: Math.floor(Math.random() * PANTS_STYLES.length),
      shoesStyle: Math.floor(Math.random() * SHOES_STYLES.length),
      hatStyle: Math.floor(Math.random() * HAT_STYLES.length),
      glassesStyle: Math.floor(Math.random() * GLASSES_STYLES.length),
      bagStyle: Math.floor(Math.random() * BAG_STYLES.length),
      pcdStyle: Math.random() < 0.2 ? Math.floor(Math.random() * PCD_STYLES.length) : 0,
      geekItems: []
    } as CharacterConfig);
  };

  const isLeftBlack = cfgAny.customEyeColor === PURE_BLACK;
  const isRightBlack = cfgAny.customRightEyeColor === PURE_BLACK;

  const activeHairHex = config.customHairColor || HAIR_PALETTES[config.hairColor]?.base || '#59382b';
  const activeBeardHex = config.customBeardColor || HAIR_PALETTES[config.beardColor ?? config.hairColor]?.base || '#59382b';

  return (
    <div>
      <h2>{title}</h2>

      <div className="customizer-layout">
        <div className="preview-box">
          <PixelAvatar
            config={config}
            style={{
              width: 192,
              height: 288,
              background: 'radial-gradient(circle, #3d2466 0%, #180d2b 80%)',
              border: '3px solid #ff7eb9'
            }}
          />

          <div className="gender-row">
            <button
              type="button"
              className={`cat-tab ${config.gender === 'male' ? 'active' : ''}`}
              onClick={() => setGender('male')}
            >
              MASCULINO
            </button>
            <button
              type="button"
              className={`cat-tab ${config.gender === 'female' ? 'active' : ''}`}
              onClick={() => setGender('female')}
            >
              FEMININO
            </button>
          </div>

          <input
            type="text"
            maxLength={18}
            value={config.name}
            placeholder="Nome do personagem..."
            onChange={(e) => onChange({ ...config, name: e.target.value })}
          />

          <button type="button" className="btn btn-secondary btn-sm" style={{ width: '100%' }} onClick={randomize}>
            ALEATÓRIO
          </button>
        </div>

        <div className="wardrobe-panel">
          <div className="cat-tabs">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`cat-tab ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'eyes' && (
            <div>
              <div className="color-bar">
                <span className="control-label">OLHO ESQUERDO:</span>
                <button
                  type="button"
                  title="Preto"
                  className={`swatch ${isLeftBlack ? 'active' : ''}`}
                  style={{ background: PURE_BLACK }}
                  onClick={() => onChange({ ...config, customEyeColor: PURE_BLACK } as CharacterConfig)}
                />
                {EYE_PALETTES.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    className={`swatch ${!isLeftBlack && config.eyeColor === idx ? 'active' : ''}`}
                    style={{ background: c.base }}
                    onClick={() => onChange({ ...config, eyeColor: idx, customEyeColor: undefined } as CharacterConfig)}
                  />
                ))}
              </div>

              <div className="color-bar">
                <span className="control-label">OLHO DIREITO:</span>
                <button
                  type="button"
                  title="Preto"
                  className={`swatch ${isRightBlack ? 'active' : ''}`}
                  style={{ background: PURE_BLACK }}
                  onClick={() => onChange({ ...config, customRightEyeColor: PURE_BLACK } as CharacterConfig)}
                />
                {EYE_PALETTES.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    className={`swatch ${!isRightBlack && (config.rightEyeColor ?? config.eyeColor) === idx ? 'active' : ''}`}
                    style={{ background: c.base }}
                    onClick={() => onChange({ ...config, rightEyeColor: idx, customRightEyeColor: undefined } as CharacterConfig)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'hair' && (
            <div>
              <div className="color-bar">
                <span className="control-label">COR DO CABELO:</span>
                {HAIR_PALETTES.map((c, idx) => (
                  <button
                    key={c.name}
                    type="button"
                    title={c.name}
                    className={`swatch ${!config.customHairColor && config.hairColor === idx ? 'active' : ''}`}
                    style={{ background: c.base }}
                    onClick={() => onChange({ ...config, hairColor: idx, customHairColor: undefined })}
                  />
                ))}
                <label className="control-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                  <span>ROLETA:</span>
                  <input
                    type="color"
                    value={activeHairHex}
                    onChange={(e) => onChange({ ...config, customHairColor: e.target.value })}
                    style={{ width: 26, height: 26, padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
                  />
                </label>
              </div>
              <div className="color-bar">
                <span className="control-label">FRANJA:</span>
                {BANGS_STYLES.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`cat-tab ${(config.bangsStyle || 0) === idx ? 'active' : ''}`}
                    onClick={() => onChange({ ...config, bangsStyle: idx })}
                  >
                    {b.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'beard' && (
            <div className="color-bar">
              <span className="control-label">COR DA BARBA:</span>
              {HAIR_PALETTES.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  className={`swatch ${!config.customBeardColor && (config.beardColor ?? config.hairColor) === idx ? 'active' : ''}`}
                  style={{ background: c.base }}
                  onClick={() => onChange({ ...config, beardColor: idx, customBeardColor: undefined })}
                />
              ))}
              <label className="control-label" style={{ display: 'inline-flex', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                <span>ROLETA:</span>
                <input
                  type="color"
                  value={activeBeardHex}
                  onChange={(e) => onChange({ ...config, customBeardColor: e.target.value })}
                  style={{ width: 26, height: 26, padding: 0, border: 'none', background: 'transparent', cursor: 'pointer' }}
                />
              </label>
            </div>
          )}

          {activeTab === 'shirt' && (
            <div className="color-bar">
              <span className="control-label">COR DA ROUPA:</span>
              {CLOTH_PALETTES.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  title={c.name}
                  className={`swatch ${config.shirtColor === idx ? 'active' : ''}`}
                  style={{ background: c.base }}
                  onClick={() => onChange({ ...config, shirtColor: idx })}
                />
              ))}
            </div>
          )}

          <div className={`items-grid ${activeTab === 'hair' ? 'hide-hair-labels' : ''}`}>
            {activeTab === 'skin' &&
              SKIN_PALETTES.map((item, idx) => (
                <div
                  key={item.name}
                  className={`item-tile ${config.skin === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, skin: idx })}
                >
                  <PixelAvatar config={{ ...config, skin: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'eyes' &&
              EYE_PALETTES.map((item, idx) => (
                <div
                  key={item.name}
                  className={`item-tile ${!isLeftBlack && !isRightBlack && config.eyeColor === idx && config.rightEyeColor === idx ? 'selected' : ''}`}
                  onClick={() =>
                    onChange({
                      ...config,
                      eyeColor: idx,
                      rightEyeColor: idx,
                      customEyeColor: undefined,
                      customRightEyeColor: undefined
                    } as CharacterConfig)
                  }
                >
                  <PixelAvatar
                    config={{
                      ...config,
                      eyeColor: idx,
                      rightEyeColor: idx,
                      customEyeColor: undefined,
                      customRightEyeColor: undefined
                    } as CharacterConfig}
                    style={{ width: 56, height: 84 }}
                  />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'hair' &&
              HAIR_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.hairStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, hairStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, hairStyle: idx }} style={{ width: 56, height: 84 }} />
                </div>
              ))}

            {activeTab === 'beard' &&
              BEARD_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${(config.beardStyle || 0) === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, beardStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, beardStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'shirt' &&
              SHIRT_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.shirtStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, shirtStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, shirtStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'pants' &&
              PANTS_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.pantsStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, pantsStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, pantsStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'shoes' &&
              SHOES_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.shoesStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, shoesStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, shoesStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'hat' &&
              HAT_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.hatStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, hatStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, hatStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'glasses' &&
              GLASSES_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.glassesStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, glassesStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, glassesStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'bag' &&
              BAG_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${config.bagStyle === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, bagStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, bagStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'pcd' &&
              PCD_STYLES.map((item, idx) => (
                <div
                  key={item.id}
                  className={`item-tile ${(config.pcdStyle || 0) === idx ? 'selected' : ''}`}
                  onClick={() => onChange({ ...config, pcdStyle: idx })}
                >
                  <PixelAvatar config={{ ...config, pcdStyle: idx }} style={{ width: 56, height: 84 }} />
                  <span>{item.name}</span>
                </div>
              ))}

            {activeTab === 'geek' &&
              GEEK_ITEMS.map((item) => {
                const isSelected = (config.geekItems || []).includes(item.id);
                const previewGeeks = isSelected
                  ? config.geekItems || []
                  : [...(config.geekItems || []), item.id];
                return (
                  <div
                    key={item.id}
                    className={`item-tile ${isSelected ? 'selected' : ''}`}
                    onClick={() => toggleGeek(item.id)}
                  >
                    <PixelAvatar config={{ ...config, geekItems: previewGeeks }} style={{ width: 56, height: 84 }} />
                    <span>{item.name}</span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      <div className="center-actions">
        <button type="button" className="btn btn-secondary" onClick={onBack}>VOLTAR</button>
        <button type="button" className="btn" onClick={onNext}>CONTINUAR &gt;&gt;</button>
      </div>
    </div>
  );
};