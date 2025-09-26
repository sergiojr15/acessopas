"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, Clock, CheckCircle, Phone, MessageCircle } from "lucide-react"
import Image from "next/image"

export default function HomePage() {
  const whatsappUrl = "https://wa.me/5511961226067?text=Atendimento"

  const handleWhatsAppClick = () => {
    window.open(whatsappUrl, "_blank")
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pp-mzDfwC7JEQhgqfcD5DvsZr8mBahHeh.webp"
                alt="Paschoalotto"
                width={180}
                height={60}
                className="h-12 w-auto"
              />
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#servicos" className="text-muted-foreground hover:text-foreground transition-colors">
                Serviços
              </a>
              <a href="#sobre" className="text-muted-foreground hover:text-foreground transition-colors">
                Sobre
              </a>
              <a href="#contato" className="text-muted-foreground hover:text-foreground transition-colors">
                Contato
              </a>
            </nav>
            <Button onClick={handleWhatsAppClick} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <MessageCircle className="w-4 h-4 mr-2" />
              Fale Conosco
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-success/10 text-success text-sm font-medium mb-8">
              <CheckCircle className="w-4 h-4 mr-2" />
              100% de Segurança Garantida
            </div>

            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
              Serviços Financeiros
              <span className="text-primary block">Paschoalotto</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
              Oferecemos soluções financeiras completas com 100% de segurança e total suporte ao atendimento. Sua
              tranquilidade financeira é nossa prioridade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handleWhatsAppClick}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Solicitar Atendimento
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Company Image */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pp3-tGqZXdpP6jyyTPe2E2TCmWS7wHOop2.jpeg"
              alt="Fachada Paschoalotto"
              width={1200}
              height={600}
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="servicos" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">Por que escolher a Paschoalotto?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Combinamos segurança, experiência e atendimento personalizado para oferecer as melhores soluções
                financeiras.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Shield className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">100% Segurança</h3>
                  <p className="text-muted-foreground mb-6">
                    Todos os nossos processos seguem os mais rigorosos padrões de segurança financeira e proteção de
                    dados.
                  </p>
                  <Button onClick={handleWhatsAppClick} className="w-full bg-success hover:bg-success/90">
                    Saiba Mais
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Suporte Total</h3>
                  <p className="text-muted-foreground mb-6">
                    Nossa equipe especializada oferece atendimento personalizado e suporte completo em todas as etapas.
                  </p>
                  <Button onClick={handleWhatsAppClick} className="w-full bg-primary hover:bg-primary/90">
                    Falar com Equipe
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Clock className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-4">Atendimento Ágil</h3>
                  <p className="text-muted-foreground mb-6">
                    Processos otimizados e atendimento rápido para que você tenha as soluções quando precisar.
                  </p>
                  <Button onClick={handleWhatsAppClick} className="w-full bg-accent hover:bg-accent/90">
                    Solicitar Atendimento
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="sobre" className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">Nossa Equipe Especializada</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Contamos com profissionais altamente qualificados e experientes no mercado financeiro, prontos para
                  oferecer as melhores soluções para suas necessidades.
                </p>
                <p className="text-lg text-muted-foreground mb-8">
                  Nossa estrutura moderna e processos bem definidos garantem eficiência e segurança em todos os
                  atendimentos.
                </p>
                <Button
                  size="lg"
                  onClick={handleWhatsAppClick}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Conhecer Nossa Equipe
                </Button>
              </div>
              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/p2-PgAHV69CKnJZVRCDNaifiyCFp6PTHN.jpg"
                  alt="Equipe Paschoalotto"
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contato" className="py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Pronto para começar?</h2>
            <p className="text-xl mb-8 opacity-90">
              Entre em contato conosco agora mesmo e descubra como podemos ajudar com suas necessidades financeiras.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handleWhatsAppClick}
                className="bg-whatsapp hover:bg-whatsapp/90 text-whatsapp-foreground px-8 py-4 text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleWhatsAppClick}
                className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary px-8 py-4 text-lg bg-transparent"
              >
                <Phone className="w-5 h-5 mr-2" />
                Ligar Agora
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pp-mzDfwC7JEQhgqfcD5DvsZr8mBahHeh.webp"
                  alt="Paschoalotto"
                  width={180}
                  height={60}
                  className="h-12 w-auto mb-4"
                />
                <p className="text-muted-foreground">
                  Serviços financeiros com 100% de segurança e total suporte ao atendimento.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-4">Serviços</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      Consultoria Financeira
                    </button>
                  </li>
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      Planejamento
                    </button>
                  </li>
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      Investimentos
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-foreground mb-4">Contato</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      WhatsApp: (11) 96122-6067
                    </button>
                  </li>
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      Atendimento Online
                    </button>
                  </li>
                  <li>
                    <button onClick={handleWhatsAppClick} className="hover:text-foreground transition-colors">
                      Suporte 24h
                    </button>
                  </li>
                </ul>
              </div>
            </div>
            <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
              <p>&copy; 2025 Paschoalotto. Todos os direitos reservados.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float Button */}
      <a
        href={whatsappUrl}
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contato via WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
    </div>
  )
}
