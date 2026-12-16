export type GenderType = 'male' | 'female';

export interface CharacterConfig {
  name: string;
  gender: GenderType;
  skin: number;
  eyeColor: number;
  rightEyeColor: number;
  hairStyle: number;
  bangsStyle: number;
  hairColor: number;
  customHairColor?: string;
  beardStyle: number;
  beardColor: number;
  customBeardColor?: string;
  shirtStyle: number;
  shirtColor: number;
  pantsStyle: number;
  shoesStyle: number;
  hatStyle: number;
  glassesStyle: number;
  bagStyle: number;
  pcdStyle: number;
  geekItems: string[];
}

export interface QuizQuestion {
  id: string;
  cat: string;
  type: 'choice' | 'text';
  text: string;
  options: string[];
  active: boolean;
}