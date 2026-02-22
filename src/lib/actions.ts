'use server';

import {
  interpretFocusRatio,
  type InterpretFocusRatioInput,
  type InterpretFocusRatioOutput,
} from '@/ai/flows/interpret-focus-ratio';
import {
  generateProductivityPatternInsights,
  type GenerateProductivityPatternInsightsInput,
  type GenerateProductivityPatternInsightsOutput,
} from '@/ai/flows/generate-productivity-pattern-insights';

export async function getFocusRatioInsight(
  input: InterpretFocusRatioInput
): Promise<InterpretFocusRatioOutput> {
  try {
    const result = await interpretFocusRatio(input);
    return result;
  } catch (error) {
    console.error('Error in getFocusRatioInsight:', error);
    throw new Error('Failed to generate focus ratio insight.');
  }
}

export async function getProductivityPatternsInsight(
  input: GenerateProductivityPatternInsightsInput
): Promise<GenerateProductivityPatternInsightsOutput> {
  try {
    const result = await generateProductivityPatternInsights(input);
    return result;
  } catch (error) {
    console.error('Error in getProductivityPatternsInsight:', error);
    throw new Error('Failed to generate productivity patterns insight.');
  }
}
