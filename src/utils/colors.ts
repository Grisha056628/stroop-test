import { ColorOption, Stimulus } from '../types';

export function getColorPalette(count: number): ColorOption[] {
  const fullPalette: ColorOption[] = [
    { name: 'КРАСНЫЙ', code: '#ef4444' },
    { name: 'СИНИЙ', code: '#3b82f6' },
    { name: 'ЗЕЛЁНЫЙ', code: '#22c55e' },
    { name: 'ЖЁЛТЫЙ', code: '#eab308' },
    { name: 'ФИОЛЕТОВЫЙ', code: '#a855f7' },
    { name: 'ОРАНЖЕВЫЙ', code: '#f97316' },
    { name: 'РОЗОВЫЙ', code: '#ec4899' },
  ];
  return fullPalette.slice(0, count);
}

export function generateStimuli(
  total: number,
  colorsCount: number,
  congruentRatio: number
): Stimulus[] {
  const palette = getColorPalette(colorsCount);
  const stimuli: Stimulus[] = [];

  for (let i = 0; i < total; i++) {
    const isCongruent = Math.random() < congruentRatio;
    if (isCongruent) {
      const color = palette[Math.floor(Math.random() * palette.length)];
      stimuli.push({
        id: i,
        word: color.name,
        colorCode: color.code,
        isCongruent: true,
      });
    } else {
      let wordColor: ColorOption, fontColor: ColorOption;
      do {
        wordColor = palette[Math.floor(Math.random() * palette.length)];
        fontColor = palette[Math.floor(Math.random() * palette.length)];
      } while (wordColor.code === fontColor.code);
      stimuli.push({
        id: i,
        word: wordColor.name,
        colorCode: fontColor.code,
        isCongruent: false,
      });
    }
  }
  return stimuli;
}