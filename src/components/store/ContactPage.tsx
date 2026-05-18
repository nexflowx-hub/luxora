'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { getTranslation } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Separator } from '@/components/ui/separator';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle,
  Facebook,
  Instagram,
  Twitter,
  ChevronRight,
} from 'lucide-react';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
};

export default function ContactPage() {
  const { language, navigateTo } = useStore();
  const t = getTranslation(language);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const loc: Record<string, Record<string, string>> = {
    pt: {
      heroTitle: 'Contacte-nos',
      heroDesc: 'Estamos aqui para ajudar. Entre em contacto connosco para qualquer questão ou sugestão.',
      formTitle: 'Formulário de Contacto',
      namePlaceholder: 'O seu nome',
      emailPlaceholder: 'O seu email',
      subjectPlaceholder: 'Assunto',
      messagePlaceholder: 'Escreva a sua mensagem aqui...',
      sendButton: 'Enviar Mensagem',
      successTitle: 'Mensagem Enviada!',
      successDesc: 'Obrigado pelo seu contacto. Responderemos dentro de 24 horas.',
      emailLabel: 'Email',
      phoneLabel: 'Telefone',
      addressLabel: 'Morada',
      addressValue: 'Rua Augusta, 123\n1100-053 Lisboa, Portugal',
      emailValue: 'hello@luxora.pt',
      phoneValue: '+351 21 123 4567',
      hoursTitle: 'Horário de Atendimento',
      hoursWeekdays: 'Segunda a Sexta: 9h - 18h',
      hoursSaturday: 'Sábado: 10h - 14h',
      hoursSunday: 'Domingo: Encerrado',
      socialTitle: 'Redes Sociais',
      mapPlaceholder: 'Mapa — Lisboa, Portugal',
      subjectLabel: 'Assunto',
      messageLabel: 'Mensagem',
    },
    en: {
      heroTitle: 'Contact Us',
      heroDesc: 'We are here to help. Get in touch with us for any questions or suggestions.',
      formTitle: 'Contact Form',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'Your email',
      subjectPlaceholder: 'Subject',
      messagePlaceholder: 'Write your message here...',
      sendButton: 'Send Message',
      successTitle: 'Message Sent!',
      successDesc: 'Thank you for reaching out. We will respond within 24 hours.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      addressLabel: 'Address',
      addressValue: 'Rua Augusta, 123\n1100-053 Lisbon, Portugal',
      emailValue: 'hello@luxora.pt',
      phoneValue: '+351 21 123 4567',
      hoursTitle: 'Business Hours',
      hoursWeekdays: 'Monday to Friday: 9 AM - 6 PM',
      hoursSaturday: 'Saturday: 10 AM - 2 PM',
      hoursSunday: 'Sunday: Closed',
      socialTitle: 'Social Media',
      mapPlaceholder: 'Map — Lisbon, Portugal',
      subjectLabel: 'Subject',
      messageLabel: 'Message',
    },
    es: {
      heroTitle: 'Contáctenos',
      heroDesc: 'Estamos aquí para ayudar. Póngase en contacto con nosotros para cualquier pregunta o sugerencia.',
      formTitle: 'Formulario de Contacto',
      namePlaceholder: 'Su nombre',
      emailPlaceholder: 'Su correo electrónico',
      subjectPlaceholder: 'Asunto',
      messagePlaceholder: 'Escriba su mensaje aquí...',
      sendButton: 'Enviar Mensaje',
      successTitle: '¡Mensaje Enviado!',
      successDesc: 'Gracias por su contacto. Responderemos en 24 horas.',
      emailLabel: 'Correo Electrónico',
      phoneLabel: 'Teléfono',
      addressLabel: 'Dirección',
      addressValue: 'Rua Augusta, 123\n1100-053 Lisboa, Portugal',
      emailValue: 'hello@luxora.pt',
      phoneValue: '+351 21 123 4567',
      hoursTitle: 'Horario de Atención',
      hoursWeekdays: 'Lunes a Viernes: 9h - 18h',
      hoursSaturday: 'Sábado: 10h - 14h',
      hoursSunday: 'Domingo: Cerrado',
      socialTitle: 'Redes Sociales',
      mapPlaceholder: 'Mapa — Lisboa, Portugal',
      subjectLabel: 'Asunto',
      messageLabel: 'Mensaje',
    },
    fr: {
      heroTitle: 'Contactez-nous',
      heroDesc: 'Nous sommes là pour vous aider. Contactez-nous pour toute question ou suggestion.',
      formTitle: 'Formulaire de Contact',
      namePlaceholder: 'Votre nom',
      emailPlaceholder: 'Votre e-mail',
      subjectPlaceholder: 'Sujet',
      messagePlaceholder: 'Écrivez votre message ici...',
      sendButton: 'Envoyer le Message',
      successTitle: 'Message Envoyé !',
      successDesc: 'Merci de nous avoir contactés. Nous répondrons dans les 24 heures.',
      emailLabel: 'E-mail',
      phoneLabel: 'Téléphone',
      addressLabel: 'Adresse',
      addressValue: 'Rua Augusta, 123\n1100-053 Lisbonne, Portugal',
      emailValue: 'hello@luxora.pt',
      phoneValue: '+351 21 123 4567',
      hoursTitle: 'Heures d\'Ouverture',
      hoursWeekdays: 'Lundi au Vendredi : 9h - 18h',
      hoursSaturday: 'Samedi : 10h - 14h',
      hoursSunday: 'Dimanche : Fermé',
      socialTitle: 'Réseaux Sociaux',
      mapPlaceholder: 'Carte — Lisbonne, Portugal',
      subjectLabel: 'Sujet',
      messageLabel: 'Message',
    },
  };

  const l = loc[language] ?? loc.pt;

  const contactSchema = z.object({
    name: z.string().min(2, { message: language === 'pt' ? 'Nome é obrigatório' : 'Name is required' }),
    email: z.string().email({ message: language === 'pt' ? 'Email inválido' : 'Invalid email' }),
    subject: z.string().min(3, { message: language === 'pt' ? 'Assunto é obrigatório' : 'Subject is required' }),
    message: z.string().min(10, { message: language === 'pt' ? 'Mensagem deve ter pelo menos 10 caracteres' : 'Message must be at least 10 characters' }),
  });

  const form = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
    },
  });

  const onSubmit = () => {
    setIsSubmitted(true);
  };

  const contactCards = [
    { icon: Mail, label: l.emailLabel, value: l.emailValue, href: `mailto:${l.emailValue}` },
    { icon: Phone, label: l.phoneLabel, value: l.phoneValue, href: `tel:+351211234567` },
    { icon: MapPin, label: l.addressLabel, value: l.addressValue, href: undefined },
  ];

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
          <span className="text-foreground font-medium">{t('contactTitle')}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="relative bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 text-white py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <motion.div {...fadeIn}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">{l.heroTitle}</h1>
            <p className="text-stone-300 text-lg max-w-2xl mx-auto">{l.heroDesc}</p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16">
        <div className="max-w-5xl mx-auto px-4 grid lg:grid-cols-5 gap-10">
          {/* Contact Form */}
          <motion.div {...fadeIn} className="lg:col-span-3">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-6">{l.formTitle}</h2>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <CheckCircle className="h-16 w-16 text-green-500 mb-4" />
                    <h3 className="text-xl font-semibold mb-2">{l.successTitle}</h3>
                    <p className="text-muted-foreground">{l.successDesc}</p>
                  </motion.div>
                ) : (
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('firstName')}</FormLabel>
                              <FormControl>
                                <Input placeholder={l.namePlaceholder} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>{t('email')}</FormLabel>
                              <FormControl>
                                <Input type="email" placeholder={l.emailPlaceholder} {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      </div>
                      <FormField
                        control={form.control}
                        name="subject"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{l.subjectLabel}</FormLabel>
                            <FormControl>
                              <Input placeholder={l.subjectPlaceholder} {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{l.messageLabel}</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={l.messagePlaceholder}
                                rows={5}
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Button type="submit" size="lg" className="gap-2 w-full sm:w-auto">
                        <Send className="h-4 w-4" />
                        {l.sendButton}
                      </Button>
                    </form>
                  </Form>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Contact Info Cards */}
            {contactCards.map((card) => {
              const Icon = card.icon;
              const content = (
                <Card key={card.label} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-5 flex items-start gap-4">
                    <div className="rounded-full bg-primary/10 p-3 shrink-0">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium mb-1">{card.label}</p>
                      <p className="text-sm text-muted-foreground whitespace-pre-line">{card.value}</p>
                    </div>
                  </CardContent>
                </Card>
              );
              return card.href ? (
                <a key={card.label} href={card.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={card.label}>{content}</div>
              );
            })}

            {/* Business Hours */}
            <Card>
              <CardContent className="p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="rounded-full bg-primary/10 p-3">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{l.hoursTitle}</h3>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>{l.hoursWeekdays}</p>
                  <p>{l.hoursSaturday}</p>
                  <p>{l.hoursSunday}</p>
                </div>
              </CardContent>
            </Card>

            {/* Social Media */}
            <Card>
              <CardContent className="p-5">
                <h3 className="font-semibold mb-4">{l.socialTitle}</h3>
                <div className="flex gap-3">
                  <a
                    href="#"
                    aria-label="Facebook"
                    className="rounded-full bg-muted p-2.5 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Facebook className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    aria-label="Instagram"
                    className="rounded-full bg-muted p-2.5 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Instagram className="h-5 w-5" />
                  </a>
                  <a
                    href="#"
                    aria-label="Twitter"
                    className="rounded-full bg-muted p-2.5 hover:bg-primary/10 hover:text-primary transition-colors"
                  >
                    <Twitter className="h-5 w-5" />
                  </a>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="pb-16">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div {...fadeIn}>
            <div className="w-full h-64 md:h-80 bg-muted rounded-xl flex items-center justify-center border-2 border-dashed border-muted-foreground/20">
              <div className="text-center">
                <MapPin className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground font-medium">{l.mapPlaceholder}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
