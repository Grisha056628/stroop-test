import React, { useReducer } from 'react';
import { AppState, Action, Difficulty } from './types';
import { generateStimuli } from './utils/colors';
import TestScreen from './components/TestScreen';
import ResultsScreen from './components/ResultsScreen';
import SetupScreen from './components/SetupScreen';
import './styles/global.css';

const TOTAL_STIMULI_COUNT = 30;

const initialState: AppState = {
  screen: 'setup',
  difficulty: null,
  stimuli: [],
  answers: [],
  currentStimulusIndex: 0,
  waitingForNext: false,
  colorsCount: 3,
  congruentRatio: 0.5,
  timeLimitMs: 0,
  totalStimuliCount: TOTAL_STIMULI_COUNT,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'START_TEST':
      return {
        ...state,
        screen: 'testing',
        difficulty: action.payload.difficulty,
        stimuli: action.payload.stimuli,
        answers: [],
        currentStimulusIndex: 0,
        waitingForNext: false,
        colorsCount: action.payload.colorsCount,
        congruentRatio: action.payload.congruentRatio,
        timeLimitMs: action.payload.timeLimitMs,
        totalStimuliCount: action.payload.stimuli.length,
      };
    case 'ANSWER': {
      if (state.waitingForNext) return state;
      const currentStimulus = state.stimuli[state.currentStimulusIndex];
      const isCorrect = currentStimulus.colorCode === action.payload.selectedColorCode;
      const newAnswer = {
        stimulusId: currentStimulus.id,
        isCorrect,
        reactionTimeMs: action.payload.reactionTimeMs,
      };
      return {
        ...state,
        answers: [...state.answers, newAnswer],
        waitingForNext: true,
      };
    }
    case 'TIMEOUT': {
      if (state.waitingForNext) return state;
      const currentStimulus = state.stimuli[state.currentStimulusIndex];
      const newAnswer = {
        stimulusId: currentStimulus.id,
        isCorrect: false,
        reactionTimeMs: null,
      };
      return {
        ...state,
        answers: [...state.answers, newAnswer],
        waitingForNext: true,
      };
    }
    case 'NEXT_STIMULUS': {
      const nextIndex = state.currentStimulusIndex + 1;
      if (nextIndex >= state.stimuli.length) {
        return { ...state, screen: 'results', waitingForNext: false };
      }
      return {
        ...state,
        currentStimulusIndex: nextIndex,
        waitingForNext: false,
      };
    }
    case 'SET_WAITING':
      return { ...state, waitingForNext: action.payload };
    case 'RESET':
      return { ...initialState, screen: 'setup' };
    default:
      return state;
  }
}

const App: React.FC = () => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const handleAnswer = (colorCode: string, reactionTimeMs: number) => {
    if (state.screen !== 'testing') return;
    dispatch({ type: 'ANSWER', payload: { selectedColorCode: colorCode, reactionTimeMs } });
  };

  const handleTimeout = () => {
    if (state.screen !== 'testing') return;
    dispatch({ type: 'TIMEOUT' });
  };

  const handleNextStimulus = () => dispatch({ type: 'NEXT_STIMULUS' });
  const handleSetWaiting = (waiting: boolean) => dispatch({ type: 'SET_WAITING', payload: waiting });
  const handleStartTest = (difficulty: Difficulty, colorsCount: number, congruentRatio: number, timeLimitMs: number) => {
    const stimuli = generateStimuli(TOTAL_STIMULI_COUNT, colorsCount, congruentRatio);
    dispatch({ type: 'START_TEST', payload: { difficulty, colorsCount, congruentRatio, timeLimitMs, stimuli } });
  };
  const handleRestart = () => dispatch({ type: 'RESET' });

  const renderScreen = () => {
    if (state.screen === 'setup') return <SetupScreen onStart={handleStartTest} />;
    if (state.screen === 'testing')
      return (
        <TestScreen
          state={state}
          onAnswer={handleAnswer}
          onTimeout={handleTimeout}
          onNextStimulus={handleNextStimulus}
          setWaiting={handleSetWaiting}
        />
      );
    if (state.screen === 'results')
      return <ResultsScreen stimuli={state.stimuli} answers={state.answers} onRestart={handleRestart} />;
    return null;
  };

  return <div className="app-container">{renderScreen()}</div>;
};

export default App;