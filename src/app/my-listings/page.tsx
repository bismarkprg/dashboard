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
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { myPublications } from "@/lib/data";

export default function MyListingsPage() {
  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
      <div className="grid gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Crear Nueva Publicación</CardTitle>
              <p className="text-muted-foreground">
                Define tus propias condiciones y publica tu anuncio en el mercado P2P.
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quiero</label>
                <Tabs defaultValue="sell">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="sell">Vender mis cripto</TabsTrigger>
                    <TabsTrigger value="buy">Comprar cripto</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Criptomoneda</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecciona una criptomoneda" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="btc">BTC</SelectItem>
                    <SelectItem value="eth">ETH</SelectItem>
                    <SelectItem value="usdt">USDT</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Tipo de Precio</label>
                <Tabs defaultValue="fixed">
                  <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="fixed">Fijo</TabsTrigger>
                    <TabsTrigger value="variable">Variable (Ej: Mercado - 2%)</TabsTrigger>
                  </TabsList>
                </Tabs>
                <Input placeholder="Precio a establecer" type="number" />
              </div>

              <div className="space-y-2">
                 <label className="text-sm font-medium">Métodos de Pago Aceptados</label>
                 <Input placeholder="Ej: Transferencia, MercadoPago" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Límite Mínimo</label>
                    <Input placeholder="Mínimo por transacción" type="number" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-sm font-medium">Límite Máximo</label>
                    <Input placeholder="Máximo por transacción" type="number" />
                 </div>
              </div>

               <div className="space-y-2">
                 <label className="text-sm font-medium">Términos y Condiciones (Opcional)</label>
                 <Textarea placeholder="Ej: Solo usuarios verificados. No acepto capturas de pantalla..." />
              </div>

              <Button className="w-full bg-accent text-accent-foreground hover:bg-accent/90">Publicar Anuncio</Button>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Mis Publicaciones Activas</CardTitle>
              <p className="text-muted-foreground">
                Administra, pausa o edita tus anuncios.
              </p>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Activo</TableHead>
                    <TableHead>Precio</TableHead>
                    <TableHead>Límites</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead className="text-right">Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {myPublications.map((pub) => (
                    <TableRow key={pub.id}>
                      <TableCell>{pub.type}</TableCell>
                      <TableCell>{pub.asset}</TableCell>
                      <TableCell>{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(pub.price)}</TableCell>
                      <TableCell>{pub.limits}</TableCell>
                      <TableCell>
                        <Badge variant={pub.status === 'Activa' ? 'default' : 'secondary'} className={pub.status === 'Activa' ? 'bg-accent text-accent-foreground' : ''}>{pub.status}</Badge>
                      </TableCell>
                      <TableCell className="text-right flex gap-1 justify-end">
                        <Button variant="ghost" size="icon" className="h-7 w-7">✏️</Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7">⏸️</Button>
                         <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive">🗑️</Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
