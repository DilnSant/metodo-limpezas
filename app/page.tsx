"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Clock,
  Sparkles,
  Building2,
  Stethoscope,
  Briefcase,
  Layers,
  Award,
  Users2,
  FileCheck,
  Receipt,
  CreditCard,
  ChevronRight,
  Menu,
  X,
  Phone,
  MessageCircle,
  Play,
  HelpCircle,
  MapPin,
  Check,
  ArrowRight,
  XCircle,
  AlertTriangle,
  Star,
  PackageCheck,
  ThumbsUp,
  UserCheck,
  CalendarCheck,
  BadgeCheck,
  Quote,
  CheckCheck,
  Shield,
  Wrench,
  Building,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import LeadForm from "@/components/LeadForm"
import FloatingWhatsApp from "@/components/FloatingWhatsApp"

export default function MetodoLimpezasPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const defaultWhatsAppLink =
    "https://wa.me/5548988482877?text=Olá!+Gostaria+de+informações+sobre+os+serviços+do+Método+D+Limpezas."
  
  const getWhatsAppPlanLink = (plano: string) =>
    `https://wa.me/5548988482877?text=${encodeURIComponent(`Olá! Gostaria de saber mais e solicitar um orçamento para o ${plano}.`)}`

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col font-sans selection:bg-brand-blue selection:text-white">
      {/* Botão flutuante WhatsApp */}
      <FloatingWhatsApp />

      {/* Top Banner Corporativo com Cidades - Topbar Fina com Detalhe Dourado em Negrito */}
      <div className="bg-[#060D1E] text-slate-100 py-1.5 px-4 text-xs font-bold border-b border-amber-500/20">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left font-bold">
          <div className="flex items-center gap-2 font-bold">
            <span className="inline-flex items-center gap-1.5 font-bold text-amber-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              Grande Florianópolis:
            </span>
            <span className="text-white font-bold">São José • Florianópolis • Palhoça • Biguaçu</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-slate-100 text-xs font-bold">
            <span className="font-bold text-white">Contrato PJ com NF-e e Boleto</span>
            <span className="text-amber-400 font-bold">•</span>
            <span className="text-amber-400 font-bold tracking-wide">Mais que limpeza, um método!</span>
          </div>
        </div>
      </div>

      {/* Header Fixo Escuro Corporativo (Opção B) */}
      <header className="sticky top-0 z-40 bg-gradient-to-b from-[#000918] to-[#02122D] border-b border-slate-800/60 shadow-[0_4px_20px_rgba(0,0,0,0.45)]">
        <div className="w-full max-w-[1536px] mx-auto pl-0 pr-4 sm:pr-6 h-20 md:h-[88px] flex items-center justify-between gap-2 lg:gap-4">
          {/* Logo com Slogan aumentado em 30% e Efeito de Zoom 30% no Hover */}
          <Link
            href="/"
            className="relative z-30 flex items-center flex-shrink-0 h-full m-0 p-0 mr-2 lg:mr-6 group focus:outline-none self-stretch"
            aria-label="Método Limpezas - Página Inicial"
          >
            <div className="overflow-visible flex items-center h-full p-0 m-0">
              <Image
                src="/images/logo site.webp"
                alt="Método Limpezas - Mais que limpeza, um método!"
                width={312}
                height={91}
                priority
                className="h-full w-auto object-contain object-left origin-left transition-transform duration-300 ease-in-out group-hover:scale-[1.3] drop-shadow-none mix-blend-lighten"
              />
            </div>
          </Link>

          {/* Navegação Desktop em 1 única linha com links brancos e hover dourado */}
          <nav className="hidden xl:flex items-center gap-4 2xl:gap-6 text-xs 2xl:text-sm font-medium text-slate-100 whitespace-nowrap flex-shrink-0">
            <Link href="#metodo" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              O Método
            </Link>
            <Link href="#servicos" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Serviços
            </Link>
            <Link href="#planos" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Planos & Garantias
            </Link>
            <Link href="#ambientes" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Ambientes
            </Link>
            <Link href="#predios" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Prédios Atendidos
            </Link>
            <Link href="#depoimentos" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Depoimentos
            </Link>
            <Link href="#diferenciais" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Diferenciais PJ
            </Link>
            <Link href="#contato" className="hover:text-amber-400 transition-colors whitespace-nowrap">
              Orçamento
            </Link>
          </nav>

          {/* Ações Header Desktop */}
          <div className="hidden md:flex items-center gap-2.5 2xl:gap-3 flex-shrink-0 whitespace-nowrap">
            <a
              href={defaultWhatsAppLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-100 hover:text-white px-3.5 py-2.5 rounded-lg bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-all whitespace-nowrap shadow-sm"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              (48) 98848-2877
            </a>

            <Link href="#contato" className="whitespace-nowrap">
              <Button className="bg-[#E5A93B] hover:bg-[#D4AF37] text-[#071224] font-black text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg shadow-[0_2px_14px_rgba(229,169,59,0.35)] transition-all hover:scale-105 active:scale-95 whitespace-nowrap border border-amber-300/40">
                Visita Técnica Gratuita
              </Button>
            </Link>
          </div>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 text-slate-200 hover:text-amber-400 focus:outline-none flex-shrink-0"
            aria-label="Abrir Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#010A1B] border-b border-slate-800/60 px-6 py-6 space-y-4 shadow-2xl">
            <Link
              href="#metodo"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              O Método
            </Link>
            <Link
              href="#servicos"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Serviços Especializados
            </Link>
            <Link
              href="#planos"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Planos & Garantias
            </Link>
            <Link
              href="#ambientes"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Ambientes Atendidos
            </Link>
            <Link
              href="#predios"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Prédios Atendidos
            </Link>
            <Link
              href="#depoimentos"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Depoimentos de Clientes
            </Link>
            <Link
              href="#diferenciais"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-base font-semibold text-slate-100 hover:text-amber-400"
            >
              Diferenciais PJ
            </Link>
            <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
              <Link
                href="#contato"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full py-3.5 text-center bg-[#E5A93B] hover:bg-[#D4AF37] text-[#071224] font-black rounded-lg shadow-md"
              >
                Solicitar Visita Técnica Gratuita
              </Link>
              <a
                href={defaultWhatsAppLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 text-center bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                Falar no WhatsApp
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO SECTION EDITORIAL & CORPORATIVA */}
      <section className="relative overflow-hidden pt-12 pb-18 lg:pt-16 lg:pb-24 bg-gradient-to-b from-slate-100/90 via-[#F8FAFC] to-[#F1F5F9]">
        {/* Halos radiais sutis de iluminação atmosférica */}
        <div className="absolute top-0 left-1/3 -translate-x-1/2 w-[700px] h-[450px] bg-sky-200/20 blur-[130px] pointer-events-none rounded-full" />
        <div className="absolute top-1/4 right-0 w-[500px] h-[350px] bg-slate-300/20 blur-[120px] pointer-events-none rounded-full" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Texto Hero */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200/90 text-sky-800 text-xs font-bold tracking-wide shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
                MÉTODO D LIMPEZAS • LIMPEZA CORPORATIVA B2B
              </div>

              {/* H1 */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[54px] font-black text-slate-900 leading-[1.14] tracking-tight">
                Seu ambiente é a{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#004A6F] via-[#0284C7] to-[#0369A1]">
                  nossa especialidade.
                </span>
              </h1>

              {/* Subtítulo */}
              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                <strong className="text-slate-900 font-semibold">Onde confiança e método se encontram!</strong> Realizamos limpeza profissional recorrente para escritórios e consultórios com <strong className="text-slate-900 font-semibold">atendimento personalizado e exclusivo</strong>: profissional com <strong className="text-slate-900 font-semibold">pessoa fixa</strong> (sem rotatividade), <strong className="text-slate-900 font-semibold">garantia de assiduidade no dia e hora do agendamento</strong>, insumos e equipamentos inclusos, supervisão periódica e reposição garantida.
              </p>

              {/* Dashboard Rápido de Destaques Operacionais */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200/80 p-3 rounded-xl shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                  <UserCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                  <span>Pessoa Fixa (Sem Rotatividade)</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200/80 p-3 rounded-xl shadow-[0_2px_8px_rgba(15,23,42,0.04)]">
                  <CalendarCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                  <span>Assiduidade no Dia e Hora</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 bg-white border border-slate-200/80 p-3 rounded-xl shadow-[0_2px_8px_rgba(15,23,42,0.04)] col-span-2 sm:col-span-1">
                  <PackageCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                  <span>Produtos Inclusos & NF-e</span>
                </div>
              </div>

              {/* Botões de Conversão */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-3">
                <Link href="#contato" className="flex-1 sm:flex-none">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto bg-[#0B132B] hover:bg-[#004A6F] text-white font-extrabold text-sm uppercase tracking-wider px-8 py-4 rounded-xl shadow-[0_8px_20px_-4px_rgba(11,19,43,0.3)] transition-all flex items-center justify-center gap-2 border border-sky-800/40"
                  >
                    <Calendar className="w-4 h-4 text-sky-400" />
                    Agendar Visita Técnica Gratuita
                  </Button>
                </Link>

                <a
                  href={defaultWhatsAppLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none"
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto bg-white border-slate-300 hover:bg-slate-100 text-slate-800 font-bold text-sm px-7 py-4 rounded-xl shadow-sm transition-all flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-600" />
                    Falar com a Equipe no WhatsApp
                  </Button>
                </a>
              </div>

              <p className="text-xs text-slate-500 flex items-center gap-2 pt-1 font-medium">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                Atendimento presencial em São José, Florianópolis, Palhoça e Biguaçu (SC).
              </p>
            </div>

            {/* DASHBOARD HERO COM ELEVAÇÃO & PROFUNDIDADE */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-[0_16px_40px_-8px_rgba(15,23,42,0.12)]">
                  {/* Foto Operacional */}
                  <div className="relative">
                    <Image
                      src="/images/equipe-hero.png"
                      alt="Equipe Profissional Método Limpezas"
                      width={800}
                      height={550}
                      priority
                      className="w-full h-auto object-cover transform hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="absolute top-3 right-3 bg-white/95 border border-slate-200 rounded-full px-3 py-1 text-[11px] font-bold text-slate-800 backdrop-blur flex items-center gap-1.5 shadow-md">
                      <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      Atendimento Exclusivo B2B
                    </div>
                  </div>

                  {/* DASHBOARD / PAINEL OPERACIONAL */}
                  <div className="p-5 bg-white border-t border-slate-100 space-y-3.5">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-[11px] uppercase tracking-wider font-bold text-sky-700 block">
                          Nosso Foco Principal
                        </span>
                        <h4 className="text-sm font-extrabold text-slate-900">
                          Atendimento Personalizado com Pessoa Fixa
                        </h4>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold">
                        <Check className="w-3 h-3 text-emerald-600" /> Sem Rotatividade
                      </span>
                    </div>

                    {/* Métricas / Garantias do Dashboard */}
                    <div className="grid grid-cols-2 gap-2.5 text-xs">
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                        <div className="text-brand-blue font-bold flex items-center gap-1.5 mb-1">
                          <UserCheck className="w-3.5 h-3.5" /> Profissional Dedicado
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          Mesma pessoa no seu imóvel, gerando confiança e rotina contínua.
                        </p>
                      </div>

                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80">
                        <div className="text-brand-blue font-bold flex items-center gap-1.5 mb-1">
                          <Clock className="w-3.5 h-3.5" /> Assiduidade Garantida
                        </div>
                        <p className="text-[11px] text-slate-600 leading-relaxed">
                          Presença pontual no dia e no horário do agendamento alinhado.
                        </p>
                      </div>
                    </div>

                    <div className="pt-1 flex items-center justify-between text-[11px] text-slate-500 font-medium">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Supervisão periódica ativa
                      </span>
                      <span className="flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-brand-blue" />
                        Reposição em caso de ausência
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO NOVO: O MÉTODO (PROCESSO EM 4 ETAPAS TÉCNICAS) */}
      <section id="metodo" className="py-20 bg-white border-t border-slate-200/80 relative">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5 text-brand-blue" />
              Engenharia Operacional
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              O Método D Limpezas: Como Funciona na Prática
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Não entregamos apenas limpeza. Implementamos uma rotina estruturada de higienização técnica que funciona sem que sua empresa precise perder tempo administrando materiais ou faltas.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Etapa 1 */}
            <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-blue font-black flex items-center justify-center text-lg mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  01
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Diagnóstico Técnico Gratuito</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Avaliamos presencialmente seu imóvel na Grande Florianópolis: metragens, tipos de piso, banheiros, circulação e necessidades específicas da rotina.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-sky-700 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-brand-blue" /> Sem custo ou compromisso
              </div>
            </div>

            {/* Etapa 2 */}
            <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-blue font-black flex items-center justify-center text-lg mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  02
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Pessoa Fixa & Insumos Inclusos</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Designamos uma profissional dedicada (sem rotatividade) e fornecemos 100% dos produtos químicos profissionais, panos e maquinários adequados.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-sky-700 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-brand-blue" /> Elimina compras no atacado
              </div>
            </div>

            {/* Etapa 3 */}
            <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-blue font-black flex items-center justify-center text-lg mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  03
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Execução com Checklist Rígido</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Atendimento rigoroso no dia e horário combinados. Sanitização contínua de superfícies de contato, assepsia em clínicas e discrição em escritórios.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-sky-700 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-brand-blue" /> Padrão constante a cada visita
              </div>
            </div>

            {/* Etapa 4 */}
            <div className="bg-[#F8FAFC] border border-slate-200/90 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-brand-blue font-black flex items-center justify-center text-lg mb-5 shadow-sm group-hover:scale-105 transition-transform">
                  04
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Supervisão & Reposição em Ausências</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Supervisão operacional periódica e cobertura imediata por equipe substituta caso ocorra atestado ou falta, mantendo sua empresa sempre assistida.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200/80 text-[11px] text-sky-700 font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5 text-brand-blue" /> Continuidade 100% garantida
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO NOVO: SERVIÇOS ESPECIALIZADOS */}
      <section id="servicos" className="py-20 bg-[#F1F5F9] border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Briefcase className="w-3.5 h-3.5 text-brand-blue" />
              Soluções Sob Medida
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Serviços de Higienização Corporativa
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Atendemos diferentes perfis de negócios com procedimentos técnicos específicos para cada segmento e nível de circulação.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Serviço 1 */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-brand-blue mb-4">
                  <Briefcase className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Escritórios & Coworkings</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Manutenção contínua de salas de reunião, estações de trabalho, copas e sanitários. Discrição profissional e respeito total à confidencialidade de documentos.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Preservação de equipamentos de TI</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Coleta seletiva e organização</li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] font-bold text-brand-blue">
                Rotina: 1x, 2x por semana ou diária
              </div>
            </div>

            {/* Serviço 2 */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-brand-blue mb-4">
                  <Stethoscope className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Clínicas & Consultórios</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Rigor sanitário e assepsia profunda em consultórios médicos, odontológicos e estéticos. Aplicação de bactericidas profissionais e controle microbiológico.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Sanitização de macas e cadeiras</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Assepsia de banheiros de pacientes</li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] font-bold text-brand-blue">
                Conformidade com padrões de saúde
              </div>
            </div>

            {/* Serviço 3 */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-brand-blue mb-4">
                  <Building2 className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Condomínios & Sedes</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Conservação de áreas sociais de prédios executivos, recepções, halls de entrada, elevadores e garagens, garantindo excelente primeira impressão.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Vidros de recepção e inox</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Alta circulação de visitantes</li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] font-bold text-brand-blue">
                Atendimento por turnos ou diário
              </div>
            </div>

            {/* Serviço 4 */}
            <div className="bg-white border border-slate-200/90 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-brand-blue/30 transition-all flex flex-col justify-between">
              <div>
                <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-brand-blue mb-4">
                  <Wrench className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 mb-2">Limpeza Pós-Obra & Pesada</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  Higienização técnica pré-mudança ou pós-reforma comercial. Remoção minuciosa de poeira fina, resíduos de gesso, tinta e tratamento especializado de pisos.
                </p>
                <ul className="space-y-1.5 text-xs text-slate-700">
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Maquinário profissional de sucção</li>
                  <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Espaço 100% pronto para uso</li>
                </ul>
              </div>
              <div className="pt-4 mt-4 border-t border-slate-100 text-[11px] font-bold text-brand-blue">
                Atendimento pontual sob demanda
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 3: PLANOS & GARANTIAS (REESTRUTURADOS) */}
      <section id="planos" className="py-20 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <PackageCheck className="w-3.5 h-3.5 text-brand-blue" />
              Frequências Inteligentes
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Planos Desenhados para a Realidade da Sua Empresa
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Solicite uma visita técnica gratuita e receba seu orçamento personalizado. Todos os planos contam com dias e horários alinhados diretamente com a sua operação.
            </p>
          </div>

          {/* BLOCO GLOBAL: INCLUSO E GARANTIDO EM TODOS OS PLANOS */}
          <div className="max-w-5xl mx-auto mb-12 p-6 md:p-8 rounded-2xl bg-gradient-to-r from-sky-50/50 via-white to-sky-50/40 border border-sky-200/80 shadow-[0_8px_30px_rgba(15,23,42,0.06)] relative overflow-hidden">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-200/70 pb-5 mb-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-sky-800">
                  <BadgeCheck className="w-4 h-4 text-brand-blue" />
                  Garantia Exclusiva Método Limpezas
                </span>
                <h3 className="text-xl md:text-2xl font-black text-slate-900 mt-1">
                  Incluso e Garantido em Todos os Planos
                </h3>
              </div>
              <span className="text-xs px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-800 font-bold shadow-sm">
                Padrão Corporativo em Qualquer Frequência
              </span>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <UserCheck className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Pessoa Fixa (Sem Rotatividade)</strong>
                  <span className="text-slate-600 text-[11px]">Profissional exclusivo(a) que já conhece a sua rotina e particularidades.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <Clock className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Garantia de Assiduidade</strong>
                  <span className="text-slate-600 text-[11px]">Presença pontual no dia e horário previamente definidos e alinhados.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <PackageCheck className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Produtos & Equipamentos Inclusos</strong>
                  <span className="text-slate-600 text-[11px]">Insumos químicos e maquinários profissionais fornecidos por nós.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <FileCheck className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Supervisão Periódica Ativa</strong>
                  <span className="text-slate-600 text-[11px]">Acompanhamento regular com checklist operacional de padrão assinado.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Reposição Imediata em Faltas</strong>
                  <span className="text-slate-600 text-[11px]">Em caso de atestado ou licença, nossa equipe garante a cobertura ágil.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <Receipt className="w-4 h-4 text-brand-blue flex-shrink-0 mt-0.5" />
                <div>
                  <strong className="text-slate-900 block font-semibold">Contrato PJ, NF-e & Boleto</strong>
                  <span className="text-slate-600 text-[11px]">Relação formal, emissão pontual de Nota Fiscal e pagamento facilitado.</span>
                </div>
              </div>
            </div>
          </div>

          {/* OS 3 CARDS DE PLANOS SUCINTOS E DIRETOS */}
          <div className="grid lg:grid-cols-3 gap-6 items-stretch max-w-5xl mx-auto">
            {/* PLANO 1: PLANO DINÂMICO (MAIS ESCOLHIDO / RECOMENDADO) */}
            <div className="bg-white border-2 border-brand-blue rounded-2xl p-7 flex flex-col justify-between shadow-[0_12px_36px_-6px_rgba(2,132,199,0.18)] relative order-1 lg:order-2 transform lg:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#0B132B] text-sky-300 px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider shadow-md flex items-center gap-1.5 border border-sky-500/40">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> Mais Escolhido
              </div>

              <div>
                <div className="mb-4 mt-2">
                  <span className="text-xs font-bold uppercase text-brand-blue tracking-wider">Rotina Intermediária</span>
                  <h3 className="text-2xl font-black text-slate-900 mt-1">Plano Dinâmico</h3>
                  <p className="text-xs text-sky-700 font-semibold mt-1">Visitas 2x por semana</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Perfeito para escritórios e consultórios com rotinas constantes e excelente custo-benefício.
                  </p>
                </div>

                <div className="py-3 px-4 bg-sky-50/60 rounded-xl border border-sky-200/80 my-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <Clock className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Frequência:</strong> 2ª e 4ª ou 3ª e 5ª</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <CalendarCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Dias e horários:</strong> Definidos e alinhados com o cliente</span>
                  </div>
                  <div className="text-xs text-slate-500 pt-1 border-t border-sky-200/60">
                    <strong>Valor:</strong> sob consulta personalizada
                  </div>
                </div>

                <div className="text-xs text-slate-600 mb-6 space-y-2">
                  <p className="text-slate-900 font-medium flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Equilíbrio ideal entre frequência, custo e limpeza constante
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Conta com todas as garantias exclusivas (pessoa fixa, insumos inclusos e reposição).
                  </p>
                </div>
              </div>

              <a
                href={getWhatsAppPlanLink("Plano Dinâmico (2x por semana)")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-[#0B132B] hover:bg-[#004A6F] text-white font-black py-3.5 rounded-xl shadow-md transition-all text-sm border border-sky-700/40">
                  Quero esse plano
                </Button>
              </a>
            </div>

            {/* PLANO 2: PLANO DIÁRIO */}
            <div className="bg-white border border-slate-200/90 hover:border-brand-blue/40 rounded-2xl p-7 flex flex-col justify-between transition-all shadow-sm hover:shadow-md order-2 lg:order-1">
              <div>
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Alto Fluxo de Pessoas</span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">Plano Diário</h3>
                  <p className="text-xs text-sky-700 font-semibold mt-1">Frequência Inteligente</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Ideal para empresas com alto fluxo de clientes ou que exigem padrão máximo de limpeza diária.
                  </p>
                </div>

                <div className="py-3 px-4 bg-slate-50 rounded-xl border border-slate-200 my-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <Clock className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Frequência:</strong> Segunda a sexta-feira</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <CalendarCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Horários:</strong> Definidos e alinhados com o cliente</span>
                  </div>
                  <div className="text-xs text-slate-500 pt-1 border-t border-slate-200">
                    <strong>Valor:</strong> sob consulta personalizada
                  </div>
                </div>

                <div className="text-xs text-slate-600 mb-6 space-y-2">
                  <p className="text-slate-900 font-medium flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Sanitização diária contínua de banheiros, recepção e estações
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Conta com todas as garantias exclusivas (pessoa fixa, insumos inclusos e reposição).
                  </p>
                </div>
              </div>

              <a
                href={getWhatsAppPlanLink("Plano Diário (Segunda a Sexta)")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-slate-900 hover:bg-brand-blue text-white font-bold py-3.5 rounded-xl transition-all">
                  Quero esse plano
                </Button>
              </a>
            </div>

            {/* PLANO 3: PLANO ESSENCIAL */}
            <div className="bg-white border border-slate-200/90 hover:border-brand-blue/40 rounded-2xl p-7 flex flex-col justify-between transition-all shadow-sm hover:shadow-md order-3">
              <div>
                <div className="mb-4">
                  <span className="text-xs font-bold uppercase text-slate-500 tracking-wider">Pouca Movimentação Diária</span>
                  <h3 className="text-2xl font-bold text-slate-900 mt-1">Plano Essencial</h3>
                  <p className="text-xs text-sky-700 font-semibold mt-1">1 visita por semana</p>
                  <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                    Para empresas que precisam de higienização periódica profunda e apresentam menor movimentação diária.
                  </p>
                </div>

                <div className="py-3 px-4 bg-slate-50 rounded-xl border border-slate-200 my-4 space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <Clock className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Frequência:</strong> 1x por semana (ex: Sexta-feira)</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-800">
                    <CalendarCheck className="w-4 h-4 text-brand-blue flex-shrink-0" />
                    <span><strong>Dia e horário:</strong> Definidos e alinhados com o cliente</span>
                  </div>
                  <div className="text-xs text-slate-500 pt-1 border-t border-slate-200">
                    <strong>Valor:</strong> sob consulta personalizada
                  </div>
                </div>

                <div className="text-xs text-slate-600 mb-6 space-y-2">
                  <p className="text-slate-900 font-medium flex items-center gap-2">
                    <Check className="w-4 h-4 text-emerald-600" />
                    Manutenção semanal pontual e profunda do seu espaço comercial
                  </p>
                  <p className="text-slate-500 text-[11px]">
                    Conta com todas as garantias exclusivas (pessoa fixa, insumos inclusos e reposição).
                  </p>
                </div>
              </div>

              <a
                href={getWhatsAppPlanLink("Plano Essencial (1x por semana)")}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button className="w-full bg-slate-900 hover:bg-brand-blue text-white font-bold py-3.5 rounded-xl transition-all">
                  Quero esse plano
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 4: AMBIENTES ATENDIDOS */}
      <section id="ambientes" className="py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Briefcase className="w-3.5 h-3.5 text-brand-blue" />
              Nossos Clientes
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Ambientes Corporativos & Clínicas Atendidas
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Conheça os tipos de espaços que confiam no Método Limpezas para manter suas operações impecáveis todos os dias.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Ambiente 1 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/adv__01.jpeg"
                  alt="Limpeza em Escritório de Advocacia"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Advocacia & Jurídico
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Escritórios de Advocacia</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Salas de reunião para clientes e diretoria com discrição absoluta, pessoa fixa de confiança e preservação de documentos confidenciais.
                </p>
              </div>
            </div>

            {/* Ambiente 2 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/contabilidade-biaggi.jpg"
                  alt="Limpeza em Escritório de Contabilidade"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Contabilidade & Finanças
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Empresas Contábeis e Consultorias</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Estações de trabalho, copas e sanitários impecáveis sem interferir no ritmo produtivo das equipes técnicas.
                </p>
              </div>
            </div>

            {/* Ambiente 3 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/escritorioarquitetura6-3515111303.jpg"
                  alt="Limpeza em Escritório de Arquitetura"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Arquitetura & Engenharia
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Escritórios de Arquitetura e Design</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Cuidado especial com pisos nobres, mesas de projetos e recepções modernas que exigem estética e limpeza visual impecável.
                </p>
              </div>
            </div>

            {/* Ambiente 4 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/18.jpg"
                  alt="Limpeza em Clínicas e Consultórios"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Saúde & Consultórios
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Consultórios Médicos & Odontológicos</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Rigorosa assepsia de superfícies de contato contínuo, macas, sanitários de pacientes e aplicação de bactericidas profissionais homologados.
                </p>
              </div>
            </div>

            {/* Ambiente 5 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/Escritorio-classico-ou-moderno-f.png"
                  alt="Salas Executivas e Coworking"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Salas Corporativas
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Espaços Executivos & Coworkings</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Atendimento em horários flexíveis, antes ou depois do expediente, garantindo que tudo esteja preparado para as reuniões.
                </p>
              </div>
            </div>

            {/* Ambiente 6 */}
            <div className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/ambientes/10.jpg"
                  alt="Clínicas de Estética e Terapias"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded bg-white/95 text-slate-900 text-xs font-bold shadow-sm">
                  Estética & Terapias
                </span>
              </div>
              <div className="p-5">
                <h4 className="text-base font-bold text-slate-900 mb-2">Clínicas de Estética & Fisioterapia</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Higienização sensorial agradável e controle microbiológico em salas de procedimentos, macas e recepções aconchegantes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 5: PRÉDIOS ATENDIDOS NA GRANDE FLORIANÓPOLIS */}
      <section id="predios" className="py-20 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Building2 className="w-3.5 h-3.5 text-brand-blue" />
              Presença Regional
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              Prédios Executivos Atendidos pela Método Limpezas
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Atuamos nos principais centros empresariais e condomínios corporativos da Grande Florianópolis, garantindo atendimento próximo e ágil.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Prédio 1 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/Black_Office_Class_-_Estreito-Florian_polis.jpg"
                  alt="Black Office Class - Estreito, Florianópolis"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Estreito, Florianópolis - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">Black Office Class</h4>
                <p className="text-xs text-slate-500 mt-1">Centro executivo de referência na parte continental de Florianópolis.</p>
              </div>
            </div>

            {/* Prédio 2 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/Centro_Executivo_Imperatriz_-_Estreito-Florian_polis.png"
                  alt="Centro Executivo Imperatriz - Estreito, Florianópolis"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Estreito, Florianópolis - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">Centro Executivo Imperatriz</h4>
                <p className="text-xs text-slate-500 mt-1">Condomínio empresarial com escritórios de tecnologia e consultórios.</p>
              </div>
            </div>

            {/* Prédio 3 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/Empresarial_Terra_Firme_-_Barreiros-S_o_Jos_.jpg"
                  alt="Empresarial Terra Firme - Barreiros, São José"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Barreiros, São José - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">Empresarial Terra Firme</h4>
                <p className="text-xs text-slate-500 mt-1">Polo empresarial estratégico em São José, próximo a centros logísticos e de serviços.</p>
              </div>
            </div>

            {/* Prédio 4 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/Globo_Tower_-_Canto-Florian_polis.jpg"
                  alt="Globo Tower - Canto, Florianópolis"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Canto, Florianópolis - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">Globo Tower</h4>
                <p className="text-xs text-slate-500 mt-1">Empreendimento comercial moderno com escritórios corporativos e advocacias.</p>
              </div>
            </div>

            {/* Prédio 5 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/Office_Green_-_Pedra_Branca-Palho_a.png"
                  alt="Office Green - Pedra Branca, Palhoça"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Pedra Branca, Palhoça - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">Office Green</h4>
                <p className="text-xs text-slate-500 mt-1">Edifício sustentável no coração da Cidade Criativa Pedra Branca em Palhoça.</p>
              </div>
            </div>

            {/* Prédio 6 */}
            <div className="bg-[#F8FAFC] rounded-2xl overflow-hidden border border-slate-200/90 hover:border-brand-blue/40 transition-all group shadow-sm hover:shadow-md">
              <div className="relative h-56 w-full overflow-hidden bg-slate-100">
                <Image
                  src="/images/predios/The_Office_Avenida_-_Centro-Florian_polis.jpeg"
                  alt="The Office Avenida - Centro, Florianópolis"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1.5 text-sky-700 text-xs font-semibold mb-1">
                  <MapPin className="w-3.5 h-3.5 text-brand-blue" /> Centro, Florianópolis - SC
                </div>
                <h4 className="text-base font-bold text-slate-900">The Office Avenida</h4>
                <p className="text-xs text-slate-500 mt-1">Localização central com salas corporativas, clínicas e sedes administrativas.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6: DEPOIMENTOS DE CLIENTES */}
      <section id="depoimentos" className="py-20 bg-[#F1F5F9] border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <ThumbsUp className="w-3.5 h-3.5 text-brand-blue" />
              Experiência Real
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
              O Que Nossos Clientes Valorizam no Método Limpezas
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Confira como nosso foco em pessoa fixa, assiduidade rigorosa, insumos inclusos e formalização resolve as dores do dia a dia corporativo.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Depoimento 1 */}
            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-brand-blue/30 transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-sky-200 mb-2" />
                <p className="text-xs md:text-sm text-slate-700 italic leading-relaxed mb-6">
                  &ldquo;O maior alívio foi ter uma <strong className="text-slate-900 font-semibold">pessoa fixa de confiança</strong> que já conhece a nossa rotina. Antes, cada semana vinha uma profissional diferente e tínhamos receio com documentos e chaves. O Método Limpezas trouxe segurança e estabilidade para o nosso escritório.&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <strong className="text-slate-900 text-sm block font-bold">Dr. Marcelo Mendonça</strong>
                <span className="text-xs text-sky-800 font-semibold block">Sócio em Advocacia Corporativa</span>
                <span className="text-[11px] text-slate-500">Ed. The Office Avenida • Centro, Florianópolis</span>
              </div>
            </div>

            {/* Depoimento 2 */}
            <div className="p-7 rounded-2xl bg-white border-2 border-brand-blue/40 hover:border-brand-blue transition-all flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-brand-blue/30 mb-2" />
                <p className="text-xs md:text-sm text-slate-700 italic leading-relaxed mb-6">
                  &ldquo;Em uma clínica médica, o rigor sanitário é inegociável. Elas cumprem rigorosamente os <strong className="text-slate-900 font-semibold">dias e horários agendados</strong> e nunca mais precisamos nos preocupar em comprar produtos ou panos. Os insumos profissionais deles deixam o consultório sempre impecável.&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <strong className="text-slate-900 text-sm block font-bold">Dra. Camila Schlemper</strong>
                <span className="text-xs text-sky-800 font-semibold block">Diretora Clínica e Médica</span>
                <span className="text-[11px] text-slate-500">Black Office Class • Estreito, Florianópolis</span>
              </div>
            </div>

            {/* Depoimento 3 */}
            <div className="p-7 rounded-2xl bg-white border border-slate-200/90 hover:border-brand-blue/30 transition-all flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <Quote className="w-8 h-8 text-sky-200 mb-2" />
                <p className="text-xs md:text-sm text-slate-700 italic leading-relaxed mb-6">
                  &ldquo;Com outras terceirizadas, se a funcionária faltava, ficávamos desassistidos. Com o Método, a <strong className="text-slate-900 font-semibold">garantia de reposição imediata</strong> funciona de verdade. Além disso, o contrato PJ é transparente, a nota fiscal vem sempre no prazo e o faturamento por boleto é direto com nosso financeiro.&rdquo;
                </p>
              </div>
              <div className="pt-4 border-t border-slate-100">
                <strong className="text-slate-900 text-sm block font-bold">Rodrigo Bittencourt</strong>
                <span className="text-xs text-sky-800 font-semibold block">Gerente Administrativo de Tecnologia</span>
                <span className="text-[11px] text-slate-500">Ed. Office Green • Pedra Branca, Palhoça</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 7: O ANTES E O DEPOIS */}
      <section id="perfil" className="py-20 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-xs font-bold uppercase tracking-wider mb-3">
              Mais que limpeza, um método!
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              O que muda no seu dia a dia ao adotar o Método Limpezas
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl mx-auto leading-relaxed">
              Compare a realidade de gerenciar a limpeza por conta própria com a segurança de um serviço corporativo estruturado com pessoa fixa e horário certo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-stretch">
            {/* ANTES */}
            <div className="bg-red-50/40 border border-red-200/90 rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-red-100 border border-red-200 flex items-center justify-center text-red-600 font-bold">
                    <XCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-red-600 uppercase tracking-wider block">Como a empresa vive hoje</span>
                    <h3 className="text-lg font-bold text-slate-900">Sem o Método (Improviso e Risco)</h3>
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-slate-600">
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-800">Rotatividade constante de pessoas:</strong> a cada semana uma pessoa diferente entra no seu escritório ou consultório sem conhecer seus hábitos.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-800">Falta inesperada desestabiliza o dia:</strong> a profissional falta no dia marcado e seu espaço fica desassistido sem nenhuma substituição.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-800">Perda de tempo comprando produtos:</strong> você precisa controlar estoque, comprar químicos no atacado e arcar com custos surpresa.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-800">Informalidade e insegurança fiscal:</strong> sem nota fiscal adequada, sem contrato claro e sem proteção jurídica para a empresa.</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* DEPOIS */}
            <div className="bg-emerald-50/30 border-2 border-emerald-500/40 rounded-2xl p-7 relative overflow-hidden flex flex-col justify-between shadow-md">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-700 font-bold">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">O que muda com o Método</span>
                    <h3 className="text-lg font-bold text-slate-900">Rotina Assumida & Previsibilidade</h3>
                  </div>
                </div>

                <ul className="space-y-4 text-sm text-slate-700">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-900">Pessoa fixa e exclusiva (sem rotatividade):</strong> profissional dedicado(a) que já conhece cada detalhe e exigência do seu espaço.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-900">Garantia de assiduidade e pontualidade:</strong> atendimento rigoroso no dia e horário definidos e alinhados previamente com você.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-900">Reposição garantida em ausências:</strong> em caso de falta justificada ou licença, nossa equipe substituta atua sem interromper seu negócio.</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-1" />
                    <span><strong className="text-slate-900">Produtos químicos e equipamentos 100% inclusos:</strong> insumos profissionais homologados fornecidos por nós, com faturamento via boleto e NF-e.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 8: DIFERENCIAIS QUE PASSAM NO TESTE DE INVERSÃO */}
      <section id="diferenciais" className="py-20 bg-[#F8FAFC] border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              Garantias Verificáveis
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Diferenciais que Você Confere a Cada Atendimento
            </h2>
            <p className="text-slate-600 text-sm max-w-2xl mx-auto leading-relaxed">
              Ao contrário de promessas genéricas, nossos diferenciais são compromissos contratuais verificáveis a cada visita.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="p-3 bg-sky-50 rounded-xl text-brand-blue border border-sky-100 flex-shrink-0 shadow-sm">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Pessoa Fixa (Sem Rotatividade)</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Designamos uma profissional fixa para o seu ambiente. Sem a insegurança de pessoas diferentes circulando no seu consultório ou escritório a cada semana.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="p-3 bg-sky-50 rounded-xl text-brand-blue border border-sky-100 flex-shrink-0 shadow-sm">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Garantia de Assiduidade no Dia e Hora</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Dia e horários rigorosamente alinhados com o cliente. Presença confirmada e pontualidade para não interferir na sua rotina produtiva.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="p-3 bg-sky-50 rounded-xl text-brand-blue border border-sky-100 flex-shrink-0 shadow-sm">
                <Users2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Reposição Imediata de Pessoal</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Se houver atestado ou imprevisto, nossa gestão operacional realiza a reposição ágil. Seu negócio nunca fica desassistido.
                </p>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/90 flex items-start gap-4 shadow-sm hover:shadow-md transition-all">
              <div className="p-3 bg-sky-50 rounded-xl text-brand-blue border border-sky-100 flex-shrink-0 shadow-sm">
                <Receipt className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-base font-bold text-slate-900 mb-1">Contrato PJ, Nota Fiscal & Boleto</h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Segurança tributária e contábil completa. Produtos e maquinários inclusos no escopo, com emissão de NF-e e boleto mensal.
                </p>
              </div>
            </div>
          </div>

          {/* Risco Assumido */}
          <div className="mt-8 p-6 rounded-2xl bg-gradient-to-r from-sky-50 via-white to-sky-50 border border-sky-200/80 text-center max-w-3xl mx-auto shadow-sm">
            <span className="text-xs font-bold uppercase tracking-wider text-sky-800 block mb-1">
              Garantia de Risco Operacional Assumido
            </span>
            <p className="text-sm text-slate-700 leading-relaxed">
              Se houver qualquer imprevisto com a equipe ou necessidade de ajuste no checklist, nós resolvemos diretamente. Você não perde tempo administrando mão de obra.
            </p>
          </div>
        </div>
      </section>

      {/* SEÇÃO 9: VÍDEOS INSTITUCIONAIS */}
      <section id="videos" className="py-20 bg-white border-t border-slate-200/80">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <Play className="w-3.5 h-3.5 text-brand-blue" />
              Na Prática
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Veja a Método Limpezas em Ação
            </h2>
            <p className="text-slate-600 text-base leading-relaxed">
              Conheça os vídeos institucionais que apresentam o padrão de atendimento e o compromisso da nossa equipe.
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8 items-start">
            {/* VÍDEO 1 */}
            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200/90 shadow-sm">
              <div className="relative aspect-[9/16] max-h-[500px] mx-auto bg-black rounded-xl overflow-hidden shadow-inner">
                <iframe
                  src="https://www.youtube.com/embed/HDUugVj46WI"
                  title="Método Limpezas - Apresentação da Metodologia"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
                />
              </div>
              <div className="mt-4">
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Play className="w-4 h-4 text-brand-blue" />
                  Apresentação da Metodologia
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Como funciona a estrutura de higienização recorrente para empresas e consultórios.
                </p>
              </div>
            </div>

            {/* VÍDEO 2 */}
            <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200/90 shadow-sm flex flex-col justify-between">
              <div>
                <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner mb-4">
                  <iframe
                    src="https://www.youtube.com/embed/iNQ64eeZdJc"
                    title="Método Limpezas - Detalhes do Serviço Corporativo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                  />
                </div>
                <h4 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Play className="w-4 h-4 text-brand-blue" />
                  Padrão de Execução
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Cuidado no manuseio de produtos profissionais e respeito à rotina do cliente.
                </p>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-white border border-slate-200 flex items-center gap-4 shadow-sm">
                <Image
                  src="/images/metodo-gold-logo.png"
                  alt="Selo Método Limpezas"
                  width={60}
                  height={60}
                  className="w-12 h-12 object-contain flex-shrink-0"
                />
                <div className="text-xs">
                  <strong className="text-slate-900 block font-semibold">Atendimento Direto com a Gestão</strong>
                  <span className="text-slate-600">Canal direto de WhatsApp para ajustes operacionais imediatos com os sócios.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SEÇÃO 10: PERGUNTAS FREQUENTES (FAQ) */}
      <section id="faq" className="py-20 bg-[#F1F5F9] border-t border-slate-200/80">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              <HelpCircle className="w-3.5 h-3.5 text-brand-blue" />
              Esclarecimentos Comerciais
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Perguntas Frequentes
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Tudo o que você precisa saber sobre prazos, faturamento, reposição e visitas técnicas.
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                Como funciona a garantia de pessoa fixa e sem rotatividade?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                Nosso foco principal é o <strong className="text-slate-800">atendimento personalizado e com exclusividade</strong> para cada cliente. Designamos uma profissional fixa para o seu espaço, garantindo que ela conheça exatamente as particularidades do seu imóvel e seus horários, sem a rotatividade prejudicial de pessoas estranhas a cada visita.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                Quais cidades da Grande Florianópolis vocês atendem?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                Atendemos com foco integral nos municípios de <strong className="text-slate-800">São José, Florianópolis, Palhoça e Biguaçu</strong>, em Santa Catarina. Essa proximidade regional nos permite manter a supervisão ativa e o tempo ágil de reposição em caso de necessidade.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                Como funciona a reposição em caso de ausência da profissional?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                Em caso de atestado médico, licença ou imprevisto, nossa gestão operacional organiza a <strong className="text-slate-800">substituição por outro profissional da equipe</strong> para manter o cumprimento da rotina acordada, sem que a sua empresa fique desassistida.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                Minha empresa precisa fornecer ou comprar materiais de limpeza?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                Não. A proposta já contempla todos os <strong className="text-slate-800">produtos químicos profissionais e os equipamentos necessários</strong> para a execução do escopo contratado. Isso elimina despesas de compras emergenciais de insumos.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-5" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                Como é feita a formalização do contrato e a cobrança?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                A prestação de serviços é formalizada em <strong className="text-slate-800">Contrato PJ</strong> com cláusulas detalhadas de escopo, periodicidade e direitos de ambas as partes. Mensalmente, emitimos a <strong className="text-slate-800">Nota Fiscal de Serviços (NF-e)</strong> e enviamos o <strong className="text-slate-800">boleto bancário</strong> para o e-mail do seu setor financeiro.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-6" className="bg-white border border-slate-200/90 rounded-xl px-6 py-2 shadow-sm">
              <AccordionTrigger className="text-base font-bold text-slate-900 hover:text-brand-blue text-left">
                A visita técnica para avaliação tem algum custo?
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 text-sm leading-relaxed pt-2">
                A visita técnica diagnóstica é <strong className="text-slate-800">100% gratuita e sem compromisso</strong>. Vamos ao seu imóvel para entender a área, piso, circulação e elaborar uma proposta precisa e transparente.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* SEÇÃO 11: CAPTURA DE LEAD / CONTATO */}
      <section id="contato" className="py-20 bg-gradient-to-b from-[#F8FAFC] to-slate-200/60 border-t border-slate-200 relative">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider mb-3 shadow-sm">
              Próximo Passo
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Solicite seu Orçamento ou Agende a Visita Técnica
            </h2>
            <p className="text-slate-600 text-base max-w-2xl mx-auto leading-relaxed">
              Preencha os campos para receber uma proposta customizada ou agendar a visita presencial gratuita no seu imóvel em São José, Florianópolis, Palhoça ou Biguaçu.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Informações de Contato / Atendimento */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 bg-white rounded-2xl border border-slate-200/90 shadow-[0_4px_20px_rgba(15,23,42,0.05)]">
                <h4 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Phone className="w-5 h-5 text-brand-blue" />
                  Atendimento Comercial B2B
                </h4>
                <div className="space-y-4 text-sm text-slate-600">
                  <div>
                    <span className="block text-xs uppercase text-slate-400 font-semibold">WhatsApp Oficial</span>
                    <a
                      href={defaultWhatsAppLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-brand-blue font-bold hover:underline text-base"
                    >
                      (48) 98848-2877
                    </a>
                  </div>
                  <div>
                    <span className="block text-xs uppercase text-slate-400 font-semibold">Horário Comercial</span>
                    <p className="text-slate-900 font-medium">Segunda a Sexta: 08h às 18h</p>
                  </div>
                  <div>
                    <span className="block text-xs uppercase text-slate-400 font-semibold">Cidades Cobertas</span>
                    <p className="text-slate-900 font-medium">São José, Florianópolis, Palhoça e Biguaçu (SC)</p>
                  </div>
                </div>
              </div>

              <div className="p-6 bg-white rounded-2xl border border-slate-200/90 text-xs text-slate-600 space-y-2 shadow-sm">
                <p className="font-bold text-slate-900 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-blue" /> Compromisso com a Sua Empresa
                </p>
                <p className="leading-relaxed">
                  Seus dados são protegidos e utilizados exclusivamente para elaborar a proposta comercial. Toda solicitação é encaminhada diretamente ao nosso WhatsApp de atendimento.
                </p>
              </div>
            </div>

            {/* Componente LeadForm interativo com 2 abas */}
            <div className="lg:col-span-8">
              <LeadForm />
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER CORPORATIVO DE ALTA AUTORIDADE COM A LOGO "metodo-gold-logo.png" AO LADO ESQUERDO DO TEXTO */}
      <footer className="bg-[#071224] border-t border-slate-800 py-14 text-slate-400 text-xs">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-5 md:grid-cols-2 gap-8 mb-12 items-center">
            {/* Coluna 1: Logo ao lado ESQUERDO do texto de parágrafo e aumentada em 40% */}
            <div className="lg:col-span-2 md:col-span-2">
              <div className="flex items-center gap-5">
                <div className="flex-shrink-0 flex items-center justify-center">
                  <Image
                    src="/images/metodo-gold-logo.png"
                    alt="Método Limpezas - Onde confiança e método se encontram"
                    width={110}
                    height={100}
                    className="h-20 md:h-[90px] w-auto object-contain"
                  />
                </div>
                <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
                  Limpeza profissional recorrente para empresas, clínicas, consultórios, condomínios e academias na Grande Florianópolis, com escopo definido, produtos e equipamentos incluídos e contratação formal PJ.
                </p>
              </div>
            </div>

            {/* Coluna 2: Cidades */}
            <div className="space-y-3">
              <h5 className="text-xs uppercase font-bold text-white tracking-wider">Cidades Atendidas</h5>
              <ul className="space-y-1.5 text-slate-300 text-xs">
                <li>• São José - SC</li>
                <li>• Florianópolis - SC</li>
                <li>• Palhoça - SC</li>
                <li>• Biguaçu - SC</li>
              </ul>
            </div>

            {/* Coluna 3: Padrão Corporativo */}
            <div className="space-y-3">
              <h5 className="text-xs uppercase font-bold text-white tracking-wider">Padrão Corporativo</h5>
              <ul className="space-y-1.5 text-slate-300 text-xs">
                <li>• Atendimento Personalizado & Exclusivo</li>
                <li>• Pessoa Fixa (Sem Rotatividade)</li>
                <li>• Garantia de Assiduidade no Horário</li>
                <li>• Insumos & Equipamentos Inclusos</li>
                <li>• Contratos PJ com Nota Fiscal e Boleto</li>
              </ul>
            </div>

            {/* Coluna 4: Contato & Legal */}
            <div className="space-y-3">
              <h5 className="text-xs uppercase font-bold text-white tracking-wider">Contato & Termos</h5>
              <div className="space-y-2 text-xs">
                <p>WhatsApp: <a href={defaultWhatsAppLink} target="_blank" rel="noopener noreferrer" className="text-amber-300 font-bold hover:underline">+55 48 98848-2877</a></p>
                <p>Santa Catarina - Brasil</p>
                <div className="pt-2 flex flex-col gap-1">
                  <Link href="/privacidade" className="text-slate-400 hover:text-white transition-colors underline">
                    Política de Privacidade (LGPD)
                  </Link>
                  <Link href="/termos" className="text-slate-400 hover:text-white transition-colors underline">
                    Termos de Uso & Condições PJ
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
            <p>© {new Date().getFullYear()} Método Limpezas. Todos os direitos reservados.</p>
            <p className="text-slate-400 font-medium">Onde confiança e método se encontram.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
