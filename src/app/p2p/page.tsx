import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star } from "lucide-react";
import { p2pListings } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { P2PListing } from "@/lib/types";
import { RiskAnalysisDialog } from "@/components/risk-analysis-dialog";

function P2PTableRow({ listing }: { listing: P2PListing }) {
  const userInitials = listing.user.name.split(" ").map((n) => n[0]).join("");

  return (
    <TableRow>
      <TableCell>
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage src={listing.user.avatarUrl} alt={listing.user.name} />
            <AvatarFallback>{userInitials}</AvatarFallback>
          </Avatar>
          <div>
            <div className="font-medium">{listing.user.name}</div>
            <div className="text-sm text-muted-foreground flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
              {listing.user.reputation.toFixed(1)}
              <span className="text-xs text-muted-foreground/80">({listing.user.completedOrders} órdenes)</span>
            </div>
          </div>
        </div>
      </TableCell>
      <TableCell className="font-semibold text-base">
        {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(listing.price)} / {listing.asset}
      </TableCell>
      <TableCell>
        <div>
          <span className="text-muted-foreground">Min: </span>
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(listing.limits.min)}
        </div>
        <div>
          <span className="text-muted-foreground">Max: </span>
          {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(listing.limits.max)}
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-wrap gap-1">
          {listing.paymentMethods.map((method) => (
            <Badge key={method} variant="secondary">{method}</Badge>
          ))}
        </div>
      </TableCell>
      <TableCell className="text-right">
        <RiskAnalysisDialog listing={listing} />
      </TableCell>
    </TableRow>
  );
}

export default function P2PExchangePage() {
  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Intercambio P2P</h1>
        <p className="text-muted-foreground">
          Compra y vende Bitcoin, Ethereum y más criptomonedas directamente a otros usuarios. Rápido, seguro y con las comisiones más bajas.
        </p>
      </div>

      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex flex-col md:flex-row gap-2">
            <Tabs defaultValue="buy">
              <TabsList>
                <TabsTrigger value="buy">Comprar</TabsTrigger>
                <TabsTrigger value="sell">Vender</TabsTrigger>
              </TabsList>
            </Tabs>
            <Select>
              <SelectTrigger className="md:w-[180px]">
                <SelectValue placeholder="Criptomoneda" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas</SelectItem>
                <SelectItem value="btc">BTC</SelectItem>
                <SelectItem value="eth">ETH</SelectItem>
                <SelectItem value="usdt">USDT</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="md:w-[180px]">
                <SelectValue placeholder="Método de Pago" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="transfer">Transferencia Bancaria</SelectItem>
                <SelectItem value="mercadopago">MercadoPago</SelectItem>
                <SelectItem value="cash">Efectivo</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="md:w-[180px]">
                <SelectValue placeholder="Región" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Mi País</SelectItem>
                <SelectItem value="global">Global</SelectItem>
              </SelectContent>
            </Select>
            <Input placeholder="Buscar por monto" className="md:w-[200px]" />
            <Button>Buscar</Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Anuncios Disponibles</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[300px]">Usuario (Reputación)</TableHead>
                <TableHead>Precio por Cripto</TableHead>
                <TableHead>Límites (Mín-Máx)</TableHead>
                <TableHead>Método de Pago</TableHead>
                <TableHead className="text-right">Acción</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {p2pListings.map((listing) => (
                <P2PTableRow key={listing.id} listing={listing} />
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </main>
  );
}
