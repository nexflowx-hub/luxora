'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { FileText, ChevronRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function TermsPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);

  const loc: Record<string, { lastUpdated: string; sections: { title: string; content: string }[] }> = {
    pt: {
      lastUpdated: 'Última atualização: 1 de Janeiro de 2026',
      sections: [
        {
          title: '1. Disposições Gerais',
          content: 'Estes Termos e Condições ("Termos") regulam o acesso e utilização do website e loja online da LUXORA, com sede na Rua Augusta, 123, 1100-053 Lisboa, Portugal, NIPC 516 123 456. Ao aceder ao nosso website ou efetuar uma compra, aceita ficar vinculado a estes Termos. Se não concordar com qualquer parte dos presentes Termos, deverá cessar a utilização do nosso website. A LUXORA reserva-se o direito de modificar estes Termos a qualquer momento, sendo as alterações eficazes imediatamente após a sua publicação no website.',
        },
        {
          title: '2. Conta de Utilizador',
          content: 'Para aceder a determinadas funcionalidades do nosso website, poderá ser necessário criar uma conta. É da sua responsabilidade manter a confidencialidade das suas credenciais de acesso e de todas as atividades realizadas na sua conta. Deverá notificar a LUXORA imediatamente caso tome conhecimento de qualquer utilização não autorizada da sua conta. A LUXORA não será responsável por quaisquer perdas resultantes do uso não autorizado da sua conta. Poderá encerrar a sua conta a qualquer momento, contactando o nosso serviço de apoio ao cliente.',
        },
        {
          title: '3. Produtos',
          content: 'Os produtos apresentados no nosso website estão sujeitos a disponibilidade. As imagens dos produtos são meramente ilustrativas e podem não corresponder exatamente ao produto real. A LUXORA envida todos os esforços para apresentar as características dos produtos de forma precisa, incluindo cores, dimensões e materiais. No entanto, pequenas variações podem ocorrer devido a diferenças na calibração dos monitores ou ao carácter artesanal de determinados produtos. As descrições dos produtos não constituem garantia adicional.',
        },
        {
          title: '4. Preços',
          content: 'Todos os preços apresentados no website incluem IVA à taxa legal em vigor em Portugal e são expressos em Euros (€). A LUXORA reserva-se o direito de alterar os preços a qualquer momento, sem aviso prévio. O preço aplicável será o vigente no momento da confirmação do pedido. Em caso de erro de preçação manifesto, a LUXORA reserva-se o direito de cancelar o pedido e reembolsar o valor pago, informando o cliente da situação.',
        },
        {
          title: '5. Encomendas',
          content: 'Ao efetuar uma encomenda no nosso website, está a fazer uma oferta de compra dos produtos selecionados. A LUXORA reserva-se o direito de aceitar ou recusar qualquer encomenda. A confirmação da encomenda será enviada por email após o processamento. A aceitação da sua encomenda ocorre no momento em que os produtos lhe são enviados. O prazo de entrega estimado é meramente indicativo e pode variar em função da disponibilidade dos produtos e da localização de entrega.',
        },
        {
          title: '6. Pagamento',
          content: 'Aceitamos os seguintes métodos de pagamento: Visa, Mastercard, American Express, PayPal e MB Way. O pagamento é processado de forma segura através dos nossos parceiros de pagamento certificados PCI DSS. O débito na sua conta será efetuado no momento da confirmação da encomenda. Em caso de devolução, o reembolso será processado no mesmo método de pagamento utilizado na compra, dentro de um prazo máximo de 14 dias úteis.',
        },
        {
          title: '7. Envio e Entrega',
          content: 'A LUXORA efetua envios para Portugal Continental, Ilhas (Açores e Madeira), e para a União Europeia. Os custos de envio são calculados com base no destino e peso da encomenda. Envio grátis para encomendas superiores a €50 em Portugal Continental. O prazo de entrega é de 2 a 5 dias úteis para Portugal Continental e de 5 a 10 dias úteis para a União Europeia. A LUXORA não se responsabiliza por atrasos causados por factores alheios à sua vontade, incluindo greves, desastres naturais ou problemas aduaneiros.',
        },
        {
          title: '8. Devoluções e Reembolsos',
          content: 'Nos termos da legislação europeia e portuguesa, dispõe de um prazo de 30 dias após a receção do produto para exercer o direito de livre resolução, sem necessidade de indicar qualquer motivo. Os produtos devolvidos devem estar nas mesmas condições em que os recebeu, na embalagem original e com todas as etiquetas. Para mais detalhes, consulte a nossa Política de Devoluções. O custo de devolução é da responsabilidade do cliente, exceto em caso de produto defeituoso ou incorreto.',
        },
        {
          title: '9. Privacidade e Proteção de Dados',
          content: 'A LUXORA está comprometida com a proteção dos seus dados pessoais, em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD) e a legislação portuguesa de proteção de dados. Para informações detalhadas sobre como recolhemos, utilizamos e protegemos os seus dados pessoais, consulte a nossa Política de Privacidade. Ao utilizar o nosso website, consente com as práticas descritas na nossa Política de Privacidade.',
        },
        {
          title: '10. Limitação de Responsabilidade',
          content: 'Na máxima extensão permitida pela lei aplicável, a LUXORA não será responsável por quaisquer danos indiretos, incidentais, especiais ou consequenciais decorrentes da utilização do nosso website ou dos produtos adquiridos. O valor total da responsabilidade da LUXORA não excederá, em caso algum, o valor pago pelo produto em questão. Esta limitação não se aplica a danos causados por dolo ou negligência grave da LUXORA, nem a danos pessoais.',
        },
        {
          title: '11. Lei Aplicável e Jurisdição',
          content: 'Estes Termos são regidos e interpretados de acordo com as leis da República Portuguesa. Para a resolução de qualquer litígio decorrente destes Termos, as partes elegem o foro da Comarca de Lisboa, com renúncia a qualquer outro. Sem prejuízo do disposto acima, o consumidor poderá recorrer aos mecanismos de resolução alternativa de litígios previstos na lei portuguesa, incluindo o Centro de Arbitragem de Conflitos de Consumo de Lisboa.',
        },
      ],
    },
    en: {
      lastUpdated: 'Last updated: January 1, 2026',
      sections: [
        {
          title: '1. General Provisions',
          content: 'These Terms and Conditions ("Terms") govern access to and use of the LUXORA website and online store, headquartered at Rua Augusta, 123, 1100-053 Lisbon, Portugal, VAT No. 516 123 456. By accessing our website or making a purchase, you agree to be bound by these Terms. If you do not agree with any part of these Terms, you should cease using our website. LUXORA reserves the right to modify these Terms at any time, with changes effective immediately upon publication on the website.',
        },
        {
          title: '2. User Account',
          content: 'To access certain features of our website, you may need to create an account. You are responsible for maintaining the confidentiality of your login credentials and all activities that occur under your account. You must notify LUXORA immediately of any unauthorized use of your account. LUXORA will not be liable for any losses arising from unauthorized use of your account. You may close your account at any time by contacting our customer service.',
        },
        {
          title: '3. Products',
          content: 'Products displayed on our website are subject to availability. Product images are for illustration purposes only and may not exactly match the actual product. LUXORA makes every effort to present product features accurately, including colors, dimensions, and materials. However, minor variations may occur due to differences in monitor calibration or the artisanal nature of certain products. Product descriptions do not constitute an additional warranty.',
        },
        {
          title: '4. Pricing',
          content: 'All prices displayed on the website include VAT at the current legal rate in Portugal and are expressed in Euros (€). LUXORA reserves the right to change prices at any time without prior notice. The applicable price is the one in effect at the time of order confirmation. In the event of a manifest pricing error, LUXORA reserves the right to cancel the order and refund the amount paid, informing the customer of the situation.',
        },
        {
          title: '5. Orders',
          content: 'By placing an order on our website, you are making an offer to purchase the selected products. LUXORA reserves the right to accept or decline any order. Order confirmation will be sent by email after processing. Acceptance of your order occurs when the products are dispatched to you. The estimated delivery time is indicative only and may vary depending on product availability and delivery location.',
        },
        {
          title: '6. Payment',
          content: 'We accept the following payment methods: Visa, Mastercard, American Express, PayPal, and MB Way. Payment is processed securely through our PCI DSS-certified payment partners. Your account will be charged at the time of order confirmation. In case of a return, the refund will be processed to the same payment method used for the purchase, within a maximum of 14 business days.',
        },
        {
          title: '7. Shipping and Delivery',
          content: 'LUXORA ships to Mainland Portugal, Islands (Azores and Madeira), and the European Union. Shipping costs are calculated based on destination and order weight. Free shipping for orders over €50 in Mainland Portugal. Delivery time is 2 to 5 business days for Mainland Portugal and 5 to 10 business days for the European Union. LUXORA is not responsible for delays caused by factors beyond its control, including strikes, natural disasters, or customs issues.',
        },
        {
          title: '8. Returns and Refunds',
          content: 'Under European and Portuguese legislation, you have a period of 30 days after receiving the product to exercise your right of free cancellation, without needing to provide any reason. Returned products must be in the same condition as received, in original packaging and with all tags. For more details, please refer to our Returns Policy. The cost of return is the customer\'s responsibility, except in the case of a defective or incorrect product.',
        },
        {
          title: '9. Privacy and Data Protection',
          content: 'LUXORA is committed to protecting your personal data in accordance with the General Data Protection Regulation (GDPR) and Portuguese data protection legislation. For detailed information on how we collect, use, and protect your personal data, please refer to our Privacy Policy. By using our website, you consent to the practices described in our Privacy Policy.',
        },
        {
          title: '10. Limitation of Liability',
          content: 'To the maximum extent permitted by applicable law, LUXORA shall not be liable for any indirect, incidental, special, or consequential damages arising from the use of our website or purchased products. LUXORA\'s total liability shall not, in any case, exceed the amount paid for the product in question. This limitation does not apply to damages caused by LUXORA\'s willful misconduct or gross negligence, or to personal injury.',
        },
        {
          title: '11. Governing Law and Jurisdiction',
          content: 'These Terms are governed by and construed in accordance with the laws of the Portuguese Republic. For the resolution of any dispute arising from these Terms, the parties submit to the jurisdiction of the courts of Lisbon, waiving any other. Without prejudice to the above, the consumer may resort to alternative dispute resolution mechanisms provided for in Portuguese law, including the Lisbon Consumer Dispute Arbitration Centre.',
        },
      ],
    },
    es: {
      lastUpdated: 'Última actualización: 1 de Enero de 2026',
      sections: [
        {
          title: '1. Disposiciones Generales',
          content: 'Estos Términos y Condiciones ("Términos") regulan el acceso y uso del sitio web y tienda online de LUXORA, con sede en Rua Augusta, 123, 1100-053 Lisboa, Portugal, NIF 516 123 456. Al acceder a nuestro sitio web o realizar una compra, acepta quedar vinculado por estos Términos. Si no está de acuerdo con alguna parte de los presentes Términos, debe cesar el uso de nuestro sitio web. LUXORA se reserva el derecho de modificar estos Términos en cualquier momento, siendo los cambios efectivos inmediatamente después de su publicación en el sitio web.',
        },
        {
          title: '2. Cuenta de Usuario',
          content: 'Para acceder a determinadas funcionalidades de nuestro sitio web, puede ser necesario crear una cuenta. Usted es responsable de mantener la confidencialidad de sus credenciales de acceso y de todas las actividades realizadas en su cuenta. Debe notificar a LUXORA inmediatamente si tiene conocimiento de cualquier uso no autorizado de su cuenta. LUXORA no será responsable de las pérdidas derivadas del uso no autorizado de su cuenta. Puede cerrar su cuenta en cualquier momento contactando con nuestro servicio de atención al cliente.',
        },
        {
          title: '3. Productos',
          content: 'Los productos presentados en nuestro sitio web están sujetos a disponibilidad. Las imágenes de los productos son meramente ilustrativas y pueden no corresponder exactamente al producto real. LUXORA realiza todos los esfuerzos para presentar las características de los productos de forma precisa. Sin embargo, pequeñas variaciones pueden ocurrir debido a diferencias en la calibración de los monitores o al carácter artesanal de determinados productos.',
        },
        {
          title: '4. Precios',
          content: 'Todos los precios presentados en el sitio web incluyen IVA a la tasa legal vigente en Portugal y se expresan en Euros (€). LUXORA se reserva el derecho de cambiar los precios en cualquier momento sin previo aviso. El precio aplicable será el vigente en el momento de la confirmación del pedido. En caso de error manifiesto de precio, LUXORA se reserva el derecho de cancelar el pedido y reembolsar el importe pagado.',
        },
        {
          title: '5. Pedidos',
          content: 'Al realizar un pedido en nuestro sitio web, usted está haciendo una oferta de compra de los productos seleccionados. LUXORA se reserva el derecho de aceptar o rechazar cualquier pedido. La confirmación del pedido se enviará por correo electrónico tras el procesamiento. La aceptación de su pedido se produce en el momento en que los productos le son enviados.',
        },
        {
          title: '6. Pago',
          content: 'Aceptamos los siguientes métodos de pago: Visa, Mastercard, American Express, PayPal y MB Way. El pago se procesa de forma segura a través de nuestros socios de pago certificados PCI DSS. El cargo en su cuenta se realizará en el momento de la confirmación del pedido. En caso de devolución, el reembolso se procesará al mismo método de pago utilizado en la compra, dentro de un plazo máximo de 14 días hábiles.',
        },
        {
          title: '7. Envío y Entrega',
          content: 'LUXORA realiza envíos a Portugal Continental, Islas (Azores y Madeira), y a la Unión Europea. Los costes de envío se calculan en función del destino y peso del pedido. Envío gratuito para pedidos superiores a €50 en Portugal Continental. El plazo de entrega es de 2 a 5 días hábiles para Portugal Continental y de 5 a 10 días hábiles para la Unión Europea.',
        },
        {
          title: '8. Devoluciones y Reembolsos',
          content: 'De conformidad con la legislación europea y portuguesa, dispone de un plazo de 30 días tras la recepción del producto para ejercer el derecho de libre resolución, sin necesidad de indicar motivo alguno. Los productos devueltos deben estar en las mismas condiciones en que los recibió, en el embalaje original y con todas las etiquetas.',
        },
        {
          title: '9. Privacidad y Protección de Datos',
          content: 'LUXORA está comprometida con la protección de sus datos personales, de conformidad con el Reglamento General de Protección de Datos (RGPD) y la legislación portuguesa de protección de datos. Para información detallada sobre cómo recopilamos, utilizamos y protegemos sus datos personales, consulte nuestra Política de Privacidad.',
        },
        {
          title: '10. Limitación de Responsabilidad',
          content: 'En la máxima extensión permitida por la ley aplicable, LUXORA no será responsable de cualesquier daños indirectos, incidentales, especiales o consecuentes derivados del uso de nuestro sitio web o de los productos adquiridos. El valor total de la responsabilidad de LUXORA no excederá, en ningún caso, el valor pagado por el producto en cuestión.',
        },
        {
          title: '11. Ley Aplicable y Jurisdicción',
          content: 'Estos Términos se rigen e interpretan de acuerdo con las leyes de la República Portuguesa. Para la resolución de cualquier litigio derivado de estos Términos, las partes se someten a los tribunales de Lisboa, con renuncia a cualquier otro.',
        },
      ],
    },
    fr: {
      lastUpdated: 'Dernière mise à jour : 1er Janvier 2026',
      sections: [
        {
          title: '1. Dispositions Générales',
          content: 'Les présentes Conditions Générales ("Conditions") régissent l\'accès et l\'utilisation du site web et de la boutique en ligne LUXORA, dont le siège social est situé Rua Augusta, 123, 1100-053 Lisbonne, Portugal, NIF 516 123 456. En accédant à notre site web ou en effectuant un achat, vous acceptez d\'être lié par ces Conditions. Si vous n\'êtes pas d\'accord avec une partie de ces Conditions, vous devez cesser d\'utiliser notre site web. LUXORA se réserve le droit de modifier ces Conditions à tout moment, les modifications prenant effet immédiatement après leur publication sur le site web.',
        },
        {
          title: '2. Compte Utilisateur',
          content: 'Pour accéder à certaines fonctionnalités de notre site web, vous devrez peut-être créer un compte. Vous êtes responsable de la confidentialité de vos identifiants de connexion et de toutes les activités effectuées sous votre compte. Vous devez notifier LUXORA immédiatement de toute utilisation non autorisée de votre compte. LUXORA ne sera pas responsable des pertes découlant de l\'utilisation non autorisée de votre compte.',
        },
        {
          title: '3. Produits',
          content: 'Les produits présentés sur notre site web sont soumis à disponibilité. Les images des produits sont fournies à titre illustratif uniquement et peuvent ne pas correspondre exactement au produit réel. LUXORA s\'efforce de présenter les caractéristiques des produits de manière précise. Cependant, des variations mineures peuvent survenir en raison des différences d\'étalonnage des moniteurs ou du caractère artisanal de certains produits.',
        },
        {
          title: '4. Prix',
          content: 'Tous les prix affichés sur le site web incluent la TVA au taux légal en vigueur au Portugal et sont exprimés en Euros (€). LUXORA se réserve le droit de modifier les prix à tout moment sans préavis. Le prix applicable est celui en vigueur au moment de la confirmation de la commande. En cas d\'erreur de tarification manifeste, LUXORA se réserve le droit d\'annuler la commande et de rembourser le montant payé.',
        },
        {
          title: '5. Commandes',
          content: 'En passant une commande sur notre site web, vous faites une offre d\'achat des produits sélectionnés. LUXORA se réserve le droit d\'accepter ou de refuser toute commande. La confirmation de commande sera envoyée par e-mail après le traitement. L\'acceptation de votre commande intervient au moment de l\'expédition des produits.',
        },
        {
          title: '6. Paiement',
          content: 'Nous acceptons les moyens de paiement suivants : Visa, Mastercard, American Express, PayPal et MB Way. Le paiement est traité de manière sécurisée par nos partenaires de paiement certifiés PCI DSS. Votre compte sera débité au moment de la confirmation de la commande. En cas de retour, le remboursement sera effectué sur le même moyen de paiement utilisé pour l\'achat, dans un délai maximum de 14 jours ouvrables.',
        },
        {
          title: '7. Livraison',
          content: 'LUXORA expédie au Portugal Continental, aux Îles (Açores et Madère), et à l\'Union Européenne. Les frais de livraison sont calculés en fonction de la destination et du poids de la commande. Livraison gratuite pour les commandes supérieures à 50 € au Portugal Continental. Le délai de livraison est de 2 à 5 jours ouvrables pour le Portugal Continental et de 5 à 10 jours ouvrables pour l\'Union Européenne.',
        },
        {
          title: '8. Retours et Remboursements',
          content: 'Conformément à la législation européenne et portugaise, vous disposez d\'un délai de 30 jours après la réception du produit pour exercer votre droit de rétractation, sans avoir à indiquer de motif. Les produits retournés doivent être dans le même état que celui dans lequel vous les avez reçus, dans leur emballage d\'origine et avec toutes les étiquettes.',
        },
        {
          title: '9. Confidentialité et Protection des Données',
          content: 'LUXORA s\'engage à protéger vos données personnelles conformément au Règlement Général sur la Protection des Données (RGPD) et à la législation portugaise de protection des données. Pour des informations détaillées sur la façon dont nous collectons, utilisons et protégeons vos données personnelles, veuillez consulter notre Politique de Confidentialité.',
        },
        {
          title: '10. Limitation de Responsabilité',
          content: 'Dans la mesure maximale permise par la loi applicable, LUXORA ne sera pas responsable des dommages indirects, accessoires, spéciaux ou consécutifs découlant de l\'utilisation de notre site web ou des produits achetés. Le montant total de la responsabilité de LUXORA ne dépassera en aucun cas le montant payé pour le produit en question.',
        },
        {
          title: '11. Loi Applicable et Juridiction',
          content: 'Ces Conditions sont régies et interprétées conformément aux lois de la République Portugaise. Pour la résolution de tout litige découlant de ces Conditions, les parties se soumettent à la juridiction des tribunaux de Lisbonne, renonçant à toute autre.',
        },
      ],
    },
  };

  const l = loc[language] ?? loc.pt;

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
          <span className="text-foreground font-medium">{t('termsTitle')}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <FileText className="h-12 w-12 mx-auto mb-4 text-stone-300" />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t('termsTitle')}</h1>
            <p className="text-stone-400 text-sm">{l.lastUpdated}</p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="prose max-w-none">
            {l.sections.map((section, idx) => (
              <div key={idx}>
                <h2 className="text-xl md:text-2xl font-bold mt-8 mb-4 first:mt-0">{section.title}</h2>
                <p className="text-muted-foreground leading-relaxed text-base">{section.content}</p>
                {idx < l.sections.length - 1 && <Separator className="mt-8" />}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
