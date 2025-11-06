"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { performRiskAnalysis } from "@/app/actions/analyze-risk";
import type { P2PTransactionRiskOutput } from "@/ai/flows/p2p-transaction-risk-analysis";
import type { P2PListing } from "@/lib/types";
import { Loader2, Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "./ui/badge";

type RiskAnalysisResult = P2PTransactionRiskOutput & { error?: string };

const RecommendationIcon = ({ recommendation }: { recommendation: string }) => {
    if (recommendation.toLowerCase().includes("proceed")) {
        return <ShieldCheck className="w-16 h-16 text-green-500" />;
    }
    if (recommendation.toLowerCase().includes("caution")) {
        return <ShieldAlert className="w-16 h-16 text-yellow-500" />;
    }
    return <Shield className="w-16 h-16 text-red-500" />;
};


export function RiskAnalysisDialog({ listing }: { listing: P2PListing }) {
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RiskAnalysisResult | null>(null);

  const handleOpen = async () => {
    setOpen(true);
    setIsLoading(true);
    setResult(null);

    const analysisResult = await performRiskAnalysis({
      userReputation: listing.user.reputation,
      paymentMethod: listing.paymentMethods.join(", "),
      transactionHistory: `${listing.user.completedOrders} orders completed`,
      transactionAmount: (listing.limits.min + listing.limits.max) / 2, // Use average for analysis
    });

    setResult(analysisResult as RiskAnalysisResult);
    setIsLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={handleOpen}>
            Comprar {listing.asset}
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Análisis de Riesgo de la Transacción</DialogTitle>
          <DialogDescription>
            Usando IA para analizar la seguridad de esta transacción P2P.
          </DialogDescription>
        </DialogHeader>
        <div className="py-8 flex justify-center items-center">
          {isLoading && <Loader2 className="h-16 w-16 animate-spin text-primary" />}
          
          {result && !result.error && (
            <div className="text-center space-y-4">
                <div className="flex justify-center">
                    <RecommendationIcon recommendation={result.recommendation} />
                </div>
                <h3 className="text-lg font-semibold">{result.recommendation}</h3>
                <p className="text-sm text-muted-foreground">{result.riskAssessment}</p>
                
                <div className="text-left pt-4">
                    <h4 className="font-semibold mb-2">Factores de Riesgo Identificados:</h4>
                    {result.riskFactors.length > 0 ? (
                        <ul className="list-disc list-inside space-y-1 text-sm">
                            {result.riskFactors.map((factor, index) => <li key={index}>{factor}</li>)}
                        </ul>
                    ) : (
                        <p className="text-sm text-muted-foreground">No se identificaron factores de riesgo significativos.</p>
                    )}
                </div>
            </div>
          )}
          {result && result.error && (
             <div className="text-center space-y-4 text-destructive">
                <ShieldAlert className="w-16 h-16 mx-auto" />
                <h3 className="text-lg font-semibold">Error en el Análisis</h3>
                <p className="text-sm">{result.error}</p>
            </div>
          )}
        </div>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setOpen(false)}>Cerrar</Button>
          {result && !result.error && (
            <Button disabled={!result.recommendation.toLowerCase().includes('proceed')}>
                Continuar con la Compra
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
