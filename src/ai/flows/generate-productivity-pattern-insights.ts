'use server';

/**
 * @fileOverview A Genkit flow for analyzing GitHub commit timestamps to generate insights into developer productivity patterns.
 *
 * - generateProductivityPatternInsights - A function that analyzes commit timestamps and provides natural language insights.
 * - GenerateProductivityPatternInsightsInput - The input type for the generateProductivityPatternInsights function.
 * - GenerateProductivityPatternInsightsOutput - The return type for the generateProductivityPatternInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProductivityPatternInsightsInputSchema = z.object({
  commitTimestamps: z.array(z.string().datetime()).describe('An array of commit timestamps in ISO 8601 format.'),
});
export type GenerateProductivityPatternInsightsInput = z.infer<typeof GenerateProductivityPatternInsightsInputSchema>;

const GenerateProductivityPatternInsightsOutputSchema = z.object({
  mostActiveDayOfWeek: z.string().describe('The day of the week with the most activity, e.g., "Monday"'),
  mostActiveHourRange: z.string().describe('The typical hour range of activity on active days, e.g., "between 9 AM and 12 PM"'),
  weekendVsWeekdayBias: z.string().describe('A description of whether activity is biased towards weekdays or weekends, e.g., "a strong weekday bias" or "a slight weekend preference"'),
  overallInsight: z.string().describe('A natural language summary of the user\'s productivity patterns.')
});
export type GenerateProductivityPatternInsightsOutput = z.infer<typeof GenerateProductivityPatternInsightsOutputSchema>;

// Internal schema for processed data passed to the prompt
const ProductivityPatternAnalysisInputSchema = z.object({
  commitCountsByDayOfWeek: z.string().describe('A JSON string of an object mapping day of the week (e.g., "Monday") to the total number of commits.'),
  commitCountsByHourOfDay: z.string().describe('A JSON string of an object mapping hour of the day (0-23) to the total number of commits.'),
  totalWeekdayCommits: z.number().describe('The total number of commits made on weekdays.'),
  totalWeekendCommits: z.number().describe('The total number of commits made on weekends.'),
  totalCommits: z.number().describe('The total number of commits across all days.'),
});


const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const productivityPatternInsightsPrompt = ai.definePrompt({
  name: 'productivityPatternInsightsPrompt',
  input: { schema: ProductivityPatternAnalysisInputSchema },
  output: { schema: GenerateProductivityPatternInsightsOutputSchema },
  prompt: `You are an AI assistant specialized in analyzing developer productivity patterns.\n  \n  Based on the following commit activity data, generate a natural language summary of the developer's productivity patterns.\n  \n  Commit activity breakdown:\n  - Commits by Day of Week: {{{commitCountsByDayOfWeek}}}\n  - Commits by Hour of Day: {{{commitCountsByHourOfDay}}}\n  - Total Weekday Commits: {{{totalWeekdayCommits}}}\n  - Total Weekend Commits: {{{totalWeekendCommits}}}\n  - Total Commits Overall: {{{totalCommits}}}\n\n  If there are no commits, state that no patterns can be determined due to lack of activity.\n\n  Otherwise, analyze this data to identify:\n  1. The most active day(s) of the week. Consider if multiple days have very similar high activity.\n  2. The most active hour range(s) during the day. Identify continuous blocks of high activity.\n  3. Any significant bias towards weekdays or weekends. Quantify this bias if possible (e.g., "significantly more active on weekdays").\n  \n  Provide your analysis as a structured JSON object. The "overallInsight" field should be a comprehensive, natural language summary of these patterns, suitable for a developer to understand and reflect on their work habits. Be insightful and slightly encouraging.\n  `
});

export async function generateProductivityPatternInsights(
  input: GenerateProductivityPatternInsightsInput
): Promise<GenerateProductivityPatternInsightsOutput> {
  return generateProductivityPatternInsightsFlow(input);
}

const generateProductivityPatternInsightsFlow = ai.defineFlow(
  {
    name: 'generateProductivityPatternInsightsFlow',
    inputSchema: GenerateProductivityPatternInsightsInputSchema,
    outputSchema: GenerateProductivityPatternInsightsOutputSchema,
  },
  async (input) => {
    const commitCountsByDayOfWeek: { [key: string]: number } = Object.fromEntries(daysOfWeek.map(day => [day, 0]));
    const commitCountsByHourOfDay: { [key: string]: number } = {};
    for (let i = 0; i < 24; i++) {
      commitCountsByHourOfDay[i.toString()] = 0;
    }

    let totalWeekdayCommits = 0;
    let totalWeekendCommits = 0;
    let totalCommits = 0;

    for (const timestamp of input.commitTimestamps) {
      const date = new Date(timestamp);
      const dayIndex = date.getUTCDay(); // 0 for Sunday, 6 for Saturday
      const hour = date.getUTCHours(); // 0-23

      const dayName = daysOfWeek[dayIndex];

      commitCountsByDayOfWeek[dayName]++;
      commitCountsByHourOfDay[hour.toString()]++;
      totalCommits++;

      if (dayIndex === 0 || dayIndex === 6) { // Sunday or Saturday
        totalWeekendCommits++;
      } else {
        totalWeekdayCommits++;
      }
    }

    const promptInput = {
      commitCountsByDayOfWeek: JSON.stringify(commitCountsByDayOfWeek),
      commitCountsByHourOfDay: JSON.stringify(commitCountsByHourOfDay),
      totalWeekdayCommits,
      totalWeekendCommits,
      totalCommits,
    };

    const { output } = await productivityPatternInsightsPrompt(promptInput);
    return output!;
  }
);
