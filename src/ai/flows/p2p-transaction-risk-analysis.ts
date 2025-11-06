'use server';
/**
 * @fileOverview Analyzes P2P transaction details to identify and flag potential risks.
 *
 * - analyzeTransactionRisk - A function that analyzes the P2P transaction for potential risks.
 * - P2PTransactionRiskInput - The input type for the analyzeTransactionRisk function.
 * - P2PTransactionRiskOutput - The return type for the analyzeTransactionRisk function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const P2PTransactionRiskInputSchema = z.object({
  userReputation: z.number().describe('The reputation score of the user (0-5).'),
  paymentMethod: z.string().describe('The payment method used for the transaction.'),
  transactionHistory: z.string().describe('A summary of the user transaction history.'),
  transactionAmount: z.number().describe('The amount of the transaction.'),
});
export type P2PTransactionRiskInput = z.infer<typeof P2PTransactionRiskInputSchema>;

const P2PTransactionRiskOutputSchema = z.object({
  riskAssessment: z.string().describe('An overall assessment of the risk associated with the transaction.'),
  riskFactors: z.array(z.string()).describe('A list of factors contributing to the risk assessment.'),
  recommendation: z.string().describe('A recommendation on whether to proceed with the transaction.'),
});
export type P2PTransactionRiskOutput = z.infer<typeof P2PTransactionRiskOutputSchema>;

export async function analyzeTransactionRisk(input: P2PTransactionRiskInput): Promise<P2PTransactionRiskOutput> {
  return analyzeTransactionRiskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'p2PTransactionRiskPrompt',
  input: {schema: P2PTransactionRiskInputSchema},
  output: {schema: P2PTransactionRiskOutputSchema},
  prompt: `You are an AI assistant that analyzes P2P transaction details and identifies potential risks.

  Based on the user's reputation, payment method, transaction history, and transaction amount, assess the risk associated with the transaction and provide a recommendation.

  User Reputation: {{{userReputation}}}
  Payment Method: {{{paymentMethod}}}
  Transaction History: {{{transactionHistory}}}
  Transaction Amount: {{{transactionAmount}}}

  Consider factors such as suspicious user behavior, unusual transaction patterns, and payment methods commonly associated with fraud.

  Provide a detailed risk assessment, a list of risk factors, and a clear recommendation on whether to proceed with the transaction.
  Ensure the output matches the schema, and that the riskAssessment, riskFactors, and recommendation are based on the input data provided.`,
});

const analyzeTransactionRiskFlow = ai.defineFlow(
  {
    name: 'analyzeTransactionRiskFlow',
    inputSchema: P2PTransactionRiskInputSchema,
    outputSchema: P2PTransactionRiskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
