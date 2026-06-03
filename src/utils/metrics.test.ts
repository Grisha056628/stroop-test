import { calculateMetrics } from './metrics';
import { Stimulus, Answer } from '../types';

describe('calculateMetrics', () => {
  const stimuli: Stimulus[] = [
    { id: 0, word: 'КРАСНЫЙ', colorCode: '#ef4444', isCongruent: true },
    { id: 1, word: 'КРАСНЫЙ', colorCode: '#3b82f6', isCongruent: false },
    { id: 2, word: 'СИНИЙ', colorCode: '#3b82f6', isCongruent: true },
    { id: 3, word: 'СИНИЙ', colorCode: '#ef4444', isCongruent: false },
  ];

  test('должен корректно считать правильные и неправильные ответы', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: true, reactionTimeMs: 500 },
      { stimulusId: 1, isCorrect: false, reactionTimeMs: 600 },
      { stimulusId: 2, isCorrect: true, reactionTimeMs: 700 },
      { stimulusId: 3, isCorrect: true, reactionTimeMs: 800 },
    ];
    const result = calculateMetrics(stimuli, answers);
    expect(result.totalStimuli).toBe(4);
    expect(result.correctCount).toBe(3);
    expect(result.errorCount).toBe(1);
  });

  test('должен правильно вычислять среднее время реакции (только по правильным ответам)', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: true, reactionTimeMs: 400 },
      { stimulusId: 1, isCorrect: false, reactionTimeMs: 1000 },
      { stimulusId: 2, isCorrect: true, reactionTimeMs: 600 },
      { stimulusId: 3, isCorrect: true, reactionTimeMs: 800 },
    ];
    const result = calculateMetrics(stimuli, answers);
    expect(result.meanRT).toBe((400 + 600 + 800) / 3);
  });

  test('должен игнорировать ответы с null reactionTimeMs при подсчёте среднего', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: true, reactionTimeMs: null },
      { stimulusId: 1, isCorrect: false, reactionTimeMs: 500 },
      { stimulusId: 2, isCorrect: true, reactionTimeMs: 300 },
    ];
    const result = calculateMetrics(stimuli, answers);
    expect(result.meanRT).toBe(300);
    // correctCount считает все правильные ответы (включая те, где reactionTimeMs === null)
    expect(result.correctCount).toBe(2);
  });

  test('должен корректно вычислять индекс интерференции', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: true, reactionTimeMs: 500 }, // конгруэнтный
      { stimulusId: 1, isCorrect: true, reactionTimeMs: 800 }, // неконгруэнтный
      { stimulusId: 2, isCorrect: true, reactionTimeMs: 520 }, // конгруэнтный
      { stimulusId: 3, isCorrect: true, reactionTimeMs: 900 }, // неконгруэнтный
    ];
    const result = calculateMetrics(stimuli, answers);
    // среднее конгруэнтных = (500+520)/2 = 510
    // среднее неконгруэнтных = (800+900)/2 = 850
    expect(result.interferenceIndex).toBe(340);
  });

  test('chartData должен содержать только правильные ответы с ненулевым временем реакции', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: true, reactionTimeMs: 500 },
      { stimulusId: 1, isCorrect: false, reactionTimeMs: 600 },
      { stimulusId: 2, isCorrect: true, reactionTimeMs: null }, // таймаут
      { stimulusId: 3, isCorrect: true, reactionTimeMs: 700 },
    ];
    const result = calculateMetrics(stimuli, answers);
    expect(result.chartData).toEqual([
      { trial: 1, rt: 500 },
      { trial: 4, rt: 700 },
    ]);
  });

  test('должен корректно обрабатывать случай, когда все ответы неверны', () => {
    const answers: Answer[] = [
      { stimulusId: 0, isCorrect: false, reactionTimeMs: 500 },
      { stimulusId: 1, isCorrect: false, reactionTimeMs: 600 },
    ];
    const result = calculateMetrics(stimuli, answers);
    expect(result.correctCount).toBe(0);
    expect(result.errorCount).toBe(2);
    expect(result.meanRT).toBe(0);
    expect(result.interferenceIndex).toBe(0);
    expect(result.chartData).toEqual([]);
  });
});