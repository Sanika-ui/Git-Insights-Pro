'use server';
/**
 * @fileOverview This file defines a Genkit flow to interpret a user's GitHub 'Focus Ratio'.
 * It analyzes whether commit activity is concentrated in a few repositories or scattered across many,
 * and provides potential reasons and implications based on provided repository details, commit descriptions,
 * and overall user activity.
 *
 * - interpretFocusRatio - A function that handles the interpretation of the focus ratio.
 * - InterpretFocusRatioInput - The input type for the interpretFocusRatio function.
 * - InterpretFocusRatioOutput - The return type for the interpretFocusRatio function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input Schema
const InterpretFocusRatioInputSchema = z.object({
  focusRatioScore: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'A numerical score (0-100) representing the user\'s focus ratio. Higher scores indicate more concentrated activity in fewer repositories, lower scores indicate activity scattered across many repositories.'
    ),
  repoDetails: z
    .array(
      z.object({
        name: z.string().describe('Repository name.'),
        description: z
          .string()
          .optional()
          .describe('Brief description of the repository.'),
      })
    )
    .describe('A list of repositories the user has recently contributed to, including their names and descriptions.'),
  recentCommitDescriptions: z
    .array(z.string())
    .describe('A list of recent commit messages from the user.'),
  userActivitySummary: z
    .string()
    .describe(
      'A summary of the user\'s overall GitHub activity (e.g., total commits, active days, longest streak), providing broader context.'
    ),
});
export type InterpretFocusRatioInput = z.infer<
  typeof InterpretFocusRatioInputSchema
>;

// Output Schema
const InterpretFocusRatioOutputSchema = z.object({
  interpretation: z
    .string()
    .describe(
      'A detailed AI-generated interpretation of the user\'s Focus Ratio, explaining whether activity is concentrated or scattered.'
    ),
  concentrationType: z
    .enum(['highly_concentrated', 'moderately_concentrated', 'scattered'])
    .describe(
      'Categorization of the activity concentration: "highly_concentrated", "moderately_concentrated", or "scattered".'
    ),
  potentialReasons: z
    .array(z.string())
    .describe(
      'A list of potential reasons or factors contributing to the observed focus pattern.'
    ),
  implications: z
    .array(z.string())
    .describe('A list of insights or implications derived from this focus pattern for the developer.'),
});
export type InterpretFocusRatioOutput = z.infer<
  typeof InterpretFocusRatioOutputSchema
>;

export async function interpretFocusRatio(
  input: InterpretFocusRatioInput
): Promise<InterpretFocusRatioOutput> {
  return interpretFocusRatioFlow(input);
}

const interpretFocusRatioPrompt = ai.definePrompt({
  name: 'interpretFocusRatioPrompt',
  input: { schema: InterpretFocusRatioInputSchema },
  output: { schema: InterpretFocusRatioOutputSchema },
  prompt: `You are an expert GitHub activity analyst. Your task is to interpret a developer's 'Focus Ratio' score and provide a detailed analysis.

The Focus Ratio score (0-100) indicates how concentrated a developer's activity is across their repositories:
- A high score (e.g., 80-100) means activity is highly concentrated in a few repositories.
- A moderate score (e.g., 40-79) means activity is moderately concentrated.
- A low score (e.g., 0-39) means activity is scattered across many repositories.

Based on the provided Focus Ratio score, repository details, recent commit descriptions, and overall user activity summary, generate a comprehensive interpretation.

Focus Ratio Score: {{{focusRatioScore}}}

Repository Details:
{{#each repoDetails}}
- Name: {{{name}}}
  Description: {{#if description}}{{{description}}}{{else}}No description available.{{/if}}
{{/each}}

Recent Commit Descriptions:
{{#each recentCommitDescriptions}}
- "{{{this}}}"
{{/each}}

User Activity Summary: {{{userActivitySummary}}}

Provide your analysis in a structured JSON format with the following fields:
1.  'interpretation': A detailed paragraph explaining the Focus Ratio, whether the activity is concentrated or scattered, and elaborating on the findings using the provided context.
2.  'concentrationType': Categorize the activity as 'highly_concentrated', 'moderately_concentrated', or 'scattered' based on the score and your interpretation.
3.  'potentialReasons': A list of bullet points (as strings) suggesting why this focus pattern might exist, drawing insights from repo details and commit messages.
4.  'implications': A list of bullet points (as strings) outlining what this focus pattern implies for the developer (e.g., deep specialization, broad skill set, potential for context switching).
`,
});

const interpretFocusRatioFlow = ai.defineFlow(
  {
    name: 'interpretFocusRatioFlow',
    inputSchema: InterpretFocusRatioInputSchema,
    outputSchema: InterpretFocusRatioOutputSchema,
  },
  async (input) => {
    const { output } = await interpretFocusRatioPrompt(input);
    return output!;
  }
);
