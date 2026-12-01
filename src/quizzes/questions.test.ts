import { describe, expect, it } from 'vitest';
import { quizQuestions } from './questions';

describe('quiz questions',()=>{it('contains 30 complete questions with four options and valid answers',()=>{expect(quizQuestions).toHaveLength(30);for(const q of quizQuestions){expect(q.choices).toHaveLength(4);expect(q.answer).toBeGreaterThanOrEqual(0);expect(q.answer).toBeLessThan(4);expect(q.explanation.length).toBeGreaterThan(0);}});});
