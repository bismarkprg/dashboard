import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { activeInvestments, investmentProducts } from "@/lib/data";
import { DollarSign, BarChart } from "lucide-react";

export default function InvestPage() {
  const totalInvested = activeInvestments.reduce((acc, inv) => acc + (inv.amountInvested * (inv.asset === 'BTC' ? 60000 : 1)), 0); // Dummy conversion
  const totalGains = activeInvestments.reduce((acc, inv) => acc + (inv.interestGenerated * (inv.asset === 'BTC' ? 60000 : 1)), 0);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Invierte tu Saldo y Genera Ganancias</h1>
        <p className="text-muted-foreground">
          Aprovecha nuestros productos de inversión a plazo fijo. Deposita tus criptomonedas libres y obtén rendimientos competitivos de forma segura.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Invertido</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalInvested)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ganancias Totales Estimadas</CardTitle>
            <BarChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent-foreground">
              +{new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(totalGains)}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div>
        <h3 className="text-xl font-semibold mb-4">Oportunidades de Inversión</h3>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {investmentProducts.map(product => (
                <Card key={product.id}>
                    <CardHeader>
                        <CardTitle>{product.title}</CardTitle>
                        <CardDescription>{product.term}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <div>
                            <span className="text-sm text-muted-foreground">APR Estimado: </span>
                            <span className="font-bold text-accent-foreground">{product.apr.toFixed(1)}%</span>
                        </div>
                         <div>
                            <span className="text-sm text-muted-foreground">Mínimo: </span>
                            <span className="font-semibold">{product.minInvestment} {product.asset}</span>
                        </div>
                    </CardContent>
                    <CardFooter>
                        <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Invertir Ahora</Button>
                    </CardFooter>
                </Card>
            ))}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mis Inversiones a Plazo Fijo</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Producto</TableHead>
                <TableHead>Monto Invertido</TableHead>
                <TableHead>Interés Generado</TableHead>
                <TableHead>Vencimiento</TableHead>
                <TableHead>Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeInvestments.map((investment) => (
                <TableRow key={investment.id}>
                  <TableCell className="font-medium">{investment.product}</TableCell>
                  <TableCell>{investment.amountInvested.toLocaleString()} {investment.asset}</TableCell>
                  <TableCell className="text-accent-foreground">+{investment.interestGenerated.toLocaleString()} {investment.asset}</TableCell>
                  <TableCell>{investment.expiryDate}</TableCell>
                  <TableCell>
                    <Badge className="bg-accent text-accent-foreground">{investment.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
