"use server";

import { analyzeTransactionRisk, P2PTransactionRiskInput } from "@/ai/flows/p2p-transaction-risk-analysis";

export async function performRiskAnalysis(input: P2PTransactionRiskInput) {
    try {
        const result = await analyzeTransactionRisk(input);
        return result;
    } catch (error) {
        console.error("Error performing risk analysis:", error);
        return {
            error: "Failed to perform risk analysis. Please try again later."
        };
    }
}
