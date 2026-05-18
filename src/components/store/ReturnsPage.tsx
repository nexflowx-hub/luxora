'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  RotateCcw,
  PackageCheck,
  Truck,
  CreditCard,
  AlertTriangle,
  ArrowLeftRight,
  Mail,
  Phone,
  Clock,
  ChevronRight,
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function ReturnsPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);

  const loc: Record<string, Record<string, string>> = {
    pt: {
      heroTitle: 'Política de Devoluções',
      heroDesc: 'A sua satisfação é a nossa prioridade. Devolvemos ou trocamos qualquer produto dentro de 30 dias.',
      returnWindowTitle: 'Prazo de Devolução',
      returnWindowText: 'Nos termos da legislação europeia e portuguesa, dispõe de um prazo de 30 dias após a receção do produto para exercer o direito de livre resolução, sem necessidade de indicar qualquer motivo. Os 30 dias contam-se a partir da data de receção da encomenda.',
      processTitle: 'Processo de Devolução',
      step1: '1. Contacte-nos através de hello@luxora.pt ou do formulário de contacto para iniciar o processo de devolução.',
      step2: '2. Receberá um número de autorização de devolução (RMA) e as instruções de envio por email.',
      step3: '3. Embale o produto na embalagem original com todas as etiquetas e acessórios.',
      step4: '4. Envie o produto para a morada indicada. O custo de envio de devolução é da responsabilidade do cliente, exceto em caso de produto defeituoso.',
      step5: '5. Após receção e inspeção do produto, o reembolso será processado num prazo máximo de 14 dias úteis.',
      refundTitle: 'Métodos de Reembolso',
      refundOriginal: 'Reembolso para o método de pagamento original (cartão, PayPal, MB Way) — até 14 dias úteis.',
      refundStore: 'Crédito na loja LUXORA — processado em até 48 horas, válido por 12 meses.',
      refundExchange: 'Troca por outro produto — sem custos adicionais de envio na primeira troca.',
      nonReturnableTitle: 'Artigos Não Devolvíveis',
      nonReturn1: 'Produtos personalizados ou gravados',
      nonReturn2: 'Produtos de higiene e cosmética abertos',
      nonReturn3: 'Jóias com sinais de uso ou danificadas',
      nonReturn4: 'Produtos vendidos como "última oportunidade" ou em liquidação final',
      exchangeTitle: 'Política de Troca',
      exchangeText: 'Pode solicitar a troca de um produto por outro de tamanho, cor ou modelo diferente, desde que o produto original esteja nas mesmas condições de receção. A primeira troca tem envio grátis. Trocas adicionais terão custos de envio associados. Para trocas, contacte-nos em hello@luxora.pt.',
      conditionTitle: 'Condições de Devolução',
      condition1: 'O produto deve estar nas mesmas condições em que foi recebido',
      condition2: 'Na embalagem original, com todas as etiquetas e acessórios',
      condition3: 'Não deve apresentar sinais de uso, lavagem ou danificação',
      condition4: 'O número RMA deve estar visível na embalagem de envio',
      contactTitle: 'Contacto para Devoluções',
      contactEmail: 'hello@luxora.pt',
      contactPhone: '+351 21 123 4567',
      contactHours: 'Seg-Sex: 9h-18h',
    },
    en: {
      heroTitle: 'Returns & Refunds Policy',
      heroDesc: 'Your satisfaction is our priority. Return or exchange any product within 30 days.',
      returnWindowTitle: 'Return Window',
      returnWindowText: 'Under European and Portuguese legislation, you have a period of 30 days after receiving the product to exercise your right of free cancellation, without needing to provide any reason. The 30-day period starts from the date you receive your order.',
      processTitle: 'Return Process',
      step1: '1. Contact us at hello@luxora.pt or through our contact form to initiate the return process.',
      step2: '2. You will receive a Return Merchandise Authorization (RMA) number and shipping instructions by email.',
      step3: '3. Pack the product in its original packaging with all tags and accessories.',
      step4: '4. Ship the product to the provided address. Return shipping costs are the customer\'s responsibility, except for defective products.',
      step5: '5. Upon receipt and inspection of the product, the refund will be processed within a maximum of 14 business days.',
      refundTitle: 'Refund Methods',
      refundOriginal: 'Refund to the original payment method (card, PayPal, MB Way) — up to 14 business days.',
      refundStore: 'LUXORA store credit — processed within 48 hours, valid for 12 months.',
      refundExchange: 'Exchange for another product — no additional shipping costs on the first exchange.',
      nonReturnableTitle: 'Non-Returnable Items',
      nonReturn1: 'Customized or engraved products',
      nonReturn2: 'Opened hygiene and cosmetic products',
      nonReturn3: 'Jewelry showing signs of wear or damage',
      nonReturn4: 'Products sold as "last chance" or final sale',
      exchangeTitle: 'Exchange Policy',
      exchangeText: 'You may request to exchange a product for a different size, color, or model, as long as the original product is in the same condition as received. The first exchange has free shipping. Additional exchanges will incur shipping costs. For exchanges, contact us at hello@luxora.pt.',
      conditionTitle: 'Return Conditions',
      condition1: 'The product must be in the same condition as received',
      condition2: 'In original packaging, with all tags and accessories',
      condition3: 'Must not show signs of use, washing, or damage',
      condition4: 'The RMA number must be visible on the shipping package',
      contactTitle: 'Returns Contact',
      contactEmail: 'hello@luxora.pt',
      contactPhone: '+351 21 123 4567',
      contactHours: 'Mon-Fri: 9AM-6PM',
    },
    es: {
      heroTitle: 'Política de Devoluciones',
      heroDesc: 'Su satisfacción es nuestra prioridad. Devuelva o cambie cualquier producto en 30 días.',
      returnWindowTitle: 'Plazo de Devolución',
      returnWindowText: 'De conformidad con la legislación europea y portuguesa, dispone de un plazo de 30 días tras la recepción del producto para ejercer el derecho de libre resolución, sin necesidad de indicar motivo alguno. Los 30 días cuentan desde la fecha de recepción del pedido.',
      processTitle: 'Proceso de Devolución',
      step1: '1. Contáctenos en hello@luxora.pt o a través de nuestro formulario de contacto para iniciar el proceso de devolución.',
      step2: '2. Recibirá un número de autorización de devolución (RMA) y las instrucciones de envío por correo electrónico.',
      step3: '3. Embale el producto en su embalaje original con todas las etiquetas y accesorios.',
      step4: '4. Envíe el producto a la dirección indicada. Los costes de envío de devolución son responsabilidad del cliente, excepto en caso de producto defectuoso.',
      step5: '5. Tras la recepción e inspección del producto, el reembolso se procesará en un plazo máximo de 14 días hábiles.',
      refundTitle: 'Métodos de Reembolso',
      refundOriginal: 'Reembolso al método de pago original (tarjeta, PayPal, MB Way) — hasta 14 días hábiles.',
      refundStore: 'Crédito en tienda LUXORA — procesado en 48 horas, válido por 12 meses.',
      refundExchange: 'Cambio por otro producto — sin costes adicionales de envío en el primer cambio.',
      nonReturnableTitle: 'Artículos No Devolvibles',
      nonReturn1: 'Productos personalizados o grabados',
      nonReturn2: 'Productos de higiene y cosmética abiertos',
      nonReturn3: 'Joyería con signos de uso o dañada',
      nonReturn4: 'Productos vendidos como "última oportunidad" o liquidación final',
      exchangeTitle: 'Política de Cambio',
      exchangeText: 'Puede solicitar el cambio de un producto por otro de talla, color o modelo diferente, siempre que el producto original esté en las mismas condiciones de recepción. El primer cambio tiene envío gratuito. Cambios adicionales tendrán costes de envío asociados.',
      conditionTitle: 'Condiciones de Devolución',
      condition1: 'El producto debe estar en las mismas condiciones en que se recibió',
      condition2: 'En el embalaje original, con todas las etiquetas y accesorios',
      condition3: 'No debe presentar signos de uso, lavado o daños',
      condition4: 'El número RMA debe ser visible en el paquete de envío',
      contactTitle: 'Contacto para Devoluciones',
      contactEmail: 'hello@luxora.pt',
      contactPhone: '+351 21 123 4567',
      contactHours: 'Lun-Vie: 9h-18h',
    },
    fr: {
      heroTitle: 'Politique de Retours et Remboursements',
      heroDesc: 'Votre satisfaction est notre priorité. Retournez ou échangez tout produit sous 30 jours.',
      returnWindowTitle: 'Délai de Retour',
      returnWindowText: 'Conformément à la législation européenne et portugaise, vous disposez d\'un délai de 30 jours après la réception du produit pour exercer votre droit de rétractation, sans avoir à indiquer de motif. Le délai de 30 jours court à compter de la date de réception de votre commande.',
      processTitle: 'Processus de Retour',
      step1: '1. Contactez-nous à hello@luxora.pt ou via notre formulaire de contact pour initier le processus de retour.',
      step2: '2. Vous recevrez un numéro d\'autorisation de retour (RMA) et les instructions d\'expédition par e-mail.',
      step3: '3. Emballez le produit dans son emballage d\'origine avec toutes les étiquettes et accessoires.',
      step4: '4. Expédiez le produit à l\'adresse indiquée. Les frais de retour sont à la charge du client, sauf en cas de produit défectueux.',
      step5: '5. Après réception et inspection du produit, le remboursement sera traité dans un délai maximum de 14 jours ouvrables.',
      refundTitle: 'Méthodes de Remboursement',
      refundOriginal: 'Remboursement sur le moyen de paiement d\'origine (carte, PayPal, MB Way) — jusqu\'à 14 jours ouvrables.',
      refundStore: 'Crédit en boutique LUXORA — traité sous 48 heures, valable 12 mois.',
      refundExchange: 'Échange contre un autre produit — sans frais de livraison supplémentaires pour le premier échange.',
      nonReturnableTitle: 'Articles Non Retournables',
      nonReturn1: 'Produits personnalisés ou gravés',
      nonReturn2: 'Produits d\'hygiène et cosmétiques ouverts',
      nonReturn3: 'Bijoux présentant des signes d\'usure ou d\'endommagement',
      nonReturn4: 'Produits vendus en "dernière chance" ou vente finale',
      exchangeTitle: 'Politique d\'Échange',
      exchangeText: 'Vous pouvez demander l\'échange d\'un produit contre un autre de taille, couleur ou modèle différent, à condition que le produit original soit dans le même état que lors de la réception. Le premier échange est gratuit de livraison. Les échanges supplémentaires entraîneront des frais de livraison.',
      conditionTitle: 'Conditions de Retour',
      condition1: 'Le produit doit être dans le même état que lors de la réception',
      condition2: 'Dans l\'emballage d\'origine, avec toutes les étiquettes et accessoires',
      condition3: 'Ne doit pas présenter de signes d\'utilisation, de lavage ou d\'endommagement',
      condition4: 'Le numéro RMA doit être visible sur le colis d\'expédition',
      contactTitle: 'Contact pour les Retours',
      contactEmail: 'hello@luxora.pt',
      contactPhone: '+351 21 123 4567',
      contactHours: 'Lun-Ven : 9h-18h',
    },
  };

  const l = loc[language] ?? loc.pt;

  const steps = [
    { icon: Mail, text: l.step1 },
    { icon: PackageCheck, text: l.step2 },
    { icon: RotateCcw, text: l.step3 },
    { icon: Truck, text: l.step4 },
    { icon: CreditCard, text: l.step5 },
  ];

  const refundMethods = [
    { icon: CreditCard, title: l.refundOriginal },
    { icon: PackageCheck, title: l.refundStore },
    { icon: ArrowLeftRight, title: l.refundExchange },
  ];

  const nonReturnable = [l.nonReturn1, l.nonReturn2, l.nonReturn3, l.nonReturn4];
  const conditions = [l.condition1, l.condition2, l.condition3, l.condition4];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="max-w-5xl mx-auto px-4 pt-6 pb-2">
        <nav className="flex items-center gap-2 text-sm text-muted-foreground">
          <button
            onClick={() => navigateTo({ page: 'home' })}
            className="hover:text-foreground transition-colors"
          >
            {t('home')}
          </button>
          <ChevronRight className="h-3 w-3" />
          <span className="text-foreground font-medium">{t('returnsTitle')}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <RotateCcw className="h-12 w-12 mx-auto mb-4 text-stone-300" />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{l.heroTitle}</h1>
            <p className="text-stone-300 text-lg max-w-2xl mx-auto">{l.heroDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* Return Window */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{l.returnWindowTitle}</h2>
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary font-semibold text-2xl rounded-lg px-6 py-3 mb-6">
              30 {language === 'en' ? 'Days' : language === 'es' ? 'Días' : language === 'fr' ? 'Jours' : 'Dias'}
            </div>
            <p className="text-muted-foreground text-lg leading-relaxed">{l.returnWindowText}</p>
          </motion.div>
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* Return Process */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold">{l.processTitle}</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="space-y-4 max-w-3xl mx-auto"
          >
            {steps.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div key={idx} variants={fadeIn}>
                  <Card className="hover:shadow-md transition-shadow">
                    <CardContent className="p-5 flex items-start gap-4">
                      <div className="rounded-full bg-primary/10 p-3 shrink-0">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <p className="text-muted-foreground leading-relaxed pt-1">{step.text}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* Refund Methods */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold">{l.refundTitle}</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid sm:grid-cols-3 gap-6"
          >
            {refundMethods.map((method, idx) => {
              const Icon = method.icon;
              return (
                <motion.div key={idx} variants={fadeIn}>
                  <Card className="h-full text-center hover:shadow-md transition-shadow">
                    <CardContent className="p-6 flex flex-col items-center gap-3">
                      <div className="rounded-full bg-primary/10 p-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">{method.title}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Non-Returnable + Conditions */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 grid md:grid-cols-2 gap-8">
          <motion.div {...fadeIn}>
            <Card className="h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <AlertTriangle className="h-6 w-6 text-amber-500" />
                  <h3 className="text-xl font-bold">{l.nonReturnableTitle}</h3>
                </div>
                <ul className="space-y-3">
                  {nonReturnable.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-amber-500 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
            <Card className="h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <PackageCheck className="h-6 w-6 text-primary" />
                  <h3 className="text-xl font-bold">{l.conditionTitle}</h3>
                </div>
                <ul className="space-y-3">
                  {conditions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-muted-foreground">
                      <span className="text-primary mt-1">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* Exchange Policy */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">{l.exchangeTitle}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">{l.exchangeText}</p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 md:py-16 bg-muted/30">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-6">{l.contactTitle}</h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-muted-foreground">
              <a href="mailto:hello@luxora.pt" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
                {l.contactEmail}
              </a>
              <a href="tel:+351211234567" className="flex items-center gap-2 hover:text-primary transition-colors">
                <Phone className="h-5 w-5" />
                {l.contactPhone}
              </a>
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {l.contactHours}
              </span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
