'use client';

import { useState, useMemo } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  HelpCircle,
  Search,
  Package,
  Truck,
  RotateCcw,
  ShoppingBag,
  CreditCard,
  Mail,
  MessageCircle,
  ChevronRight,
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  id: string;
  icon: React.ElementType;
  items: FAQItem[];
}

type FAQData = Record<string, { categoryName: string; items: FAQCategory[]; searchPlaceholder: string; contactTitle: string; contactDesc: string; contactButton: string; noResults: string }>;

export default function FAQPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const faqData: FAQData = {
    pt: {
      categoryName: 'Categorias',
      searchPlaceholder: 'Pesquisar perguntas frequentes...',
      contactTitle: 'Ainda tem questões?',
      contactDesc: 'A nossa equipa de apoio está disponível para ajudar com qualquer questão que não tenha encontrado resposta acima.',
      contactButton: 'Contacte-nos',
      noResults: 'Nenhuma pergunta encontrada para a sua pesquisa.',
      items: [
        {
          id: 'orders',
          icon: Package,
          items: [
            {
              question: 'Como posso acompanhar a minha encomenda?',
              answer: 'Após o envio da sua encomenda, receberá um email com o número de rastreamento e um link para acompanhar a entrega em tempo real. Também pode consultar o estado da sua encomenda na secção "Minha Conta" do nosso website.',
            },
            {
              question: 'Posso alterar ou cancelar a minha encomenda?',
              answer: 'Pode alterar ou cancelar a sua encomenda no prazo de 2 horas após a sua realização, contactando o nosso serviço de apoio ao cliente. Após este prazo, a encomenda já terá entrado em processo de preparação e poderá não ser possível a sua alteração.',
            },
            {
              question: 'Quanto tempo demora o processamento da encomenda?',
              answer: 'As encomendas são processadas num prazo de 1 a 2 dias úteis. Após o processamento, receberá uma notificação por email com os dados de envio e rastreamento.',
            },
            {
              question: 'Recebo uma confirmação da minha encomenda?',
              answer: 'Sim, imediatamente após realizar a sua encomenda, receberá um email de confirmação com os detalhes do pedido. Se não receber este email, verifique a sua pasta de spam ou contacte o nosso serviço de apoio.',
            },
          ],
        },
        {
          id: 'shipping',
          icon: Truck,
          items: [
            {
              question: 'Quais são os custos de envio?',
              answer: 'O envio é gratuito para encomendas superiores a €50 em Portugal Continental. Para encomendas inferiores a €50, o custo de envio é de €4,95. Para as Ilhas (Açores e Madeira) e União Europeia, os custos variam entre €6,95 e €12,95 consoante o destino.',
            },
            {
              question: 'Quanto tempo demora a entrega?',
              answer: 'Portugal Continental: 2 a 5 dias úteis. Ilhas (Açores e Madeira): 5 a 8 dias úteis. União Europeia: 5 a 10 dias úteis. Estes prazos são indicativos e podem variar em períodos de grande procura.',
            },
            {
              question: 'Fazem entregas fora da União Europeia?',
              answer: 'Atualmente, realizamos entregas apenas em Portugal e na União Europeia. Estamos a trabalhar para expandir as nossas opções de envio para outros destinos no futuro.',
            },
            {
              question: 'O que acontece se não estiver em casa na altura da entrega?',
              answer: 'Se não estiver em casa, a transportadora deixará um aviso com instruções para reagendar a entrega ou levantar a encomenda no ponto de recolha mais próximo. A encomenda ficará disponível durante 5 dias úteis.',
            },
          ],
        },
        {
          id: 'returns',
          icon: RotateCcw,
          items: [
            {
              question: 'Qual é o prazo de devolução?',
              answer: 'Disponha de um prazo de 30 dias após a receção do produto para efetuar uma devolução, nos termos da legislação europeia e portuguesa. Os produtos devem estar nas mesmas condições em que foram recebidos, na embalagem original e com todas as etiquetas.',
            },
            {
              question: 'Como posso devolver um produto?',
              answer: 'Para iniciar uma devolução, contacte-nos em hello@luxora.pt. Receberá um número de autorização de devolução (RMA) e as instruções de envio. Após a receção e inspeção do produto, o reembolso será processado num prazo máximo de 14 dias úteis.',
            },
            {
              question: 'Quem paga os custos de devolução?',
              answer: 'Os custos de envio de devolução são da responsabilidade do cliente, exceto em caso de produto defeituoso ou incorreto. Nesses casos, a LUXORA custeia os custos de devolução.',
            },
            {
              question: 'Posso trocar um produto em vez de o devolver?',
              answer: 'Sim, pode solicitar a troca por outro tamanho, cor ou modelo. A primeira troca tem envio grátis. Para trocas adicionais, os custos de envio serão suportados pelo cliente.',
            },
          ],
        },
        {
          id: 'products',
          icon: ShoppingBag,
          items: [
            {
              question: 'Os produtos são autênticos?',
              answer: 'Sim, todos os produtos comercializados pela LUXORA são 100% autênticos. Trabalhamos diretamente com marcas e distribuidores autorizados, garantindo a autenticidade e qualidade de cada produto.',
            },
            {
              question: 'Como posso saber o tamanho certo?',
              answer: 'Cada página de produto inclui um guia de tamanhos detalhado. Recomendamos que consulte o guia antes de efetuar a sua compra. Se tiver dúvidas, a nossa equipa de apoio ao cliente pode ajudá-lo a encontrar o tamanho ideal.',
            },
            {
              question: 'Os produtos incluem garantia?',
              answer: 'Sim, os relógios incluem garantia do fabricante de 2 anos. Os acessórios e joalharia incluem garantia de 1 ano. A garantia cobre defeitos de fabrico, não cobrindo danos causados por uso inadequado.',
            },
            {
              question: 'As cores dos produtos são exatamente como as imagens?',
              answer: 'Fazemos o nosso melhor para garantir que as imagens dos produtos são fiéis à realidade. No entanto, pequenas variações podem ocorrer devido à calibração do seu monitor ou ao carácter artesanal de alguns produtos.',
            },
          ],
        },
        {
          id: 'payment',
          icon: CreditCard,
          items: [
            {
              question: 'Quais são os métodos de pagamento aceites?',
              answer: 'Aceitamos Visa, Mastercard, American Express, PayPal e MB Way. Todos os pagamentos são processados de forma segura através dos nossos parceiros certificados PCI DSS.',
            },
            {
              question: 'O pagamento é seguro?',
              answer: 'Sim, a segurança dos seus dados de pagamento é a nossa prioridade. Utilizamos encriptação SSL/TLS e todos os pagamentos são processados por parceiros certificados PCI DSS. A LUXORA não armazena dados de cartões de crédito.',
            },
            {
              question: 'Posso pagar em outra moeda?',
              answer: 'Atualmente, todos os preços são apresentados em Euros (€) e os pagamentos são processados nesta moeda. Se o seu cartão estiver noutra moeda, o seu banco converterá o montante à taxa de câmbio vigente.',
            },
            {
              question: 'Quando é que o valor é debitado na minha conta?',
              answer: 'O valor é debitado no momento da confirmação da encomenda. Em caso de cancelamento ou devolução, o reembolso será processado no mesmo método de pagamento dentro de 14 dias úteis.',
            },
          ],
        },
      ],
    },
    en: {
      categoryName: 'Categories',
      searchPlaceholder: 'Search frequently asked questions...',
      contactTitle: 'Still have questions?',
      contactDesc: 'Our support team is available to help with any questions you haven\'t found answers to above.',
      contactButton: 'Contact Us',
      noResults: 'No questions found for your search.',
      items: [
        {
          id: 'orders',
          icon: Package,
          items: [
            {
              question: 'How can I track my order?',
              answer: 'After your order is shipped, you will receive an email with a tracking number and a link to track your delivery in real time. You can also check your order status in the "My Account" section of our website.',
            },
            {
              question: 'Can I change or cancel my order?',
              answer: 'You can change or cancel your order within 2 hours of placing it by contacting our customer service. After this period, the order will have entered the preparation process and changes may not be possible.',
            },
            {
              question: 'How long does order processing take?',
              answer: 'Orders are processed within 1 to 2 business days. After processing, you will receive an email notification with shipping and tracking details.',
            },
            {
              question: 'Will I receive an order confirmation?',
              answer: 'Yes, immediately after placing your order, you will receive a confirmation email with order details. If you don\'t receive this email, check your spam folder or contact our support team.',
            },
          ],
        },
        {
          id: 'shipping',
          icon: Truck,
          items: [
            {
              question: 'What are the shipping costs?',
              answer: 'Shipping is free for orders over €50 in Mainland Portugal. For orders under €50, shipping costs €4.95. For Islands (Azores and Madeira) and the European Union, costs range from €6.95 to €12.95 depending on the destination.',
            },
            {
              question: 'How long does delivery take?',
              answer: 'Mainland Portugal: 2 to 5 business days. Islands (Azores and Madeira): 5 to 8 business days. European Union: 5 to 10 business days. These times are indicative and may vary during peak periods.',
            },
            {
              question: 'Do you deliver outside the European Union?',
              answer: 'Currently, we only deliver to Portugal and the European Union. We are working to expand our shipping options to other destinations in the future.',
            },
            {
              question: 'What happens if I\'m not home at the time of delivery?',
              answer: 'If you\'re not home, the carrier will leave a notice with instructions to reschedule delivery or pick up your order at the nearest collection point. The order will be available for 5 business days.',
            },
          ],
        },
        {
          id: 'returns',
          icon: RotateCcw,
          items: [
            {
              question: 'What is the return period?',
              answer: 'You have a 30-day period after receiving the product to make a return, under European and Portuguese legislation. Products must be in the same condition as received, in original packaging and with all tags.',
            },
            {
              question: 'How can I return a product?',
              answer: 'To initiate a return, contact us at hello@luxora.pt. You will receive a Return Merchandise Authorization (RMA) number and shipping instructions. Upon receipt and inspection of the product, the refund will be processed within 14 business days.',
            },
            {
              question: 'Who pays the return costs?',
              answer: 'Return shipping costs are the customer\'s responsibility, except for defective or incorrect products. In these cases, LUXORA covers the return costs.',
            },
            {
              question: 'Can I exchange a product instead of returning it?',
              answer: 'Yes, you can request an exchange for a different size, color, or model. The first exchange has free shipping. For additional exchanges, shipping costs will be borne by the customer.',
            },
          ],
        },
        {
          id: 'products',
          icon: ShoppingBag,
          items: [
            {
              question: 'Are the products authentic?',
              answer: 'Yes, all products sold by LUXORA are 100% authentic. We work directly with brands and authorized distributors, guaranteeing the authenticity and quality of every product.',
            },
            {
              question: 'How can I find the right size?',
              answer: 'Each product page includes a detailed size guide. We recommend consulting the guide before making your purchase. If you have doubts, our customer service team can help you find the ideal size.',
            },
            {
              question: 'Do products include a warranty?',
              answer: 'Yes, watches include a 2-year manufacturer\'s warranty. Accessories and jewelry include a 1-year warranty. The warranty covers manufacturing defects, not damage caused by improper use.',
            },
            {
              question: 'Are product colors exactly like the images?',
              answer: 'We do our best to ensure product images are true to life. However, minor variations may occur due to your monitor calibration or the artisanal nature of some products.',
            },
          ],
        },
        {
          id: 'payment',
          icon: CreditCard,
          items: [
            {
              question: 'What payment methods are accepted?',
              answer: 'We accept Visa, Mastercard, American Express, PayPal, and MB Way. All payments are processed securely through our PCI DSS-certified partners.',
            },
            {
              question: 'Is payment secure?',
              answer: 'Yes, the security of your payment data is our priority. We use SSL/TLS encryption and all payments are processed by PCI DSS-certified partners. LUXORA does not store credit card data.',
            },
            {
              question: 'Can I pay in another currency?',
              answer: 'Currently, all prices are displayed in Euros (€) and payments are processed in this currency. If your card is in another currency, your bank will convert the amount at the current exchange rate.',
            },
            {
              question: 'When will I be charged?',
              answer: 'You will be charged at the time of order confirmation. In case of cancellation or return, the refund will be processed to the same payment method within 14 business days.',
            },
          ],
        },
      ],
    },
    es: {
      categoryName: 'Categorías',
      searchPlaceholder: 'Buscar preguntas frecuentes...',
      contactTitle: '¿Todavía tiene preguntas?',
      contactDesc: 'Nuestro equipo de soporte está disponible para ayudar con cualquier pregunta que no haya encontrado respuesta arriba.',
      contactButton: 'Contáctenos',
      noResults: 'No se encontraron preguntas para su búsqueda.',
      items: [
        {
          id: 'orders',
          icon: Package,
          items: [
            {
              question: '¿Cómo puedo rastrear mi pedido?',
              answer: 'Después de enviar su pedido, recibirá un correo electrónico con un número de seguimiento y un enlace para rastrear su entrega en tiempo real. También puede consultar el estado de su pedido en la sección "Mi Cuenta" de nuestro sitio web.',
            },
            {
              question: '¿Puedo cambiar o cancelar mi pedido?',
              answer: 'Puede cambiar o cancelar su pedido dentro de las 2 horas posteriores a su realización, contactando con nuestro servicio de atención al cliente. Después de este plazo, el pedido ya habrá entrado en proceso de preparación y puede que no sea posible su modificación.',
            },
            {
              question: '¿Cuánto tarda el procesamiento del pedido?',
              answer: 'Los pedidos se procesan en un plazo de 1 a 2 días hábiles. Tras el procesamiento, recibirá una notificación por correo electrónico con los datos de envío y seguimiento.',
            },
            {
              question: '¿Recibiré una confirmación de mi pedido?',
              answer: 'Sí, inmediatamente después de realizar su pedido, recibirá un correo de confirmación con los detalles del pedido. Si no recibe este correo, revise su carpeta de spam o contacte con nuestro servicio de atención.',
            },
          ],
        },
        {
          id: 'shipping',
          icon: Truck,
          items: [
            {
              question: '¿Cuáles son los costes de envío?',
              answer: 'El envío es gratuito para pedidos superiores a €50 en Portugal Continental. Para pedidos inferiores a €50, el coste de envío es de €4,95. Para las Islas y la Unión Europea, los costes varían entre €6,95 y €12,95.',
            },
            {
              question: '¿Cuánto tarda la entrega?',
              answer: 'Portugal Continental: 2 a 5 días hábiles. Islas: 5 a 8 días hábiles. Unión Europea: 5 a 10 días hábiles. Estos plazos son indicativos.',
            },
            {
              question: '¿Realizan entregas fuera de la Unión Europea?',
              answer: 'Actualmente, solo realizamos entregas en Portugal y la Unión Europea. Estamos trabajando para ampliar nuestras opciones de envío.',
            },
            {
              question: '¿Qué pasa si no estoy en casa en el momento de la entrega?',
              answer: 'Si no está en casa, la transportista dejará un aviso con instrucciones para reprogramar la entrega o recoger el pedido en el punto de recogida más cercano.',
            },
          ],
        },
        {
          id: 'returns',
          icon: RotateCcw,
          items: [
            {
              question: '¿Cuál es el plazo de devolución?',
              answer: 'Dispone de un plazo de 30 días tras la recepción del producto para efectuar una devolución. Los productos deben estar en las mismas condiciones en que se recibieron, en el embalaje original y con todas las etiquetas.',
            },
            {
              question: '¿Cómo puedo devolver un producto?',
              answer: 'Para iniciar una devolución, contáctenos en hello@luxora.pt. Recibirá un número de autorización de devolución (RMA) y las instrucciones de envío.',
            },
            {
              question: '¿Quién paga los costes de devolución?',
              answer: 'Los costes de envío de devolución son responsabilidad del cliente, excepto en caso de producto defectuoso o incorrecto.',
            },
            {
              question: '¿Puedo cambiar un producto en lugar de devolverlo?',
              answer: 'Sí, puede solicitar el cambio por otra talla, color o modelo. El primer cambio tiene envío gratuito.',
            },
          ],
        },
        {
          id: 'products',
          icon: ShoppingBag,
          items: [
            {
              question: '¿Los productos son auténticos?',
              answer: 'Sí, todos los productos comercializados por LUXORA son 100% auténticos. Trabajamos directamente con marcas y distribuidores autorizados.',
            },
            {
              question: '¿Cómo puedo saber la talla correcta?',
              answer: 'Cada página de producto incluye una guía de tallas detallada. Recomendamos consultar la guía antes de realizar su compra.',
            },
            {
              question: '¿Los productos incluyen garantía?',
              answer: 'Sí, los relojes incluyen garantía del fabricante de 2 años. Los accesorios y joyería incluyen garantía de 1 año.',
            },
            {
              question: '¿Los colores de los productos son exactamente como las imágenes?',
              answer: 'Hacemos todo lo posible para garantizar que las imágenes son fieles a la realidad. Sin embargo, pequeñas variaciones pueden ocurrir debido a la calibración del monitor.',
            },
          ],
        },
        {
          id: 'payment',
          icon: CreditCard,
          items: [
            {
              question: '¿Qué métodos de pago se aceptan?',
              answer: 'Aceptamos Visa, Mastercard, American Express, PayPal y MB Way. Todos los pagos se procesan de forma segura.',
            },
            {
              question: '¿Es seguro el pago?',
              answer: 'Sí, utilizamos encriptación SSL/TLS y todos los pagos son procesados por socios certificados PCI DSS. LUXORA no almacena datos de tarjetas de crédito.',
            },
            {
              question: '¿Puedo pagar en otra moneda?',
              answer: 'Actualmente, todos los precios se muestran en Euros (€). Si su tarjeta está en otra moneda, su banco convertirá el importe al tipo de cambio vigente.',
            },
            {
              question: '¿Cuándo se me cobrará?',
              answer: 'Se le cobrará en el momento de la confirmación del pedido. En caso de cancelación o devolución, el reembolso se procesará al mismo método de pago en 14 días hábiles.',
            },
          ],
        },
      ],
    },
    fr: {
      categoryName: 'Catégories',
      searchPlaceholder: 'Rechercher des questions fréquentes...',
      contactTitle: 'Vous avez encore des questions ?',
      contactDesc: 'Notre équipe de support est disponible pour vous aider avec toutes les questions auxquelles vous n\'avez pas trouvé de réponse ci-dessus.',
      contactButton: 'Contactez-nous',
      noResults: 'Aucune question trouvée pour votre recherche.',
      items: [
        {
          id: 'orders',
          icon: Package,
          items: [
            {
              question: 'Comment puis-je suivre ma commande ?',
              answer: 'Après l\'expédition de votre commande, vous recevrez un e-mail avec un numéro de suivi et un lien pour suivre votre livraison en temps réel. Vous pouvez également consulter l\'état de votre commande dans la section "Mon Compte" de notre site web.',
            },
            {
              question: 'Puis-je modifier ou annuler ma commande ?',
              answer: 'Vous pouvez modifier ou annuler votre commande dans les 2 heures suivant sa passation en contactant notre service client. Après ce délai, la commande sera entrée en préparation et les modifications pourraient ne plus être possibles.',
            },
            {
              question: 'Combien de temps prend le traitement de la commande ?',
              answer: 'Les commandes sont traitées sous 1 à 2 jours ouvrables. Après le traitement, vous recevrez une notification par e-mail avec les détails d\'expédition et de suivi.',
            },
            {
              question: 'Recevrai-je une confirmation de commande ?',
              answer: 'Oui, immédiatement après avoir passé votre commande, vous recevrez un e-mail de confirmation avec les détails de la commande. Si vous ne recevez pas cet e-mail, vérifiez votre dossier spam ou contactez notre support.',
            },
          ],
        },
        {
          id: 'shipping',
          icon: Truck,
          items: [
            {
              question: 'Quels sont les frais de livraison ?',
              answer: 'La livraison est gratuite pour les commandes supérieures à 50 € au Portugal Continental. Pour les commandes inférieures à 50 €, les frais de livraison sont de 4,95 €. Pour les Îles et l\'Union Européenne, les frais varient entre 6,95 € et 12,95 €.',
            },
            {
              question: 'Combien de temps prend la livraison ?',
              answer: 'Portugal Continental : 2 à 5 jours ouvrables. Îles (Açores et Madère) : 5 à 8 jours ouvrables. Union Européenne : 5 à 10 jours ouvrables.',
            },
            {
              question: 'Livrez-vous en dehors de l\'Union Européenne ?',
              answer: 'Actuellement, nous ne livrons qu\'au Portugal et dans l\'Union Européenne. Nous travaillons à étendre nos options de livraison à d\'autres destinations.',
            },
            {
              question: 'Que se passe-t-il si je ne suis pas chez moi au moment de la livraison ?',
              answer: 'Si vous n\'êtes pas chez vous, le transporteur laissera un avis avec des instructions pour reprogrammer la livraison ou récupérer votre commande au point de retrait le plus proche.',
            },
          ],
        },
        {
          id: 'returns',
          icon: RotateCcw,
          items: [
            {
              question: 'Quelle est la période de retour ?',
              answer: 'Vous disposez d\'un délai de 30 jours après la réception du produit pour effectuer un retour. Les produits doivent être dans le même état que lors de la réception, dans l\'emballage d\'origine et avec toutes les étiquettes.',
            },
            {
              question: 'Comment puis-je retourner un produit ?',
              answer: 'Pour initier un retour, contactez-nous à hello@luxora.pt. Vous recevrez un numéro d\'autorisation de retour (RMA) et les instructions d\'expédition.',
            },
            {
              question: 'Qui paie les frais de retour ?',
              answer: 'Les frais de retour sont à la charge du client, sauf en cas de produit défectueux ou incorrect. Dans ces cas, LUXORA prend en charge les frais de retour.',
            },
            {
              question: 'Puis-je échanger un produit au lieu de le retourner ?',
              answer: 'Oui, vous pouvez demander un échange pour une autre taille, couleur ou modèle. Le premier échange est gratuit de livraison.',
            },
          ],
        },
        {
          id: 'products',
          icon: ShoppingBag,
          items: [
            {
              question: 'Les produits sont-ils authentiques ?',
              answer: 'Oui, tous les produits vendus par LUXORA sont 100% authentiques. Nous travaillons directement avec des marques et distributeurs agréés.',
            },
            {
              question: 'Comment puis-je trouver la bonne taille ?',
              answer: 'Chaque page de produit inclut un guide des tailles détaillé. Nous vous recommandons de consulter le guide avant votre achat.',
            },
            {
              question: 'Les produits incluent-ils une garantie ?',
              answer: 'Oui, les montres incluent une garantie constructeur de 2 ans. Les accessoires et bijoux incluent une garantie de 1 an.',
            },
            {
              question: 'Les couleurs des produits sont-elles exactement comme les images ?',
              answer: 'Nous faisons de notre mieux pour que les images soient fidèles à la réalité. Cependant, des variations mineures peuvent survenir en raison de l\'étalonnage de votre moniteur.',
            },
          ],
        },
        {
          id: 'payment',
          icon: CreditCard,
          items: [
            {
              question: 'Quels moyens de paiement sont acceptés ?',
              answer: 'Nous acceptons Visa, Mastercard, American Express, PayPal et MB Way. Tous les paiements sont traités de manière sécurisée par nos partenaires certifiés PCI DSS.',
            },
            {
              question: 'Le paiement est-il sécurisé ?',
              answer: 'Oui, nous utilisons le chiffrement SSL/TLS et tous les paiements sont traités par des partenaires certifiés PCI DSS. LUXORA ne stocke pas les données de cartes bancaires.',
            },
            {
              question: 'Puis-je payer dans une autre devise ?',
              answer: 'Actuellement, tous les prix sont affichés en Euros (€). Si votre carte est dans une autre devise, votre banque convertira le montant au taux de change en vigueur.',
            },
            {
              question: 'Quand serai-je débité ?',
              answer: 'Vous serez débité au moment de la confirmation de la commande. En cas d\'annulation ou de retour, le remboursement sera traité sur le même moyen de paiement sous 14 jours ouvrables.',
            },
          ],
        },
      ],
    },
  };

  const data = faqData[language] ?? faqData.pt;

  // Filter items based on search query and active category
  const filteredCategories = useMemo(() => {
    let categories = data.items;

    if (activeCategory) {
      categories = categories.filter((cat) => cat.id === activeCategory);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      return categories
        .map((cat) => ({
          ...cat,
          items: cat.items.filter(
            (item) =>
              item.question.toLowerCase().includes(query) ||
              item.answer.toLowerCase().includes(query)
          ),
        }))
        .filter((cat) => cat.items.length > 0);
    }

    return categories;
  }, [data, searchQuery, activeCategory]);

  const hasResults = filteredCategories.some((cat) => cat.items.length > 0);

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
          <span className="text-foreground font-medium">{t('faqTitle')}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <HelpCircle className="h-12 w-12 mx-auto mb-4 text-stone-300" />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t('faqTitle')}</h1>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="py-8 border-b bg-background sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4">
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="text"
              placeholder={data.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge
              variant={activeCategory === null ? 'default' : 'outline'}
              className="cursor-pointer"
              onClick={() => setActiveCategory(null)}
            >
              {t('allProducts')}
            </Badge>
            {data.items.map((cat) => {
              const Icon = cat.icon;
              return (
                <Badge
                  key={cat.id}
                  variant={activeCategory === cat.id ? 'default' : 'outline'}
                  className="cursor-pointer gap-1"
                  onClick={() => setActiveCategory(activeCategory === cat.id ? null : cat.id)}
                >
                  <Icon className="h-3 w-3" />
                  {cat.id.charAt(0).toUpperCase() + cat.id.slice(1)}
                </Badge>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4">
          {hasResults ? (
            <motion.div {...fadeIn} className="space-y-10">
              {filteredCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <div key={category.id}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="rounded-full bg-primary/10 p-2">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <h2 className="text-xl font-bold capitalize">{category.id}</h2>
                    </div>
                    <Accordion type="single" collapsible className="w-full">
                      {category.items.map((item, idx) => (
                        <AccordionItem key={idx} value={`${category.id}-${idx}`}>
                          <AccordionTrigger className="text-left">
                            {item.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground leading-relaxed">
                            {item.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div {...fadeIn} className="text-center py-16">
              <Search className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground text-lg">{data.noResults}</p>
            </motion.div>
          )}
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* Contact CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center">
            <MessageCircle className="h-12 w-12 mx-auto mb-4 text-primary" />
            <h2 className="text-2xl md:text-3xl font-bold mb-3">{data.contactTitle}</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              {data.contactDesc}
            </p>
            <Button
              size="lg"
              className="gap-2"
              onClick={() => navigateTo({ page: 'contact' })}
            >
              <Mail className="h-4 w-4" />
              {data.contactButton}
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
