import { Question } from '../types';
import { QUESTIONS_BILANGAN } from './questions/questionsBilangan';
import { QUESTIONS_ALJABAR } from './questions/questionsAljabar';
import { QUESTIONS_GEOMETRI_DATA } from './questions/questionsGeometriData';

export const EXAM_QUESTIONS: Question[] = [
  ...QUESTIONS_BILANGAN,
  ...QUESTIONS_ALJABAR,
  ...QUESTIONS_GEOMETRI_DATA
];

export const TOTAL_EXAM_QUESTIONS = EXAM_QUESTIONS.length;
export const DEFAULT_EXAM_DURATION_MINUTES = 90;
export const DEFAULT_KKM_SCORE = 75;
