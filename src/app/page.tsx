import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { DollarSign, ArrowDown, ArrowUp, History } from "lucide-react";

import { mainBalances, user } from "@/lib/data";
import { Balances } from "@/lib/types";
import Image from "next/image";

const CryptoIcon = ({ symbol }: { symbol: string }) => {
  const iconPath = `/icons/${symbol.toLowerCase()}.svg`;
  return (
    <div className="w-8 h-8 flex items-center justify-center rounded-full bg-muted mr-3">
      <Image src={iconPath} alt={`${symbol} icon`} width={20} height={20} />
    </div>
  );
};

const ActionButtons = ({ asset }: { asset: Balances }) => {
  if (asset.type === "fiat") {
    return (
      <div className="flex gap-2">
        <Button variant="outline" size="sm">Depositar</Button>
        <Button variant="outline" size="sm">Retirar</Button>
      </div>
    );
  }
  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm">Comprar</Button>
      <Button variant="outline" size="sm">Vender</Button>
      <Button variant="outline" size="sm">Intercambiar</Button>
    </div>
  );
};

export default function DashboardPage() {
  const totalBalance = mainBalances.reduce((acc, b) => acc + b.amountFiat, 0);

  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Bienvenido de nuevo, {user.name}
          </h1>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Balance Total Estimado
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "USD",
              }).format(totalBalance)}
            </div>
            <p className="text-xs text-muted-foreground pt-1">
              Valor aproximado de todos tus activos en tiempo real.
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button><ArrowDown className="mr-2 h-4 w-4" /> Depositar</Button>
        <Button><ArrowUp className="mr-2 h-4 w-4" /> Retirar</Button>
        <Button variant="secondary"><History className="mr-2 h-4 w-4" /> Ver Historial</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Mis Balances</CardTitle>
          <p className="text-sm text-muted-foreground">
            Gestiona tu portafolio y consulta tus saldos.
          </p>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Activo</TableHead>
                <TableHead>Monto</TableHead>
                <TableHead className="text-right">Valor (USD)</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mainBalances.map((balance) => (
                <TableRow key={balance.id}>
                  <TableCell className="font-medium flex items-center">
                    <CryptoIcon symbol={balance.asset} />
                    <div>
                      <div>{balance.name}</div>
                      <div className="text-muted-foreground text-xs">{balance.asset}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {balance.amountCrypto ? `${balance.amountCrypto.toLocaleString()} ${balance.asset}` : '--'}
                  </TableCell>
                  <TableCell className="text-right">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(balance.amountFiat)}
                  </TableCell>
                  <TableCell className="text-right">
                    <ActionButtons asset={balance} />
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
