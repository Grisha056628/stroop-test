import { Stimulus, Answer } from '../types';

export function calculateMetrics(stimuli: Stimulus[], answers: Answer[]) {
  const totalStimuli = stimuli.length;
  let correctCount = 0;
  let errorCount = 0;
  const correctRts: number[] = [];
  const congruentRts: number[] = [];
  const incongruentRts: number[] = [];

  answers.forEach((answer, idx) => {
    if (answer.isCorrect) {
      correctCount++;
      if (answer.reactionTimeMs !== null) {
        correctRts.push(answer.reactionTimeMs);
        const stimulus = stimuli[idx];
        if (stimulus.isCongruent) {
          congruentRts.push(answer.reactionTimeMs);
        } else {
          incongruentRts.push(answer.reactionTimeMs);
        }
      }
    } else {
      errorCount++;
    }
  });

  const meanRT = correctRts.length > 0
    ? correctRts.reduce((a, b) => a + b, 0) / correctRts.length
    : 0;

  const meanCongruent = congruentRts.length > 0
    ? congruentRts.reduce((a, b) => a + b, 0) / congruentRts.length
    : 0;
  const meanIncongruent = incongruentRts.length > 0
    ? incongruentRts.reduce((a, b) => a + b, 0) / incongruentRts.length
    : 0;
  const interferenceIndex = meanIncongruent - meanCongruent;

  const chartData = answers
    .map((answer, idx) => ({
      trial: idx + 1,
      rt: answer.isCorrect && answer.reactionTimeMs !== null ? answer.reactionTimeMs : null,
    }))
    .filter((point) => point.rt !== null);

  return {
    totalStimuli,
    correctCount,
    errorCount,
    meanRT,
    interferenceIndex,
    chartData,
  };
}