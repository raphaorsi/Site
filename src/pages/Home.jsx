import React, { useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Heart, Award, Users, Calendar, MessageCircle, Ruler, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";

export default function Home() {
  const whatsappLinks = {
    blumenau: "http://wa.me/5547991289492?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20consulta%20presencial%20em%20Blumenau.",
    itajai: "http://wa.me/5547991289492?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20consulta%20presencial%20em%20Itaja%C3%AD.",
    online: "http://wa.me/5547991289492?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20consulta%20online."
  };

  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const planos = [
    {
      nome: "Plano 60 Dias",
      duracao: "2 meses",
      consultas: "2 consultas",
      valor: "R$ XXX,XX",
      destaque: false
    },
    {
      nome: "Plano 90 Dias",
      duracao: "3 meses",
      consultas: "3 consultas",
      valor: "R$ XXX,XX",
      destaque: false
    },
    {
      nome: "Plano 120 Dias",
      duracao: "4 meses",
      consultas: "4 consultas",
      valor: "R$ XXX,XX",
      destaque: true
    },
    {
      nome: "Plano Semestral",
      duracao: "6 meses",
      consultas: "6 consultas",
      valor: "R$ XXX,XX",
      destaque: false
    },
    {
      nome: "Plano Anual",
      duracao: "12 meses",
      consultas: "12 consultas",
      valor: "R$ XXX,XX",
      destaque: false
    }
  ];

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* Seção 1 - Hero com Foto */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-20 bg-gradient-to-br from-[#1e2f57]/5 via-background to-[#1e2f57]/10">
        {/* Detalhes decorativos no fundo */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-10 w-72 h-72 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#1e2f57]/3 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Coluna de texto */}
            <div className="text-center md:text-left">
              <div className="inline-block mb-6 px-6 py-2 bg-[#1e2f57]/10 rounded-full border border-[#1e2f57]/20">
                <span className="text-[#1e2f57] font-semibold text-sm md:text-base">Nutricionista Clínico e Esportivo</span>
              </div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
                <span className="text-[#1e2f57]">Transforme</span> Sua Saúde<br />
                Através da <span className="text-[#1e2f57]">Nutrição</span>
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed">
                Especialista em nutrição clínica, esportiva e emagrecimento saudável, 
                ajudando você a alcançar seus objetivos com equilíbrio e ciência.
              </p>
              <div className="flex flex-col gap-4 mt-12">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e2f57]/10 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-[#1e2f57]" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-[#1e2f57]">Emagrecimento e Desempenho</p>
                    <p className="text-sm text-muted-foreground">Feito para sua rotina</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e2f57]/10 flex items-center justify-center">
                    <Award className="w-6 h-6 text-[#1e2f57]" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-[#1e2f57]">Resultados Reais</p>
                    <p className="text-sm text-muted-foreground">Para a sua realidade</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#1e2f57]/10 flex items-center justify-center">
                    <Users className="w-6 h-6 text-[#1e2f57]" />
                  </div>
                  <div className="text-left">
                    <p className="font-semibold text-[#1e2f57]">Atendimento Personalizado</p>
                    <p className="text-sm text-muted-foreground">Focado em você</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Coluna da foto */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1e2f57]/20 to-transparent rounded-3xl blur-2xl transform rotate-6"></div>
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-[#1e2f57]/20">
                <img 
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&h=1000&fit=crop" 
                  alt="Nutricionista" 
                  className="w-full h-[600px] object-cover"
                />
                {/* Substitua a URL acima pela sua foto */}
              </div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#1e2f57] rounded-full opacity-20"></div>
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-[#1e2f57] rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2 - Minha Jornada */}
      <section className="py-20 px-6 bg-background relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-40 left-20 w-64 h-64 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-80 h-80 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1e2f57] mb-4">
              Minha Jornada na Nutrição
            </h2>
            <div className="w-24 h-1 bg-[#1e2f57] mx-auto"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border-2 border-[#1e2f57]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=600&fit=crop" 
                    alt="Nutrição saudável" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg mt-8 border-2 border-[#1e2f57]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=600&h=600&fit=crop" 
                    alt="Alimentos frescos" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg -mt-8 border-2 border-[#1e2f57]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&h=600&fit=crop" 
                    alt="Alimentação equilibrada" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden shadow-lg border-2 border-[#1e2f57]/10">
                  <img 
                    src="https://images.unsplash.com/photo-1511688878353-3a2f5be94cd7?w=600&h=600&fit=crop" 
                    alt="Consultoria nutricional" 
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  />
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Olá, meu nome é <span className="text-[#1e2f57] font-semibold">Raphael Orsi</span>, sou nutricionista clínico e esportivo. Me graduei em Nutrição pela Universidade do Vale do Itajaí e me especializei com uma pós-graduação em Nutrição Esportiva e Hipertrofia pela Universidade Uniguaçu.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Minha relação com a nutrição começou muito antes da faculdade. Desde criança sempre fui apaixonado por esportes. Ao longo da minha vida pratiquei diferentes modalidades, como futebol onde tive a oportunidade de jogar campeonatos, vôlei, beach tennis, ciclismo e, principalmente, musculação.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Foi justamente essa conexão com o esporte que despertou minha curiosidade sobre como a alimentação influencia nosso corpo, desempenho e bem-estar. Com o tempo, essa curiosidade virou interesse, e o interesse virou profissão.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Sempre fui muito empolgado em estudar como os alimentos impactam nossa vida no dia a dia, tanto no contexto esportivo quanto na rotina comum. A nutrição, para mim, vai muito além de contar calorias ou seguir regras rígidas.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Eu acredito que os alimentos fazem parte da nossa saúde, mas também da nossa vida social, cultural e profissional. Hoje em dia é muito comum ver a comida sendo tratada como vilã, gerando medo ou culpa nas pessoas. Mas a <span className="text-[#1e2f57] font-semibold">nutrição não precisa e não deveria ser assim</span>.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Meu objetivo é justamente mostrar que é possível cuidar da saúde, melhorar a composição corporal e desempenho nos esportes e alcançar resultados sem abrir mão de viver, aproveitar momentos e ter uma relação equilibrada com a comida.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Seção 3 - Planos */}
      <section className="py-20 px-6 bg-gradient-to-br from-[#1e2f57]/5 via-background to-[#1e2f57]/10 relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-40 w-96 h-96 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 left-40 w-80 h-80 bg-[#1e2f57]/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-[#1e2f57] mb-4">
              Planos de Acompanhamento
            </h2>
            <div className="w-24 h-1 bg-[#1e2f57] mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Escolha o plano ideal para sua jornada de transformação
            </p>
          </div>

          {/* Controles de navegação */}
          <div className="flex justify-center gap-4 mb-6">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              className="rounded-full border-[#1e2f57] text-[#1e2f57] hover:bg-[#1e2f57] hover:text-white"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              className="rounded-full border-[#1e2f57] text-[#1e2f57] hover:bg-[#1e2f57] hover:text-white"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Carrossel de planos */}
          <div 
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {planos.map((plano, index) => (
              <Card 
                key={index}
                className={`min-w-[320px] snap-center border-2 transition-all duration-300 hover:shadow-2xl hover:scale-105 ${
                  plano.destaque 
                    ? 'border-[#1e2f57] bg-gradient-to-br from-[#1e2f57]/5 to-[#1e2f57]/10' 
                    : 'border-[#1e2f57]/20 hover:border-[#1e2f57]/40'
                }`}
              >
                {plano.destaque && (
                  <div className="bg-[#1e2f57] text-white text-center py-2 text-sm font-semibold rounded-t-lg">
                    ⭐ Mais Popular
                  </div>
                )}
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-[#1e2f57] mb-2">{plano.nome}</h3>
                  <p className="text-muted-foreground mb-4">{plano.duracao}</p>
                  <a href="#cta" className="block mb-6">
                    <Button className="w-full bg-[#1e2f57] hover:bg-[#1e2f57]/90 text-white">
                      Quero Começar
                    </Button>
                  </a>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Acompanhamento semanal</span> durante todo o período
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">{plano.consultas}</span> presenciais (a cada 30-40 dias)
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <Ruler className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Antropometria completa</span> em cada consulta
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Planejamento nutricional</span> individualizado
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Análise e interpretação de exames</span>
                      </p>
                    </div>
                    <div className="flex items-start gap-3">
                      <MessageCircle className="w-5 h-5 text-[#1e2f57] mt-1 flex-shrink-0" />
                      <p className="text-sm text-muted-foreground">
                        <span className="font-semibold text-foreground">Contato direto</span> para tirar dúvidas
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <p className="text-center text-sm text-muted-foreground mt-8">
            💡 Todos os planos incluem os mesmos benefícios. Consultas podem ser ajustadas conforme necessidade.
          </p>
        </div>
      </section>

      {/* Seção 4 - CTA com 3 Botões */}
      <section id="cta" className="py-20 px-6 bg-background relative">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-[#1e2f57]/5 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-[#1e2f57] mb-6">
            Pronto Para Transformar Sua Vida?
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Não deixe para amanhã a mudança que você pode começar hoje. 
            Agende sua consulta e dê o primeiro passo rumo a uma vida mais <span className="text-[#1e2f57] font-semibold">saudável, 
            equilibrada e cheia de energia!</span>
          </p>
          <p className="text-base text-muted-foreground mb-10">
            ✨ Atendimento personalizado | 📊 Plano nutricional individualizado | 💚 Acompanhamento contínuo
          </p>
          
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <a href={whatsappLinks.itajai} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
              <Button 
                size="lg" 
                className="w-full md:w-auto bg-[#1e2f57] hover:bg-[#1e2f57]/90 text-white px-8 py-6 text-base rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                📍 Agende Sua Consulta - Itajaí
              </Button>
            </a>
            <a href={whatsappLinks.blumenau} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
              <Button 
                size="lg" 
                className="w-full md:w-auto bg-[#1e2f57] hover:bg-[#1e2f57]/90 text-white px-8 py-6 text-base rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                📍 Agende Sua Consulta - Blumenau
              </Button>
            </a>
            <a href={whatsappLinks.online} target="_blank" rel="noopener noreferrer" className="w-full md:w-auto">
              <Button 
                size="lg" 
                className="w-full md:w-auto bg-[#1e2f57] hover:bg-[#1e2f57]/90 text-white px-8 py-6 text-base rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                💻 Agende Sua Consulta - Online
              </Button>
            </a>
          </div>
          
          <p className="text-sm text-muted-foreground mt-6">
            Resposta rápida via WhatsApp
          </p>
        </div>
      </section>
    </div>
  );
}