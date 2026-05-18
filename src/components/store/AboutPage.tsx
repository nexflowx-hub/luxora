'use client';

import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import {
  Users,
  Globe,
  ShoppingBag,
  Star,
  Heart,
  Award,
  Leaf,
  Sparkles,
  ArrowRight,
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

export default function AboutPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);

  const stats = [
    { icon: Users, value: '50K+', labelKey: 'aboutStatCustomers' as const },
    { icon: Globe, value: '25+', labelKey: 'aboutStatCountries' as const },
    { icon: ShoppingBag, value: '10K+', labelKey: 'aboutStatProducts' as const },
    { icon: Star, value: '4.8★', labelKey: 'aboutStatRating' as const },
  ];

  const values = [
    {
      icon: Award,
      titleKey: 'aboutValExcellence' as const,
      descKey: 'aboutValExcellenceDesc' as const,
    },
    {
      icon: Heart,
      titleKey: 'aboutValIntegrity' as const,
      descKey: 'aboutValIntegrityDesc' as const,
    },
    {
      icon: Sparkles,
      titleKey: 'aboutValInnovation' as const,
      descKey: 'aboutValInnovationDesc' as const,
    },
    {
      icon: Leaf,
      titleKey: 'aboutValSustainability' as const,
      descKey: 'aboutValSustainabilityDesc' as const,
    },
  ];

  // Localized text for sections not in the main translation keys
  const localized: Record<string, Record<string, string>> = {
    pt: {
      aboutStatCustomers: 'Clientes',
      aboutStatCountries: 'Países',
      aboutStatProducts: 'Produtos',
      aboutStatRating: 'Avaliação',
      aboutValExcellence: 'Excelência',
      aboutValExcellenceDesc: 'Comprometidos com a mais alta qualidade em cada produto que criamos, desde o design até à entrega.',
      aboutValIntegrity: 'Integridade',
      aboutValIntegrityDesc: 'Construímos relações de confiança com os nossos clientes através de transparência e honestidade.',
      aboutValInnovation: 'Inovação',
      aboutValInnovationDesc: 'Procuramos constantemente novas formas de surpreender, combinando tradição com tecnologia de ponta.',
      aboutValSustainability: 'Sustentabilidade',
      aboutValSustainabilityDesc: 'Responsáveis para com o planeta, adotamos práticas sustentáveis em toda a nossa cadeia de valor.',
      aboutOurStory: 'A Nossa História',
      aboutOurStoryText: 'A LUXORA nasceu em Lisboa, Portugal, com a visão de tornar o luxo acessível a quem aprecia o requinte e a sofisticação. Desde o primeiro dia, a nossa paixão por detalhes perfeitos e pela arte de criar peças atemporais tem guiado cada decisão que tomamos. O que começou como uma pequena oficina de relojoaria rapidamente se transformou numa marca de referência no mundo da moda e acessórios de luxo, presente em mais de 25 países. Cada peça LUXORA conta uma história de dedicação, artesanato e elegância — uma história que tem orgulho em partilhar consigo.',
      aboutMissionTitle: 'Missão e Valores',
      aboutMissionText: 'A nossa missão é proporcionar experiências únicas através de produtos que refletem excelência, elegância e sofisticação. Acreditamos que o verdadeiro luxo reside na combinação perfeita entre tradição artesanal e inovação contemporânea.',
      aboutCtaTitle: 'Pronto para Descobrir?',
      aboutCtaDesc: 'Explore a nossa coleção e encontre a peça perfeita que define o seu estilo.',
      aboutCtaButton: 'Explorar Coleção',
    },
    en: {
      aboutStatCustomers: 'Customers',
      aboutStatCountries: 'Countries',
      aboutStatProducts: 'Products',
      aboutStatRating: 'Rating',
      aboutValExcellence: 'Excellence',
      aboutValExcellenceDesc: 'Committed to the highest quality in every product we create, from design to delivery.',
      aboutValIntegrity: 'Integrity',
      aboutValIntegrityDesc: 'We build trusted relationships with our customers through transparency and honesty.',
      aboutValInnovation: 'Innovation',
      aboutValInnovationDesc: 'We constantly seek new ways to surprise, combining tradition with cutting-edge technology.',
      aboutValSustainability: 'Sustainability',
      aboutValSustainabilityDesc: 'Responsible to the planet, we adopt sustainable practices across our entire value chain.',
      aboutOurStory: 'Our Story',
      aboutOurStoryText: 'LUXORA was born in Lisbon, Portugal, with the vision of making luxury accessible to those who appreciate refinement and sophistication. From day one, our passion for perfect details and the art of creating timeless pieces has guided every decision we make. What started as a small watchmaking workshop quickly became a benchmark brand in the world of luxury fashion and accessories, present in over 25 countries. Every LUXORA piece tells a story of dedication, craftsmanship, and elegance — a story we are proud to share with you.',
      aboutMissionTitle: 'Mission & Values',
      aboutMissionText: 'Our mission is to provide unique experiences through products that reflect excellence, elegance, and sophistication. We believe that true luxury lies in the perfect combination of artisanal tradition and contemporary innovation.',
      aboutCtaTitle: 'Ready to Discover?',
      aboutCtaDesc: 'Explore our collection and find the perfect piece that defines your style.',
      aboutCtaButton: 'Explore Collection',
    },
    es: {
      aboutStatCustomers: 'Clientes',
      aboutStatCountries: 'Países',
      aboutStatProducts: 'Productos',
      aboutStatRating: 'Valoración',
      aboutValExcellence: 'Excelencia',
      aboutValExcellenceDesc: 'Comprometidos con la más alta calidad en cada producto que creamos, desde el diseño hasta la entrega.',
      aboutValIntegrity: 'Integridad',
      aboutValIntegrityDesc: 'Construimos relaciones de confianza con nuestros clientes a través de la transparencia y la honestidad.',
      aboutValInnovation: 'Innovación',
      aboutValInnovationDesc: 'Buscamos constantemente nuevas formas de sorprender, combinando tradición con tecnología de vanguardia.',
      aboutValSustainability: 'Sostenibilidad',
      aboutValSustainabilityDesc: 'Responsables con el planeta, adoptamos prácticas sostenibles en toda nuestra cadena de valor.',
      aboutOurStory: 'Nuestra Historia',
      aboutOurStoryText: 'LUXORA nació en Lisboa, Portugal, con la visión de hacer accesible el lujo para quienes aprecian el refinamiento y la sofisticación. Desde el primer día, nuestra pasión por los detalles perfectos y el arte de crear piezas atemporales ha guiado cada decisión que tomamos. Lo que comenzó como un pequeño taller de relojería rápidamente se convirtió en una marca de referencia en el mundo de la moda y accesorios de lujo, presente en más de 25 países. Cada pieza LUXORA cuenta una historia de dedicación, artesanía y elegancia — una historia que nos enorgullece compartir con usted.',
      aboutMissionTitle: 'Misión y Valores',
      aboutMissionText: 'Nuestra misión es proporcionar experiencias únicas a través de productos que reflejan excelencia, elegancia y sofisticación. Creemos que el verdadero lujo reside en la combinación perfecta entre tradición artesanal e innovación contemporánea.',
      aboutCtaTitle: '¿Listo para Descubrir?',
      aboutCtaDesc: 'Explora nuestra colección y encuentra la pieza perfecta que define tu estilo.',
      aboutCtaButton: 'Explorar Colección',
    },
    fr: {
      aboutStatCustomers: 'Clients',
      aboutStatCountries: 'Pays',
      aboutStatProducts: 'Produits',
      aboutStatRating: 'Évaluation',
      aboutValExcellence: 'Excellence',
      aboutValExcellenceDesc: 'Engagés envers la plus haute qualité dans chaque produit que nous créons, du design à la livraison.',
      aboutValIntegrity: 'Intégrité',
      aboutValIntegrityDesc: 'Nous construisons des relations de confiance avec nos clients à travers la transparence et l\'honnêteté.',
      aboutValInnovation: 'Innovation',
      aboutValInnovationDesc: 'Nous cherchons constamment de nouvelles façons de surprendre, alliant tradition et technologie de pointe.',
      aboutValSustainability: 'Durabilité',
      aboutValSustainabilityDesc: 'Responsables envers la planète, nous adoptons des pratiques durables dans toute notre chaîne de valeur.',
      aboutOurStory: 'Notre Histoire',
      aboutOurStoryText: 'LUXORA est née à Lisbonne, au Portugal, avec la vision de rendre le luxe accessible à ceux qui apprécient le raffinement et la sophistication. Depuis le premier jour, notre passion pour les détails parfaits et l\'art de créer des pièces intemporelles guide chaque décision que nous prenons. Ce qui a commencé comme un petit atelier d\'horlogerie est rapidement devenu une marque de référence dans le monde de la mode et des accessoires de luxe, présente dans plus de 25 pays. Chaque pièce LUXORA raconte une histoire de dévouement, d\'artisanat et d\'élégance — une histoire que nous sommes fiers de partager avec vous.',
      aboutMissionTitle: 'Mission et Valeurs',
      aboutMissionText: 'Notre mission est d\'offrir des expériences uniques à travers des produits qui reflètent l\'excellence, l\'élégance et la sophistication. Nous croyons que le vrai luxe réside dans la combinaison parfaite entre tradition artisanale et innovation contemporaine.',
      aboutCtaTitle: 'Prêt à Découvrir ?',
      aboutCtaDesc: 'Explorez notre collection et trouvez la pièce parfaite qui définit votre style.',
      aboutCtaButton: 'Explorer la Collection',
    },
  };

  const loc = localized[language] ?? localized.pt;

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
          <span className="text-foreground font-medium">{t('aboutTitle')}</span>
        </nav>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-20 md:py-28">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              {t('aboutTitle')}
            </h1>
            <p className="text-lg md:text-xl text-stone-300 max-w-3xl mx-auto leading-relaxed">
              {t('aboutDesc')}
            </p>
          </motion.div>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(255,255,255,0.05),transparent_50%)] pointer-events-none" />
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">{loc.aboutOurStory}</h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              {loc.aboutOurStoryText}
            </p>
          </motion.div>
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* Stats */}
      <section className="py-16 md:py-20 bg-muted/30">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <motion.div key={stat.labelKey} variants={fadeIn}>
                <Card className="text-center border-0 shadow-sm bg-background">
                  <CardContent className="p-6 flex flex-col items-center gap-3">
                    <Icon className="h-8 w-8 text-primary" />
                    <span className="text-3xl md:text-4xl font-bold">{stat.value}</span>
                    <span className="text-sm text-muted-foreground">{loc[stat.labelKey]}</span>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{loc.aboutMissionTitle}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {loc.aboutMissionText}
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
            className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <motion.div key={val.titleKey} variants={fadeIn}>
                  <Card className="h-full border hover:shadow-md transition-shadow">
                    <CardContent className="p-6 flex flex-col items-center text-center gap-4">
                      <div className="rounded-full bg-primary/10 p-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold">{loc[val.titleKey]}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {loc[val.descKey]}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <Separator className="max-w-5xl mx-auto" />

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn} className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">{loc.aboutCtaTitle}</h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              {loc.aboutCtaDesc}
            </p>
            <Button
              size="lg"
              className="gap-2 text-base px-8"
              onClick={() => navigateTo({ page: 'products' })}
            >
              {loc.aboutCtaButton}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
