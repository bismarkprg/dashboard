import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const faqItems = [
    {
        value: "item-1",
        trigger: "¿Cómo funciona el Intercambio P2P?",
        content: "El intercambio P2P te conecta directamente con otros usuarios. Nosotros actuamos como depósito de garantía (escrow): retenemos las criptomonedas del vendedor hasta que el comprador confirme el pago. Esto asegura que ambas partes estén protegidas."
    },
    {
        value: "item-2",
        trigger: "Consejos Clave para Vender de Forma Segura",
        content: "1. NUNCA liberes las criptomonedas antes de verificar que has recibido el pago completo en tu cuenta bancaria. 2. Revisa la reputación del comprador (estrellas y número de órdenes). 3. Comunícate siempre a través del chat de la orden. 4. Desconfía de capturas de pantalla, verifica el saldo tú mismo."
    },
    {
        value: "item-3",
        trigger: "Consejos Clave para Comprar de Forma Segura",
        content: "1. Revisa la reputación del vendedor. 2. Realiza el pago exacto y dentro del tiempo límite. 3. Sube el comprobante de pago al chat. 4. Nunca incluyas palabras como 'cripto', 'BTC' o 'compra' en el concepto de la transferencia bancaria."
    },
    {
        value: "item-4",
        trigger: "¿Qué es la reputación (1-5 estrellas)?",
        content: "La reputación es el promedio de las calificaciones que otros usuarios te han dado. Se basa en la velocidad de pago, la buena comunicación y la tasa de éxito de tus órdenes. Una buena reputación es clave para generar confianza."
    },
    {
        value: "item-5",
        trigger: "¿Qué hacer si tengo un problema con una orden?",
        content: "Si el tiempo expiró y no recibiste el pago, o si pagaste y el vendedor no libera, puedes 'Apelar' la orden. Nuestro equipo de soporte revisará las pruebas (comprobantes, chat) y adjudicará los fondos a la parte correcta."
    }
]

export default function InfoPage() {
  return (
    <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Centro de Información y Consejos</h1>
        <p className="text-muted-foreground">
          Tu seguridad es nuestra prioridad. Aprende a operar de forma eficiente y segura en nuestra plataforma.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Preguntas Frecuentes</CardTitle>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map(item => (
                <AccordionItem value={item.value} key={item.value}>
                    <AccordionTrigger className="text-left">{item.trigger}</AccordionTrigger>
                    <AccordionContent>
                        {item.content}
                    </AccordionContent>
                </AccordionItem>
            ))}
          </Accordion>
        </CardContent>
      </Card>
    </main>
  );
}
