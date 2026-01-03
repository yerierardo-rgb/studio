'use server';

import { codeQualityCheck, type CodeQualityCheckInput } from '@/ai/flows/code-quality-check';

export async function analyzeCode(input: CodeQualityCheckInput) {
    try {
        const result = await codeQualityCheck(input);
        return { success: true, feedback: result.feedback };
    } catch (error) {
        console.error('Error analyzing code:', error);
        return { success: false, error: 'Failed to analyze code. Please try again.' };
    }
}
