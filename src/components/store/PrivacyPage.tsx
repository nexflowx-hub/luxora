'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Separator } from '@/components/ui/separator';
import { Shield, ChevronRight } from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function PrivacyPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);

  const loc: Record<string, { lastUpdated: string; sections: { title: string; content: string }[] }> = {
    pt: {
      lastUpdated: 'Última atualização: 1 de Janeiro de 2026',
      sections: [
        {
          title: '1. Responsável pelo Tratamento de Dados',
          content: 'O responsável pelo tratamento dos seus dados pessoais é a LUXORA, com sede na Rua Augusta, 123, 1100-053 Lisboa, Portugal, NIPC 516 123 456, contacto: hello@luxora.pt. Para questões relacionadas com a proteção de dados, pode contactar o nosso Encarregado de Proteção de Dados (DPO) através do email dpo@luxora.pt.',
        },
        {
          title: '2. Dados Pessoais que Recolhemos',
          content: 'Recolhemos os seguintes dados pessoais: (a) Dados de identificação: nome, apelido, data de nascimento; (b) Dados de contacto: endereço de email, número de telefone, morada de entrega e faturação; (c) Dados de pagamento: informações de pagamento processadas pelos nossos parceiros certificados (não armazenamos dados de cartão de crédito); (d) Dados de navegação: endereço IP, tipo de browser, páginas visitadas, tempo de permanência, dados de cookies; (e) Dados de comunicação: mensagens enviadas através do formulário de contacto ou email; (f) Dados de compra: histórico de encomendas e preferências de compra.',
        },
        {
          title: '3. Finalidade e Base Legal do Tratamento',
          content: 'Tratamos os seus dados pessoais para as seguintes finalidades: (a) Execução de contratos: processar e fornecer encomendas, gestão de entregas e devoluções (base legal: execução do contrato); (b) Obrigações legais: faturação, contabilidade e cumprimento de obrigações fiscais e regulatórias (base legal: obrigação legal); (c) Interesses legítimos: prevenção de fraudes, melhoria dos nossos serviços, comunicação sobre encomendas (base legal: interesse legítimo); (d) Consentimento: envio de newsletters e comunicações de marketing (base legal: consentimento). Pode retirar o seu consentimento a qualquer momento.',
        },
        {
          title: '4. Partilha de Dados com Terceiros',
          content: 'A LUXORA não vende, aluga ou partilha os seus dados pessoais com terceiros para fins de marketing. Podemos partilhar os seus dados com: (a) Prestadores de serviços: processadores de pagamento, transportadoras, prestadores de serviços de email e alojamento; (b) Autoridades públicas: quando exigido por lei ou por ordem judicial; (c) Parceiros de análise: serviços de análise anónima para melhorar o nosso website. Todos os prestadores de serviços estão vinculados por contratos que garantem a proteção dos seus dados nos termos do RGPD.',
        },
        {
          title: '5. Cookies e Tecnologias Semelhantes',
          content: 'Utilizamos cookies e tecnologias semelhantes no nosso website: (a) Cookies essenciais: necessários para o funcionamento do website (carrinho de compras, sessão, segurança); (b) Cookies de funcionalidade: preferências de idioma, configurações do utilizador; (c) Cookies analíticos: Google Analytics, para compreender como os visitantes utilizam o nosso website (dados anónimos); (d) Cookies de marketing: para apresentar publicidade relevante e medir a eficácia das campanhas. Pode gerir as suas preferências de cookies a qualquer momento através do banner de cookies no nosso website.',
        },
        {
          title: '6. Os Seus Direitos',
          content: 'Nos termos do RGPD, tem os seguintes direitos: (a) Direito de acesso: solicitar informação sobre os dados pessoais que detemos sobre si; (b) Direito de retificação: solicitar a correção de dados inexatos ou incompletos; (c) Direito de apagamento ("direito ao esquecimento"): solicitar a eliminação dos seus dados pessoais; (d) Direito à limitação: solicitar a limitação do tratamento dos seus dados; (e) Direito de portabilidade: receber os seus dados num formato estruturado e legível por máquina; (f) Direito de oposição: opor-se ao tratamento dos seus dados baseado em interesses legítimos; (g) Direito de retirar o consentimento: a qualquer momento, sem comprometer a licitude do tratamento anterior. Para exercer os seus direitos, contacte-nos através de dpo@luxora.pt. Tem também o direito de apresentar uma reclamação junto da Comissão Nacional de Proteção de Dados (CNPD).',
        },
        {
          title: '7. Segurança dos Dados',
          content: 'A LUXORA implementa medidas técnicas e organizacionais adequadas para proteger os seus dados pessoais contra acesso não autorizado, perda, destruição ou alteração. Estas medidas incluem: (a) Encriptação SSL/TLS em todas as transmissões de dados; (b) Armazenamento seguro em servidores com controlos de acesso físicos e lógicos; (c) Formação regular dos nossos colaboradores em proteção de dados; (d) Avaliações periódicas de segurança e auditorias. Apesar dos nossos esforços, nenhum sistema de transmissão de dados pela Internet é totalmente seguro. Não podemos garantir a segurança absoluta dos dados transmitidos.',
        },
        {
          title: '8. Retenção de Dados',
          content: 'Conservamos os seus dados pessoais apenas pelo tempo necessário para as finalidades para as quais foram recolhidos: (a) Dados de cliente e compras: durante a duração da relação contratual e até 5 anos após o último contacto, para cumprimento de obrigações legais; (b) Dados de marketing: até retirar o seu consentimento; (c) Dados de navegação e cookies: conforme definido na política de cookies; (d) Dados de contacto: até 2 anos após o último contacto, salvo obrigação legal em contrário.',
        },
        {
          title: '9. Transferências Internacionais de Dados',
          content: 'Os seus dados pessoais são processados predominantemente na União Europeia. No caso de transferência para países fora do EEE, garantimos que estas são efetuadas com salvaguardas adequadas, incluindo cláusulas contratuais padrão aprovadas pela Comissão Europeia e avaliações de adequação.',
        },
        {
          title: '10. Contacto',
          content: 'Para questões relacionadas com a proteção dos seus dados pessoais, pode contactar-nos através de: Email: dpo@luxora.pt | Morada: Rua Augusta, 123, 1100-053 Lisboa, Portugal | Telefone: +351 21 123 4567. Responderemos às suas solicitações no prazo máximo de 30 dias, conforme previsto no RGPD.',
        },
      ],
    },
    en: {
      lastUpdated: 'Last updated: January 1, 2026',
      sections: [
        {
          title: '1. Data Controller',
          content: 'The data controller for your personal data is LUXORA, headquartered at Rua Augusta, 123, 1100-053 Lisbon, Portugal, VAT No. 516 123 456, contact: hello@luxora.pt. For data protection-related matters, you may contact our Data Protection Officer (DPO) at dpo@luxora.pt.',
        },
        {
          title: '2. Personal Data We Collect',
          content: 'We collect the following personal data: (a) Identification data: first name, last name, date of birth; (b) Contact data: email address, phone number, shipping and billing address; (c) Payment data: payment information processed by our certified partners (we do not store credit card data); (d) Navigation data: IP address, browser type, pages visited, time spent, cookie data; (e) Communication data: messages sent through our contact form or email; (f) Purchase data: order history and purchase preferences.',
        },
        {
          title: '3. Purpose and Legal Basis for Processing',
          content: 'We process your personal data for the following purposes: (a) Contract performance: processing and fulfilling orders, managing deliveries and returns (legal basis: contract performance); (b) Legal obligations: invoicing, accounting, and compliance with tax and regulatory obligations (legal basis: legal obligation); (c) Legitimate interests: fraud prevention, service improvement, order-related communications (legal basis: legitimate interest); (d) Consent: sending newsletters and marketing communications (legal basis: consent). You may withdraw your consent at any time.',
        },
        {
          title: '4. Data Sharing with Third Parties',
          content: 'LUXORA does not sell, rent, or share your personal data with third parties for marketing purposes. We may share your data with: (a) Service providers: payment processors, shipping carriers, email and hosting service providers; (b) Public authorities: when required by law or court order; (c) Analytics partners: anonymous analytics services to improve our website. All service providers are bound by contracts ensuring data protection in compliance with the GDPR.',
        },
        {
          title: '5. Cookies and Similar Technologies',
          content: 'We use cookies and similar technologies on our website: (a) Essential cookies: required for website functionality (shopping cart, session, security); (b) Functionality cookies: language preferences, user settings; (c) Analytics cookies: Google Analytics, to understand how visitors use our website (anonymized data); (d) Marketing cookies: to display relevant advertising and measure campaign effectiveness. You can manage your cookie preferences at any time through the cookie banner on our website.',
        },
        {
          title: '6. Your Rights',
          content: 'Under the GDPR, you have the following rights: (a) Right of access: request information about the personal data we hold about you; (b) Right to rectification: request correction of inaccurate or incomplete data; (c) Right to erasure ("right to be forgotten"): request deletion of your personal data; (d) Right to restriction: request restriction of processing your data; (e) Right to data portability: receive your data in a structured, machine-readable format; (f) Right to object: object to processing based on legitimate interests; (g) Right to withdraw consent: at any time, without affecting the lawfulness of prior processing. To exercise your rights, contact us at dpo@luxora.pt. You also have the right to lodge a complaint with the Comissão Nacional de Proteção de Dados (CNPD).',
        },
        {
          title: '7. Data Security',
          content: 'LUXORA implements appropriate technical and organizational measures to protect your personal data against unauthorized access, loss, destruction, or alteration. These measures include: (a) SSL/TLS encryption for all data transmissions; (b) Secure storage on servers with physical and logical access controls; (c) Regular staff training on data protection; (d) Periodic security assessments and audits. Despite our efforts, no Internet data transmission system is completely secure. We cannot guarantee absolute security of transmitted data.',
        },
        {
          title: '8. Data Retention',
          content: 'We retain your personal data only for as long as necessary for the purposes for which it was collected: (a) Customer and purchase data: for the duration of the contractual relationship and up to 5 years after the last contact, for legal compliance; (b) Marketing data: until you withdraw your consent; (c) Navigation and cookie data: as defined in the cookie policy; (d) Contact data: up to 2 years after the last contact, unless a longer retention period is required by law.',
        },
        {
          title: '9. International Data Transfers',
          content: 'Your personal data is predominantly processed within the European Union. In the event of transfers to countries outside the EEA, we ensure they are carried out with appropriate safeguards, including standard contractual clauses approved by the European Commission and adequacy assessments.',
        },
        {
          title: '10. Contact',
          content: 'For questions regarding the protection of your personal data, you can contact us at: Email: dpo@luxora.pt | Address: Rua Augusta, 123, 1100-053 Lisbon, Portugal | Phone: +351 21 123 4567. We will respond to your requests within a maximum of 30 days, as provided by the GDPR.',
        },
      ],
    },
    es: {
      lastUpdated: 'Última actualización: 1 de Enero de 2026',
      sections: [
        {
          title: '1. Responsable del Tratamiento de Datos',
          content: 'El responsable del tratamiento de sus datos personales es LUXORA, con sede en Rua Augusta, 123, 1100-053 Lisboa, Portugal, NIF 516 123 456, contacto: hello@luxora.pt. Para cuestiones relacionadas con la protección de datos, puede contactar con nuestro Delegado de Protección de Datos (DPO) a través del correo dpo@luxora.pt.',
        },
        {
          title: '2. Datos Personales que Recopilamos',
          content: 'Recopilamos los siguientes datos personales: (a) Datos de identificación: nombre, apellidos, fecha de nacimiento; (b) Datos de contacto: dirección de correo electrónico, número de teléfono, dirección de envío y facturación; (c) Datos de pago: información de pago procesada por nuestros socios certificados (no almacenamos datos de tarjetas de crédito); (d) Datos de navegación: dirección IP, tipo de navegador, páginas visitadas; (e) Datos de comunicación: mensajes enviados a través del formulario de contacto; (f) Datos de compra: historial de pedidos y preferencias.',
        },
        {
          title: '3. Finalidad y Base Legal del Tratamiento',
          content: 'Tratamos sus datos personales para las siguientes finalidades: (a) Ejecución de contratos: procesar y servir pedidos, gestión de entregas y devoluciones; (b) Obligaciones legales: facturación, contabilidad y cumplimiento de obligaciones fiscales; (c) Intereses legítimos: prevención de fraudes, mejora de servicios, comunicaciones sobre pedidos; (d) Consentimiento: envío de newsletters y comunicaciones de marketing. Puede retirar su consentimiento en cualquier momento.',
        },
        {
          title: '4. Compartir Datos con Terceros',
          content: 'LUXORA no vende, alquila ni comparte sus datos personales con terceros con fines de marketing. Podemos compartir sus datos con: (a) Proveedores de servicios: procesadores de pago, transportistas, proveedores de servicios de email; (b) Autoridades públicas: cuando lo exija la ley; (c) Socios de análisis: servicios de análisis anónimos para mejorar nuestro sitio web.',
        },
        {
          title: '5. Cookies y Tecnologías Similares',
          content: 'Utilizamos cookies y tecnologías similares en nuestro sitio web: (a) Cookies esenciales: necesarias para el funcionamiento del sitio web; (b) Cookies de funcionalidad: preferencias de idioma, configuraciones del usuario; (c) Cookies analíticas: Google Analytics, para comprender cómo los visitantes usan nuestro sitio web; (d) Cookies de marketing: para mostrar publicidad relevante. Puede gestionar sus preferencias de cookies en cualquier momento.',
        },
        {
          title: '6. Sus Derechos',
          content: 'En virtud del RGPD, tiene los siguientes derechos: (a) Derecho de acceso; (b) Derecho de rectificación; (c) Derecho de supresión; (d) Derecho a la limitación del tratamiento; (e) Derecho a la portabilidad de datos; (f) Derecho de oposición; (g) Derecho a retirar el consentimiento. Para ejercer sus derechos, contacte con nosotros en dpo@luxora.pt. También puede presentar una reclamación ante la autoridad de control competente.',
        },
        {
          title: '7. Seguridad de los Datos',
          content: 'LUXORA implementa medidas técnicas y organizativas adecuadas para proteger sus datos personales contra acceso no autorizado, pérdida, destrucción o alteración. Estas medidas incluyen encriptación SSL/TLS, almacenamiento seguro en servidores con controles de acceso, formación regular del personal y evaluaciones periódicas de seguridad.',
        },
        {
          title: '8. Conservación de Datos',
          content: 'Conservamos sus datos personales solo durante el tiempo necesario para las finalidades para las que fueron recopilados: (a) Datos de cliente y compras: durante la relación contractual y hasta 5 años después del último contacto; (b) Datos de marketing: hasta que retire su consentimiento; (c) Datos de navegación y cookies: según la política de cookies; (d) Datos de contacto: hasta 2 años después del último contacto.',
        },
        {
          title: '9. Transferencias Internacionales de Datos',
          content: 'Sus datos personales se procesan predominantemente en la Unión Europea. En caso de transferencia a países fuera del EEE, garantizamos que se realizan con salvaguardas adecuadas, incluidas las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
        },
        {
          title: '10. Contacto',
          content: 'Para cuestiones relacionadas con la protección de sus datos personales, puede contactarnos en: Email: dpo@luxora.pt | Dirección: Rua Augusta, 123, 1100-053 Lisboa, Portugal | Teléfono: +351 21 123 4567. Responderemos a sus solicitudes en un plazo máximo de 30 días.',
        },
      ],
    },
    fr: {
      lastUpdated: 'Dernière mise à jour : 1er Janvier 2026',
      sections: [
        {
          title: '1. Responsable du Traitement des Données',
          content: 'Le responsable du traitement de vos données personnelles est LUXORA, dont le siège social est situé Rua Augusta, 123, 1100-053 Lisbonne, Portugal, NIF 516 123 456, contact : hello@luxora.pt. Pour les questions relatives à la protection des données, vous pouvez contacter notre Délégué à la Protection des Données (DPO) à dpo@luxora.pt.',
        },
        {
          title: '2. Données Personnelles que Nous Collectons',
          content: 'Nous collectons les données personnelles suivantes : (a) Données d\'identification : prénom, nom, date de naissance ; (b) Données de contact : adresse e-mail, numéro de téléphone, adresse de livraison et de facturation ; (c) Données de paiement : informations de paiement traitées par nos partenaires certifiés (nous ne stockons pas les données de carte bancaire) ; (d) Données de navigation : adresse IP, type de navigateur, pages visitées ; (e) Données de communication : messages envoyés via notre formulaire de contact ; (f) Données d\'achat : historique des commandes et préférences.',
        },
        {
          title: '3. Finalité et Base Juridique du Traitement',
          content: 'Nous traitons vos données personnelles aux fins suivantes : (a) Exécution des contrats : traitement et exécution des commandes, gestion des livraisons et retours ; (b) Obligations légales : facturation, comptabilité et conformité aux obligations fiscales ; (c) Intérêts légitimes : prévention de la fraude, amélioration des services, communications relatives aux commandes ; (d) Consentement : envoi de newsletters et communications marketing. Vous pouvez retirer votre consentement à tout moment.',
        },
        {
          title: '4. Partage des Données avec des Tiers',
          content: 'LUXORA ne vend, ne loue ni ne partage vos données personnelles avec des tiers à des fins marketing. Nous pouvons partager vos données avec : (a) Prestataires de services : processeurs de paiement, transporteurs, fournisseurs de services d\'e-mail et d\'hébergement ; (b) Autorités publiques : lorsque la loi l\'exige ; (c) Partenaires d\'analyse : services d\'analyse anonyme pour améliorer notre site web.',
        },
        {
          title: '5. Cookies et Technologies Similaires',
          content: 'Nous utilisons des cookies et technologies similaires sur notre site web : (a) Cookies essentiels : nécessaires au fonctionnement du site web ; (b) Cookies de fonctionnalité : préférences de langue, paramètres utilisateur ; (c) Cookies analytiques : Google Analytics, pour comprendre comment les visiteurs utilisent notre site web ; (d) Cookies marketing : pour afficher des publicités pertinentes. Vous pouvez gérer vos préférences de cookies à tout moment.',
        },
        {
          title: '6. Vos Droits',
          content: 'En vertu du RGPD, vous disposez des droits suivants : (a) Droit d\'accès ; (b) Droit de rectification ; (c) Droit à l\'effacement ; (d) Droit à la limitation du traitement ; (e) Droit à la portabilité des données ; (f) Droit d\'opposition ; (g) Droit de retirer votre consentement. Pour exercer vos droits, contactez-nous à dpo@luxora.pt. Vous avez également le droit d\'introduire une réclamation auprès de la CNPD.',
        },
        {
          title: '7. Sécurité des Données',
          content: 'LUXORA met en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, perte, destruction ou altération. Ces mesures incluent le chiffrement SSL/TLS, le stockage sécurisé sur des serveurs avec contrôles d\'accès, la formation régulière du personnel et des audits de sécurité périodiques.',
        },
        {
          title: '8. Conservation des Données',
          content: 'Nous conservons vos données personnelles uniquement le temps nécessaire aux finalités pour lesquelles elles ont été collectées : (a) Données client et achats : pendant la durée de la relation contractuelle et jusqu\'à 5 ans après le dernier contact ; (b) Données marketing : jusqu\'au retrait de votre consentement ; (c) Données de navigation et cookies : selon la politique de cookies ; (d) Données de contact : jusqu\'à 2 ans après le dernier contact.',
        },
        {
          title: '9. Transferts Internationaux de Données',
          content: 'Vos données personnelles sont principalement traitées au sein de l\'Union Européenne. En cas de transfert vers des pays hors EEE, nous garantissons que ceux-ci sont effectués avec des garanties appropriées, y compris les clauses contractuelles types approuvées par la Commission Européenne.',
        },
        {
          title: '10. Contact',
          content: 'Pour les questions relatives à la protection de vos données personnelles, vous pouvez nous contacter à : Email : dpo@luxora.pt | Adresse : Rua Augusta, 123, 1100-053 Lisbonne, Portugal | Téléphone : +351 21 123 4567. Nous répondrons à vos demandes dans un délai maximum de 30 jours.',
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
          <span className="text-foreground font-medium">{t('privacyTitle')}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <Shield className="h-12 w-12 mx-auto mb-4 text-stone-300" />
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">{t('privacyTitle')}</h1>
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
                <p className="text-muted-foreground leading-relaxed text-base whitespace-pre-line">{section.content}</p>
                {idx < l.sections.length - 1 && <Separator className="mt-8" />}
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
