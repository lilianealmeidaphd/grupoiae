import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Check, Star, Quote, ArrowRight, Sparkles, Crown, Target, Award, MessageCircle, Instagram, Clock } from "lucide-react";
import lilianeHero from "@/assets/liliane-photo.jpg";

function CountdownTimer() {
  const DURATION = 15 * 60 * 1000;
  const [remaining, setRemaining] = useState(DURATION);

  useEffect(() => {
    const key = "iae_countdown_start";
    let start = Number(localStorage.getItem(key));
    if (!start || Date.now() - start > DURATION) {
      start = Date.now();
      localStorage.setItem(key, String(start));
    }
    const tick = () => {
      const left = Math.max(0, DURATION - (Date.now() - start));
      setRemaining(left);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(remaining / 60000)).padStart(2, "0");
  const ss = String(Math.floor((remaining % 60000) / 1000)).padStart(2, "0");

  return (
    <div className="bg-ink text-cream px-6 md:px-10 py-8 border-y border-gold/30">
      <div className="mx-auto max-w-4xl flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 text-center">
        <div className="flex items-center gap-3">
          <Clock className="size-6 text-gold" />
          <span className="text-sm md:text-base uppercase tracking-[0.18em] font-semibold text-cream/90">
            Esta condição expira em
          </span>
        </div>
        <div className="flex items-center gap-2 font-display text-5xl md:text-6xl tabular-nums text-gold leading-none">
          <span className="bg-cream/10 rounded-xl px-4 py-2 border border-gold/30">{mm}</span>
          <span className="text-gold/70">:</span>
          <span className="bg-cream/10 rounded-xl px-4 py-2 border border-gold/30">{ss}</span>
        </div>
      </div>
    </div>
  );
}


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Método IAE — Identidade, Autoridade e Posicionamento | Liliane Almeida, PhD" },
      { name: "description", content: "Mentoria estratégica para profissionais competentes que querem deixar de ser invisíveis e conquistar reconhecimento, promoção e autoridade." },
      { property: "og:title", content: "Método IAE — Mentoria de Posicionamento Profissional" },
      { property: "og:description", content: "Transforme competência em autoridade reconhecida. Mentoria estratégica com Liliane Almeida, PhD." },
    ],
  }),
  component: LandingPage,
});

const CTA_URL = "https://www.asaas.com/c/ytsn4ixjalz69441";
const WHATSAPP_URL = "https://wa.me/message/3PSZJIU6KSABD1";

function MarqueeBar() {
  const item = (
    <span className="inline-flex items-center gap-3 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-cream">
      <Sparkles className="size-4" />
      Aplicação aberta — Método IAE
    </span>
  );
  return (
    <div className="overflow-hidden bg-wine py-3 border-b border-wine-deep">
      <div className="marquee-track flex whitespace-nowrap">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="flex shrink-0">{item}<span className="text-gold">◆</span></div>
        ))}
      </div>
    </div>
  );
}

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`px-6 md:px-10 py-20 md:py-28 ${className}`}>{children}</section>;
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-wine">
      <span className="h-px w-8 bg-wine" />
      {children}
    </div>
  );
}

function CtaButton({ children }: { children: React.ReactNode }) {
  return (
    <a
      href={CTA_URL}
      target="_blank"
      rel="noreferrer"
      className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-base md:text-lg font-bold uppercase tracking-wider"
    >
      {children}
      <ArrowRight className="size-5" />
    </a>
  );
}

function LandingPage() {
  return (
    <main className="min-h-screen paper text-ink">
      <MarqueeBar />

      {/* HERO */}
      <Section className="pt-14 md:pt-20">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div>
            <Eyebrow>Método IAE • Liliane Almeida, PhD</Eyebrow>
            <h1 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95] text-balance">
              Você trabalha muito… mas continua <em className="text-wine">invisível</em> para quem decide seu crescimento?
            </h1>
            <p className="mt-8 text-lg md:text-xl text-muted-foreground leading-relaxed max-w-xl">
              Enquanto profissionais menos competentes são promovidos, convidados para reuniões estratégicas e recebem salários maiores… você continua sendo apenas <strong className="text-ink">"a pessoa que resolve tudo"</strong>.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <CtaButton>Quero me posicionar</CtaButton>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Star className="size-4 fill-gold text-gold" />
                <span>+12 anos formando líderes</span>
              </div>
            </div>
          </div>
          <div className="relative mx-auto md:mx-0 w-full max-w-sm self-center">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/30 to-wine/20 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[2rem] border border-wine/20 shadow-2xl aspect-[4/5]">
              <img src={lilianeHero} alt="Liliane Almeida, PhD — mentora de posicionamento profissional" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -left-5 bg-ink text-cream rounded-2xl px-4 py-3 shadow-xl rotate-[-3deg]">
              <div className="font-display text-xl leading-none text-gold">IAE</div>
              <div className="text-[9px] uppercase tracking-widest mt-1">Identidade • Autoridade • Posicionamento</div>
            </div>
          </div>
        </div>
      </Section>

      {/* PROBLEM */}
      <Section className="bg-ink text-cream">
        <div className="mx-auto max-w-5xl">
          <Eyebrow><span className="text-gold">A verdade incômoda</span></Eyebrow>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">
            O problema não é falta de competência. <span className="text-gold italic">É falta de posicionamento.</span>
          </h2>
          <p className="mt-8 text-lg md:text-xl text-cream/80 max-w-3xl">
            O mercado não recompensa apenas quem entrega. O mercado recompensa quem sabe construir <strong>autoridade, presença, posicionamento e valor percebido</strong>.
          </p>

          <div className="mt-14 grid md:grid-cols-2 gap-4">
            {[
              "Trabalha mais que todo mundo… e continua sem promoção",
              "Tem currículo forte, MBA, experiência… mas ninguém percebe seu potencial",
              "Pessoas menos preparadas crescem mais rápido que você",
              "Seu chefe leva crédito pelas suas ideias",
              "Você trava quando precisa falar sobre si",
              "Seu salário não acompanha sua competência",
            ].map((p) => (
              <div key={p} className="flex gap-3 p-5 rounded-xl border border-cream/10 bg-cream/5">
                <span className="text-gold mt-1">✕</span>
                <p className="text-cream/90">{p}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-display text-2xl md:text-3xl italic text-gold text-balance">
              "Quanto mais competente você é operacionalmente… mais o mercado te prende no operacional."
            </p>
            <a
              href={CTA_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-base md:text-lg font-bold uppercase tracking-wider shrink-0"
            >
              Quero me posicionar
              <ArrowRight className="size-5" />
            </a>
          </div>
        </div>
      </Section>

      {/* SOLUTION INTRO */}
      <Section>
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>A solução</Eyebrow>
          <h2 className="mt-6 font-display text-5xl md:text-7xl leading-[0.95] text-balance">
            Você não precisa trabalhar <em>mais</em>. <br />
            Você precisa ser <span className="text-wine">percebido</span> de outra forma.
          </h2>
          <div className="divider-gold my-12" />
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Não é sobre virar personagem. Não é sobre politicagem. É sobre construir uma identidade profissional forte o suficiente para que o mercado <strong className="text-ink">te respeite, te valorize e te escolha</strong>.
          </p>
        </div>
      </Section>

      {/* METHOD STEPS */}
      <Section className="bg-cream">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Eyebrow>Como funciona</Eyebrow>
            <h2 className="mt-6 font-display text-5xl md:text-6xl">O Método IAE</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: "I", title: "Identidade", icon: Target, points: ["Seu diferencial competitivo", "Seu perfil estratégico", "Clareza e narrativa profissional", "Posicionamento interno"] },
              { n: "A", title: "Autoridade", icon: Crown, points: ["Comunicar valor com clareza", "Presença em reuniões", "Construir presença executiva", "Aumentar percepção de liderança"] },
              { n: "E", title: "Posicionamento", icon: Award, points: ["LinkedIn estratégico", "Currículo de autoridade", "Comunicação de influência", "Plano de ascensão profissional"] },
            ].map((step) => (
              <div key={step.title} className="group relative bg-card rounded-3xl p-8 border border-border hover:border-wine/40 transition-all hover:-translate-y-1 hover:shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-display text-7xl text-wine/15 leading-none">{step.n}</span>
                  <step.icon className="size-7 text-wine" />
                </div>
                <h3 className="font-display text-3xl mb-4">{step.title}</h3>
                <ul className="space-y-3">
                  {step.points.map((p) => (
                    <li key={p} className="flex gap-2 text-sm text-muted-foreground">
                      <Check className="size-4 text-wine mt-0.5 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex justify-center">
            <a
              href={CTA_URL}
              target="_blank"
              rel="noreferrer"
              className="btn-cta inline-flex items-center justify-center gap-2 rounded-full px-8 py-5 text-base md:text-lg font-bold uppercase tracking-wider"
            >
              Quero ter autoridade
              <ArrowRight className="size-5" />
            </a>
          </div>
        </div>
      </Section>

      {/* TESTIMONIALS */}
      <Section>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Eyebrow>Quem viveu, recomenda</Eyebrow>
            <h2 className="mt-6 font-display text-5xl md:text-6xl text-balance">Profissionais que pararam de ser invisíveis</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { name: "Angela", role: "Mentorada — retorno ao mercado de trabalho", text: "Prof, boa noite! Estou passando para agradecer por todo o aprendizado que me passou, todos os ensinamentos e conselhos que fizeram eu chegar onde estou hoje. Saí do mercado de trabalho com medo devido à minha filha de 1 ano, mas em menos de meses retornei ao mercado e claro, usando todos os ensinamentos aplicados em aula! Gratidão eterna, Li." },
              { name: "Joice Oliveira, CEA", role: "Fixed Income | Product Manager — Itaú Unibanco", text: "Tive a oportunidade de ser mentorada pela Liliane no processo de adaptação à minha nova função como gestora! Sua experiência, visão estratégica de gestão, atenção aos detalhes e um trabalho muito dedicado e direcionado às minhas reais necessidades, ajudaram significativamente a lidar com os meus novos desafios!" },
              { name: "Luiza Maia", role: "Consultora ESG | +10 anos de mercado", text: "Ela é uma mentora única. Dedicada ao processo, superou as minhas expectativas, atenciosa às minhas reais necessidades de desenvolvimento, usou as ferramentas e técnicas adequadas para me apoiar a potencializar o meu negócio e carreira." },
              { name: "Marina Souza Meuli", role: "Artista Plástica • Palestrante Internacional", text: "Que maravilhoso poder ser ensinada na mentoria da Liliane! Ela não apenas demonstra ser uma profissional qualificada, mas também se destaca pelo interesse genuíno e por um método de ensino eficaz que traz resultados imediatos." },
              { name: "Kalila Soares", role: "Coordenadora Contábil", text: "Profissional competente e de uma sensibilidade incrível em nos fazer enxergar capacidades e habilidades esquecidas e adormecidas existentes em nós. Aprendi muito e vi como sou capaz — você me mostrou o tão capaz que sou, e acreditou no meu potencial." },
              { name: "Elaine Oliveira", role: "Corretora Imobiliária", text: "Amei nossa mentoria de posicionamento. Seu olhar clínico enxergou além de mim, minha essência e meu potencial. Sua mentoria trouxe segurança para eu entregar o meu melhor no LinkedIn com expertise e conhecimento." },
              { name: "Julia Tabacaria", role: "Mentorada — Programa Feras", text: "O prazer é todo meu, você é super simpática e profissional. Foi maravilhoso nossos encontros e poder aprender mais com você. Muito obrigada por tudo." },
            ].map((t) => (
              <figure key={t.name} className="bg-card rounded-3xl p-8 border border-border relative">
                <Quote className="absolute top-6 right-6 size-8 text-wine/15" />
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="size-4 fill-gold text-gold" />
                  ))}
                </div>
                <blockquote className="text-ink/85 leading-relaxed italic font-display text-lg">"{t.text}"</blockquote>
                <figcaption className="mt-6 pt-6 border-t border-border">
                  <div className="font-semibold text-ink">{t.name}</div>
                  <div className="text-sm text-muted-foreground">{t.role}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </Section>

      {/* WHAT YOU GET */}
      <Section className="bg-ink text-cream">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <Eyebrow><span className="text-gold">Tudo o que você recebe</span></Eyebrow>
            <h2 className="mt-6 font-display text-5xl md:text-6xl text-balance">Um acompanhamento estratégico <span className="text-gold italic">completo</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {[
              { t: "Consultoria de Diagnóstico em grupo com Liliane Almeida", d: "Diagnóstico completo, plano de ação, desenvolvimento de identidade profissional e PDI de ascensão estratégica." },
              { t: "12 Encontros em Grupo", d: "Mentorias quinzenais focadas em liderança, comunicação, autoridade, imagem e posicionamento estratégico." },
              { t: "Currículo de Alto Valor + LinkedIn de Autoridade", d: "Currículo executivo, LinkedIn otimizado e narrativa profissional estratégica." },
              { t: "Diagnóstico de Perfil e Potencial de Liderança", d: "Mapeamento de perfil comportamental, potenciais ocultos, ambiente ideal e estilo de liderança." },
              { t: "Área de Membros por 12 Meses", d: "Trilha de identidade profissional, comunicação de influência, biblioteca de microtreinamentos e templates práticos." },
              { t: "Grupo VIP no WhatsApp", d: "Networking estratégico, suporte, direcionamentos rápidos e troca com profissionais de alto nível." },
            ].map((b) => (
              <div key={b.t} className="flex gap-4 p-6 rounded-2xl bg-cream/5 border border-cream/10 hover:border-gold/40 transition-colors">
                <div className="size-10 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0">
                  <Check className="size-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl text-cream">{b.t}</h3>
                  <p className="mt-1 text-sm text-cream/70">{b.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <div className="text-center mb-8">
              <span className="inline-block font-display text-3xl text-gold italic">+ Bônus exclusivos</span>
            </div>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                { t: "Manual do Posicionamento Profissional", d: "Guia prático para acelerar reconhecimento e autoridade." },
                { t: "Teste de Nível de Autoridade", d: "Descubra como sua liderança é percebida hoje." },
                { t: "Estratégias de Networking Executivo", d: "Conexões que aceleram oportunidades reais." },
              ].map((b) => (
                <div key={b.t} className="p-6 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent">
                  <Sparkles className="size-5 text-gold mb-3" />
                  <h4 className="font-display text-xl text-cream">{b.t}</h4>
                  <p className="mt-2 text-sm text-cream/70">{b.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* PRICE / OFFER */}
      <Section id="aplicacao">
        <div className="mx-auto max-w-4xl">
          <div className="bg-card border border-wine/20 rounded-3xl shadow-2xl p-8 md:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-32 -right-32 size-96 rounded-full bg-wine/10 blur-3xl" aria-hidden />
            <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <div className="relative">
              <Eyebrow>Sua aplicação</Eyebrow>
              <p className="mt-4 font-display text-xl md:text-2xl italic text-wine/80">Se contratasse tudo isso separadamente…</p>
              <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance">Tudo isso, em uma condição única.</h2>
              <p className="mt-6 text-muted-foreground max-w-2xl mx-auto">Consultoria de diagnóstico em grupo, mentorias em grupo, LinkedIn executivo, currículo, minicursos, modelos e ferramentas de liderança, plano de ascensão, área de membros e suporte personalizado.</p>

              <div className="my-10 flex flex-col items-center gap-1">
                <span className="text-sm uppercase tracking-widest text-muted-foreground">Investimento equivalente</span>
                <span className="font-display text-3xl line-through text-muted-foreground/60">R$ 6.000+</span>
                <span className="text-sm uppercase tracking-widest text-wine font-semibold mt-6">Hoje, em condição especial</span>
                <div className="font-display text-7xl md:text-8xl text-wine leading-none">
                  R$ <span className="tabular-nums">497</span>
                </div>
                <span className="text-sm text-muted-foreground mt-2">à vista — ou parcelado no cartão</span>
              </div>

              <CtaButton>Quero entrar para o Método IAE</CtaButton>
              <p className="mt-6 text-xs uppercase tracking-widest text-muted-foreground">Vagas limitadas • Acesso imediato</p>
            </div>
          </div>
        </div>
      </Section>


      {/* COUNTDOWN */}
      <CountdownTimer />

      {/* SERIOUS TALK — reduced spacing */}
      <section className="bg-wine text-cream px-6 md:px-10 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Eyebrow><span className="text-gold">Uma conversa séria</span></Eyebrow>
          <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight text-balance">
            O mercado <em className="text-gold">não premia</em> esforço silencioso.
          </h2>
          <p className="mt-5 text-base md:text-lg text-cream/85 leading-relaxed">
            Enquanto você espera reconhecimento espontâneo, outras pessoas estão aprendendo a construir influência, comunicar valor, ocupar espaço e serem percebidas como liderança.
          </p>
          <p className="mt-5 font-display text-xl md:text-2xl italic text-gold text-balance">
            Você vai continuar sendo apenas "quem resolve tudo"… ou vai finalmente ocupar o lugar que sua competência merece?
          </p>
        </div>
      </section>

      {/* AUTHORITY */}
      <Section>
        <div className="mx-auto max-w-6xl grid md:grid-cols-[minmax(0,1fr)_1.4fr] gap-14 items-stretch">
          <div className="relative self-stretch">
            <div className="overflow-hidden rounded-[2rem] border border-wine/20 shadow-xl h-full max-h-[520px]">
              <img src={lilianeHero} alt="Liliane Almeida, PhD" loading="lazy" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <Eyebrow>Quem te acompanha</Eyebrow>
            <h2 className="mt-6 font-display text-5xl md:text-6xl">Liliane Almeida, <em className="text-wine">PhD</em></h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Mais de 30 anos de experiência e 12+ anos formando líderes e profissionais de destaque. Une estratégia de carreira, posicionamento, liderança, comunicação e identidade profissional para transformar profissionais invisíveis em referências reconhecidas.
            </p>
            <ul className="mt-8 space-y-3">
              {["PhD em Administração", "Professora e Pesquisadora", "Mentora de carreira e posicionamento", "+12 anos formando líderes"].map((c) => (
                <li key={c} className="flex items-center gap-3 text-ink">
                  <Crown className="size-4 text-gold" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="bg-cream">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-14">
            <Eyebrow>Perguntas frequentes</Eyebrow>
            <h2 className="mt-6 font-display text-5xl">Ainda na dúvida?</h2>
          </div>
          <div className="space-y-3">
            {[
              { q: "Isso serve para quem é tímido?", a: "Sim. O método não ensina você a virar personagem. Ele ensina posicionamento estratégico." },
              { q: "Preciso postar todos os dias no LinkedIn?", a: "Não. Você precisa de posicionamento correto, não de excesso de conteúdo." },
              { q: "Funciona para quem já trabalha há muitos anos?", a: "Sim. Profissionais experientes costumam ter ganhos rápidos de percepção e autoridade." },
              { q: "E se eu não quiser trocar de empresa?", a: "Perfeito. O objetivo é aumentar seu valor percebido no ambiente atual ou preparar você para oportunidades melhores." },
              { q: "Isso também ajuda empreendedores?", a: "Sim. Principalmente empresários que precisam fortalecer presença, liderança e autoridade." },
              { q: "Quanto tempo terei acesso?", a: "Você terá acesso à área de membros por 12 meses." },
            ].map((f) => (
              <details key={f.q} className="group bg-card border border-border rounded-2xl p-6 open:border-wine/40 transition-colors">
                <summary className="flex items-center justify-between cursor-pointer list-none font-display text-xl">
                  {f.q}
                  <span className="text-wine text-2xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-16 text-center">
            <CtaButton>Quero me posicionar como líder</CtaButton>
          </div>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="bg-ink text-cream/80 px-6 md:px-10 py-16">
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-10 items-start">
          <div>
            <div className="font-display text-3xl text-cream mb-2">Liliane Almeida<span className="text-gold">, PhD</span></div>
            <p className="text-sm leading-relaxed">Mentoria estratégica para profissionais e líderes que querem reconhecimento, crescimento, autoridade e valorização profissional.</p>
            <p className="mt-4 text-sm text-cream/60">Método IAE — Identidade • Autoridade • Posicionamento</p>
          </div>
          <div>
            <h4 className="font-display text-xl text-gold mb-4">Suporte oficial</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2"><MessageCircle className="size-4 text-gold" /> <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-cream underline-offset-4 hover:underline">Falar no WhatsApp</a></li>
              <li className="flex items-center gap-2"><Instagram className="size-4 text-gold" /> <a href="https://www.instagram.com/lilianealmeida.phd/" target="_blank" rel="noreferrer" className="hover:text-cream underline-offset-4 hover:underline">@lilianealmeida.phd</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-display text-xl text-gold mb-4">Mentora</h4>
            <p className="text-sm leading-relaxed">Liliane Almeida, PhD — Mentora de carreira, posicionamento e autoridade profissional. CRA 5-000121.</p>
          </div>
        </div>
        <div className="mx-auto max-w-6xl mt-12 pt-8 border-t border-cream/10 text-xs text-cream/50 flex flex-col md:flex-row gap-3 justify-between">
          <span>© {new Date().getFullYear()} Liliane Almeida — Método IAE. Todos os direitos reservados.</span>
          <span>Feito com estratégia e propósito.</span>
        </div>
      </footer>
    </main>
  );
}
