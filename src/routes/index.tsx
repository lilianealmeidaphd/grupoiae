import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Star, Quote, ArrowRight, Sparkles, Crown, Target, Award, MessageCircle, Instagram } from "lucide-react";
import lilianeHero from "@/assets/liliane-photo.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Códigos da Ascensão | Liliane Almeida, PhD" },
      { name: "description", content: "Desenvolva seu posicionamento profissional em quatro pilares, com aulas gravadas, exercícios no Notion e uma hora de mentoria individual após concluir a jornada. R$ 297,00." },
      { property: "og:title", content: "Códigos da Ascensão | Liliane Almeida, PhD" },
      { property: "og:description", content: "Transforme competência em posicionamento, reconhecimento e autoridade. Uma jornada de desenvolvimento profissional com Liliane Almeida." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const CTA_URL = "https://pay.kiwify.com.br/OxDgUdc";
const WHATSAPP_URL = "https://wa.me/message/3PSZJIU6KSABD1";

function MarqueeBar() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative overflow-hidden bg-wine py-3 border-b border-wine-deep pr-24">
      <div className="marquee-track flex whitespace-nowrap" style={{ animationPlayState: paused ? "paused" : "running" }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} aria-hidden={i !== 0} className="flex shrink-0 items-center">
            <span className="inline-flex items-center gap-3 px-6 text-sm font-semibold uppercase tracking-[0.18em] text-cream"><Sparkles className="size-4" />Códigos da Ascensão • Liliane Almeida, PhD</span>
            <span className="text-gold">◆</span>
          </div>
        ))}
      </div>
      <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Retomar faixa animada" : "Pausar faixa animada"} className="absolute right-0 top-0 h-full bg-wine px-4 text-xs text-cream underline underline-offset-4">{paused ? "Retomar" : "Pausar"}</button>
    </div>
  );
}

function Section({ children, className = "", id }: { children: React.ReactNode; className?: string; id?: string }) {
  return <section id={id} className={`px-6 md:px-10 py-20 md:py-28 ${className}`}>{children}</section>;
}
function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-wine"><span className="h-px w-8 shrink-0 bg-wine" />{children}</div>;
}
function CtaButton({ children }: { children: React.ReactNode }) {
  return <a href={CTA_URL} target="_blank" rel="noreferrer" className="btn-cta inline-flex max-w-full items-center justify-center gap-2 rounded-full px-6 sm:px-8 py-5 text-sm md:text-base font-bold uppercase tracking-wider text-center">{children}<ArrowRight className="size-5 shrink-0" /></a>;
}

function LandingPage() {
  return (
    <main className="min-h-screen paper text-ink">
      <MarqueeBar />
      {/* HERO */}
      <Section className="pt-14 md:pt-20">
        <div className="mx-auto max-w-6xl grid md:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="min-w-0">
            <Eyebrow>Diagnóstico Códigos da Ascensão | Liliane Almeida, PhD</Eyebrow>
            <h1 className="mt-6 font-display text-4xl lg:text-6xl leading-[1.05] text-balance">Você descobriu seu nível de ascensão profissional. Agora é hora de <em className="text-wine">desenvolver os códigos para avançar.</em></h1>
            <div className="mt-6 space-y-4 text-base md:text-lg text-muted-foreground leading-relaxed">
              <p>Se você chegou até aqui depois de realizar o Diagnóstico Códigos da Ascensão, provavelmente já percebeu que sua competência, experiência e dedicação nem sempre se transformam no reconhecimento e nas oportunidades que deseja.</p>
              <p>O próximo passo é compreender o que está limitando sua trajetória e desenvolver, de maneira estratégica, os elementos que podem transformar seu potencial em posicionamento, reputação e autoridade profissional.</p>
              <p>O Códigos da Ascensão é um programa estruturado de desenvolvimento profissional, com aulas gravadas, exercícios práticos e uma experiência individual de mentoria ao concluir a jornada.</p>
            </div>
            <p className="mt-6 font-display text-xl italic text-wine">Seu resultado no diagnóstico mostra seu momento atual. O método mostra como começar a construir seu próximo nível.</p>
            <div className="mt-8"><CtaButton>Quero desenvolver meus códigos de ascensão</CtaButton></div>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">Liliane Almeida, PhD | Doutora em Administração | Professora universitária | Mentora de carreira e posicionamento profissional | Mais de 30 anos de experiência profissional.</p>
          </div>
          <div className="relative mx-auto md:mx-0 w-full max-w-sm self-center">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold/30 to-wine/20 blur-2xl" aria-hidden />
            <div className="relative overflow-hidden rounded-[2rem] border border-wine/20 shadow-2xl aspect-[4/5]">
              <img src={lilianeHero} width={800} height={1000} fetchPriority="high" alt="Liliane Almeida, PhD — mentora de carreira e posicionamento profissional" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -bottom-5 left-0 sm:-left-5 bg-ink text-cream rounded-2xl px-4 py-3 shadow-xl rotate-[-3deg]"><div className="font-display text-xl text-gold">Códigos da Ascensão</div><div className="text-[9px] uppercase tracking-widest mt-1">Seu próximo nível profissional</div></div>
          </div>
        </div>
      </Section>
      {/* PROBLEM */}
      <Section className="bg-ink text-cream">
        <div className="mx-auto max-w-5xl">
          <Eyebrow><span className="text-gold">A verdade que incomoda</span></Eyebrow>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">O que está impedindo sua ascensão <span className="text-gold italic">pode não ser falta de competência.</span></h2>
          <div className="mt-8 space-y-4 text-lg text-cream/80 leading-relaxed max-w-3xl">
            <p>Você trabalha, estuda, entrega resultados, acumula experiência e procura fazer seu melhor.</p>
            <p>Mas talvez continue esperando uma promoção, uma oportunidade, um convite ou o reconhecimento que acredita merecer.</p>
            <p>Talvez tenha percebido, ao responder ao Diagnóstico Códigos da Ascensão, que existem aspectos da sua trajetória que precisam de mais atenção.</p>
            <p>Isso acontece porque o crescimento profissional não depende exclusivamente da competência técnica.</p>
            <p>Existem três barreiras invisíveis que podem interferir na maneira como você reconhece seu valor, se comporta e é percebido profissionalmente.</p>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {[
              { t: "Emocional", d: "Medo de se expor, insegurança, autossabotagem, dificuldade de reconhecer o próprio valor e receio de ocupar novos espaços." },
              { t: "Cultural", d: "Crenças, padrões sociais e profissionais, comportamentos aprendidos e ambientes que condicionam as pessoas a esperar reconhecimento, evitar protagonismo ou acreditar que precisam trabalhar cada vez mais para merecer oportunidades." },
              { t: "Identidade", d: "Falta de clareza sobre quem você é profissionalmente, quais são seus diferenciais, o que representa no mercado e como deseja ser reconhecido." },
            ].map((b, i) => <div key={b.t} className="p-6 rounded-2xl border border-gold/30 bg-cream/5"><span className="text-xs uppercase tracking-widest text-gold">Barreira {i + 1}</span><h3 className="font-display text-3xl mt-3 text-gold">{b.t}</h3><p className="mt-3 text-sm leading-relaxed text-cream/80">{b.d}</p></div>)}
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-4">
            {[
              "Você entrega muito, mas nem sempre recebe o reconhecimento que merece.",
              "Tem experiência e conhecimento, mas encontra dificuldade para comunicar seu valor.",
              "Sente que está preparado para crescer, mas não sabe exatamente o que precisa mudar.",
              "Tem dificuldade para se posicionar diante de pessoas e situações importantes.",
              "Percebe profissionais com menos experiência conquistando oportunidades que você gostaria de alcançar.",
              "Sente que sua trajetória profissional poderia estar em outro patamar.",
            ].map((text) => <div key={text} className="flex gap-3 p-5 rounded-xl border border-cream/10 bg-cream/5"><span className="text-gold mt-1">✕</span><p className="text-cream/90">{text}</p></div>)}
          </div>
          <div className="mt-12 flex flex-col lg:flex-row items-center justify-between gap-6"><p className="font-display text-2xl md:text-3xl italic text-gold text-balance">Às vezes, o que limita sua ascensão não é aquilo que você ainda não sabe fazer. É aquilo que ainda não conseguiu reconhecer, desenvolver e comunicar sobre si mesmo.</p><div className="shrink-0"><CtaButton>Quero romper essas barreiras</CtaButton></div></div>
        </div>
      </Section>
      {/* SOLUTION INTRO */}
      <Section>
        <div className="mx-auto max-w-4xl text-center">
          <Eyebrow>A solução</Eyebrow>
          <h2 className="mt-6 font-display text-4xl md:text-6xl leading-tight text-balance">Você não precisa apenas trabalhar mais. Precisa aprender a <span className="text-wine italic">construir sua ascensão.</span></h2>
          <div className="divider-gold my-12" />
          <div className="space-y-5 text-lg text-muted-foreground leading-relaxed">
            <p>O Códigos da Ascensão foi desenvolvido para ajudar profissionais a compreenderem seu momento de carreira, identificarem barreiras e desenvolverem os recursos necessários para construir uma trajetória mais estratégica.</p>
            <p>O programa trabalha o desenvolvimento profissional de maneira integrada, considerando não apenas competências e experiências, mas também identidade, mentalidade, visibilidade, reputação e autoridade.</p>
            <p>Você terá acesso a uma jornada estruturada em quatro pilares, com aulas gravadas e exercícios práticos para aplicar os conhecimentos à sua realidade.</p>
            <p>Não se trata de criar um personagem, fazer autopromoção exagerada ou adotar comportamentos artificiais.</p>
            <p>Trata-se de reconhecer seu valor, desenvolver sua identidade profissional e aprender a ocupar espaços compatíveis com sua capacidade.</p>
          </div>
          <p className="mt-8 font-display text-2xl text-wine italic">Sua competência abre portas. Seu posicionamento ajuda a construir o caminho para crescer, conquistar reconhecimento e ampliar suas oportunidades.</p>
        </div>
      </Section>
      {/* METHOD STEPS */}
      <Section className="bg-cream">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16"><Eyebrow>Como funciona</Eyebrow><h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">Quatro pilares para desenvolver sua ascensão profissional.</h2></div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { n: "01", title: "Raio X da Ascensão", icon: Target, intro: "O ponto de partida para compreender seu momento profissional.", text: "Uma etapa de diagnóstico e reflexão sobre sua trajetória, suas competências, seus diferenciais e os fatores que podem estar limitando seu crescimento.", end: "O objetivo é ampliar a consciência sobre sua situação atual e identificar oportunidades de desenvolvimento." },
              { n: "02", title: "Promoção Interna", icon: Crown, intro: "Desenvolva a capacidade de reconhecer e construir oportunidades de crescimento dentro dos ambientes profissionais.", text: "Compreenda a importância do posicionamento, do reconhecimento das suas entregas e da preparação para ocupar novos espaços e responsabilidades.", end: "" },
              { n: "03", title: "Capital de Ascensão", icon: Award, intro: "Reconheça e desenvolva os recursos que podem fortalecer sua trajetória profissional.", text: "Compreenda o valor dos seus conhecimentos, experiências, competências, relacionamentos e diferenciais na construção de novas oportunidades.", end: "" },
              { n: "04", title: "Posicionamento", icon: Sparkles, intro: "Aprenda a comunicar seu valor e construir uma presença profissional coerente com seus objetivos.", text: "Fortaleça sua imagem, visibilidade, reputação e autoridade para ser percebido de maneira estratégica nos ambientes em que deseja crescer.", end: "" },
            ].map((step) => <div key={step.n} className="group relative bg-card rounded-3xl p-6 border border-border hover:border-wine/40 transition-all hover:-translate-y-1 hover:shadow-2xl"><div className="flex items-center justify-between mb-6"><span className="font-display text-6xl text-wine/20 leading-none">{step.n}</span><step.icon className="size-7 text-wine" /></div><h3 className="font-display text-3xl mb-4">{step.title}</h3><p className="font-medium text-sm leading-relaxed">{step.intro}</p><p className="mt-4 text-sm text-muted-foreground leading-relaxed">{step.text}</p>{step.end && <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{step.end}</p>}</div>)}
          </div>
          <p className="mt-10 text-center font-display text-2xl italic text-wine">Quatro pilares. Uma jornada de desenvolvimento. Um novo olhar sobre sua trajetória profissional.</p>
          <div className="mt-8 flex justify-center"><CtaButton>Quero conhecer o método</CtaButton></div>
        </div>
      </Section>
      {/* TESTIMONIALS */}
      <Section>
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16"><Eyebrow>Quem viveu, recomenda</Eyebrow><h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">Experiências reais de desenvolvimento profissional.</h2><p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">Conhecimento, direcionamento e desenvolvimento podem transformar a maneira como você enxerga sua capacidade e conduz sua carreira.</p><p className="mt-4 text-sm text-muted-foreground max-w-3xl mx-auto">Depoimentos de pessoas que tiveram contato com o trabalho e a orientação da Liliane, não necessariamente com este curso gravado.</p></div>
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
          <div className="text-center mb-16"><Eyebrow><span className="text-gold">Tudo o que você recebe</span></Eyebrow><h2 className="mt-6 font-display text-4xl md:text-6xl text-balance">Mais do que aulas: uma jornada de <span className="text-gold italic">desenvolvimento e aplicação.</span></h2><p className="mt-6 text-lg text-cream/80 max-w-3xl mx-auto">Você terá conhecimento estruturado, exercícios para colocar o aprendizado em prática e uma oportunidade de aprofundar sua jornada diretamente comigo.</p></div>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { t: "Curso Códigos da Ascensão", d: "Aulas gravadas organizadas em uma jornada de desenvolvimento profissional, estruturada nos quatro pilares do método. Você poderá assistir aos conteúdos no seu ritmo, revisitar as aulas e avançar conforme sua disponibilidade. Acesso por 365 dias após a confirmação do pagamento." },
              { t: "Caderno de exercícios no Notion", d: "Um ambiente organizado para acompanhar sua jornada, registrar reflexões, realizar atividades e aplicar os conhecimentos apresentados nas aulas. O objetivo é que você não apenas assista aos conteúdos, mas transforme o aprendizado em ações concretas para sua carreira." },
              { t: "Desenvolvimento das barreiras invisíveis", d: "Uma jornada de reflexão e desenvolvimento para trabalhar as barreiras emocionais, culturais e de identidade que podem interferir no seu crescimento e posicionamento profissional." },
            ].map((b) => <div key={b.t} className="flex gap-4 p-6 rounded-2xl bg-cream/5 border border-cream/10 hover:border-gold/40 transition-colors"><div className="size-10 rounded-full bg-gold/15 text-gold flex items-center justify-center shrink-0"><Check className="size-5" /></div><div className="min-w-0"><h3 className="font-display text-2xl text-cream">{b.t}</h3><p className="mt-3 text-sm text-cream/70 leading-relaxed">{b.d}</p></div></div>)}
            <div className="p-6 rounded-2xl bg-gold/10 border border-gold/50">
              <Crown className="size-7 text-gold mb-4" />
              <h3 className="font-display text-2xl text-gold">Uma hora de mentoria individual com Liliane Almeida</h3>
              <p className="mt-4 font-semibold">Um encontro individual comigo, após a conclusão de toda a jornada.</p>
              <p className="mt-3 text-sm text-cream/80 leading-relaxed">Você terá direito a uma hora de mentoria individual com Liliane Almeida, para conversar sobre sua trajetória, suas percepções, seus desafios e os próximos movimentos para sua ascensão profissional.</p>
              <p className="mt-4 text-gold font-semibold">Investimento avulso a partir de R$ 1.200,00.</p>
              <p className="mt-3 text-sm text-cream/80 leading-relaxed">No Códigos da Ascensão, você recebe esse encontro como benefício especial, sem custo adicional, após concluir todas as aulas e todos os exercícios propostos.</p>
              <p className="mt-4 font-display text-xl italic text-gold">Uma hora comigo. Um olhar estratégico sobre sua trajetória. Um direcionamento para seus próximos passos.</p>
              <p className="mt-4 text-sm text-cream/80 leading-relaxed">A sessão deverá ser agendada após a conclusão de todas as aulas e exercícios, conforme as orientações de agendamento do programa.</p>
            </div>
          </div>
          <div className="mt-16">
            <div className="text-center mb-8"><Eyebrow><span className="text-gold">Bônus exclusivos</span></Eyebrow><h2 className="mt-4 font-display text-3xl md:text-4xl text-gold">Dois materiais complementares para fortalecer seu posicionamento.</h2></div>
            <div className="grid md:grid-cols-2 gap-5">
              {[
                { t: "E-book LinkedIn", d: "Aprenda a compreender melhor o potencial do LinkedIn para sua carreira, fortalecer sua presença profissional e utilizar a plataforma de maneira estratégica. Um material complementar para ajudar você a desenvolver sua visibilidade e comunicar melhor seu valor." },
                { t: "E-book 8 Benefícios do Posicionamento Profissional de Destaque", d: "Um conteúdo para compreender por que o posicionamento profissional influencia sua visibilidade, reputação, reconhecimento, autoridade e oportunidades de crescimento." },
              ].map((b) => <div key={b.t} className="p-6 rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/10 to-transparent"><Sparkles className="size-5 text-gold mb-3" /><h3 className="font-display text-2xl text-cream">{b.t}</h3><p className="mt-3 text-sm text-cream/70 leading-relaxed">{b.d}</p><p className="mt-4 text-xs uppercase tracking-widest text-gold">Material complementar incluído no curso</p></div>)}
            </div>
          </div>
        </div>
      </Section>
      {/* PRICE / OFFER */}
      <Section id="aplicacao">
        <div className="mx-auto max-w-6xl">
          <div className="bg-card border border-wine/20 rounded-3xl shadow-2xl p-6 md:p-14 text-center relative overflow-hidden">
            <div className="absolute -top-32 -right-32 size-96 rounded-full bg-wine/10 blur-3xl" aria-hidden />
            <div className="absolute -bottom-32 -left-32 size-96 rounded-full bg-gold/10 blur-3xl" aria-hidden />
            <div className="relative">
              <Eyebrow>Sua aplicação</Eyebrow>
              <h2 className="mt-6 font-display text-4xl md:text-5xl text-balance">Uma experiência de desenvolvimento profissional com um encontro individual de alto valor.</h2>
              <div className="mt-6 space-y-4 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                <p>Imagine ter acesso a um método estruturado para desenvolver seu posicionamento profissional e, ao concluir a jornada, ainda poder conversar individualmente comigo durante uma hora sobre sua trajetória e seus próximos passos.</p>
                <p>O Códigos da Ascensão reúne aulas gravadas, exercícios práticos, materiais complementares e uma sessão individual de mentoria após a conclusão do programa.</p>
              </div>
              <div className="mt-8 rounded-2xl border border-wine/20 bg-wine/5 p-6 max-w-3xl mx-auto"><p className="font-display text-2xl text-wine">Uma hora de mentoria individual com Liliane Almeida tem investimento avulso a partir de R$ 1.200,00.</p><p className="mt-3 text-muted-foreground">No Códigos da Ascensão, essa sessão está incluída como benefício especial para quem concluir todas as aulas e exercícios.</p></div>
              <div className="my-10 flex flex-col items-center gap-3"><span className="text-sm uppercase tracking-widest text-wine font-semibold">Códigos da Ascensão</span><div className="font-display text-6xl md:text-8xl text-wine leading-none">R$ <span className="tabular-nums">297,00</span></div><span className="text-sm text-muted-foreground max-w-xl">Pagamento à vista ou parcelamento conforme as condições disponíveis no checkout da Kiwify.</span></div>
              <p className="mb-8 text-muted-foreground max-w-3xl mx-auto">Você investe no seu desenvolvimento, percorre os quatro pilares do método e ainda tem a oportunidade de receber um direcionamento individual comigo ao concluir sua jornada.</p>
              <CtaButton>Quero começar minha ascensão</CtaButton>
            </div>
          </div>
        </div>
      </Section>
      {/* SERIOUS TALK */}
      <section className="bg-wine text-cream px-6 md:px-10 py-12 md:py-16">
        <div className="mx-auto max-w-4xl">
          <Eyebrow><span className="text-gold">Uma conversa séria</span></Eyebrow>
          <h2 className="mt-4 font-display text-3xl md:text-5xl leading-tight text-balance">Você já identificou seu momento. <em className="text-gold">O que vai fazer com essa informação?</em></h2>
          <div className="mt-6 space-y-4 text-base md:text-lg text-cream/85 leading-relaxed">
            <p>Ao realizar o Diagnóstico Códigos da Ascensão, você dedicou alguns minutos para olhar para sua trajetória profissional.</p>
            <p>Talvez tenha identificado pontos fortes. Talvez tenha percebido aspectos que precisam de atenção. Talvez tenha reconhecido que está na hora de parar de esperar que as oportunidades aconteçam espontaneamente.</p>
            <p>Mas existe uma diferença entre reconhecer o que precisa mudar e efetivamente começar a mudança.</p>
            <p>O diagnóstico é o primeiro passo. O desenvolvimento começa quando você decide agir.</p>
            <p>O Códigos da Ascensão oferece uma jornada estruturada para trabalhar suas barreiras invisíveis, desenvolver seus recursos profissionais e fortalecer seu posicionamento.</p>
            <p>Você pode continuar esperando que as pessoas reconheçam espontaneamente seu potencial.</p>
            <p>Ou pode começar a construir, com consciência e estratégia, o próximo capítulo da sua trajetória.</p>
          </div>
          <p className="mt-6 font-display text-2xl italic text-gold text-balance">Você não precisa se tornar outra pessoa para crescer. Precisa reconhecer seu valor, desenvolver seu posicionamento e aprender a ocupar o espaço que deseja conquistar.</p>
          <div className="mt-8"><CtaButton>Quero dar meu próximo passo</CtaButton></div>
        </div>
      </section>
      {/* AUTHORITY */}
      <Section>
        <div className="mx-auto max-w-6xl grid md:grid-cols-[minmax(0,1fr)_1.4fr] gap-14 items-center">
          <div className="relative"><div className="overflow-hidden rounded-[2rem] border border-wine/20 shadow-xl aspect-[4/5] max-h-[520px]"><img src={lilianeHero} width={800} height={1000} alt="Liliane Almeida, PhD" loading="lazy" className="w-full h-full object-cover" /></div></div>
          <div className="min-w-0"><Eyebrow>Quem te acompanha</Eyebrow><h2 className="mt-6 font-display text-5xl md:text-6xl">Liliane Almeida, <em className="text-wine">PhD</em></h2>
            <div className="mt-6 space-y-4 text-base text-muted-foreground leading-relaxed">
              <p>Doutora em Administração pela ESPM, professora universitária, pesquisadora e mentora de carreira, liderança e posicionamento profissional.</p>
              <p>Com mais de 30 anos de experiência profissional, construiu sua trajetória conectando conhecimento acadêmico, experiência de mercado e desenvolvimento de pessoas.</p>
              <p>Atua na formação e no desenvolvimento de profissionais e lideranças, ajudando pessoas a reconhecerem seus diferenciais, fortalecerem suas competências e construírem trajetórias profissionais mais estratégicas.</p>
              <p>Sua atuação reúne experiência em Administração, Gestão de Pessoas, Liderança, Estratégia, Empreendedorismo e Desenvolvimento Profissional.</p>
              <p>O Códigos da Ascensão nasceu da compreensão de que competência e dedicação são fundamentais, mas precisam estar acompanhadas de consciência, posicionamento e estratégia.</p>
            </div>
            <ul className="mt-8 space-y-3">{["PhD em Administração", "Professora e pesquisadora", "Mentora de carreira e posicionamento profissional", "Mais de 30 anos de experiência profissional", "Experiência em formação de profissionais e lideranças"].map((c) => <li key={c} className="flex items-center gap-3 text-sm text-ink"><Crown className="size-4 shrink-0 text-gold" /><span>{c}</span></li>)}</ul>
          </div>
        </div>
      </Section>
      {/* FAQ */}
      <Section className="bg-cream">
        <div className="mx-auto max-w-3xl">
          <div className="text-center mb-14"><Eyebrow>Perguntas frequentes</Eyebrow><h2 className="mt-6 font-display text-4xl md:text-5xl">Ainda tem dúvidas sobre o Códigos da Ascensão?</h2></div>
          <div className="space-y-3">
            {[
              { q: "Para quem é o Códigos da Ascensão?", a: "Para profissionais que desejam desenvolver seu posicionamento, reconhecer seus diferenciais, fortalecer sua presença profissional e construir novas oportunidades de crescimento, independentemente da área de atuação ou do momento da carreira." },
              { q: "Preciso ocupar um cargo de liderança?", a: "Não. O programa também é indicado para profissionais que desejam conquistar reconhecimento, crescer na carreira, assumir novas responsabilidades ou se preparar para oportunidades futuras." },
              { q: "O curso é gravado?", a: "Sim. As aulas são gravadas e organizadas em uma jornada estruturada. Você poderá acompanhar os conteúdos no seu ritmo e realizar os exercícios propostos no Notion." },
              { q: "Como funcionam os exercícios?", a: "Você terá acesso a um ambiente organizado no Notion, com atividades e exercícios para refletir sobre seu momento profissional e aplicar os aprendizados do programa." },
              { q: "Terei contato direto com a Liliane?", a: "Sim. Após concluir todas as aulas e todos os exercícios do programa, você terá direito a uma hora de mentoria individual com Liliane Almeida, mediante agendamento." },
              { q: "Quanto custa uma hora de mentoria individual com Liliane?", a: "O investimento avulso em uma hora de mentoria individual com Liliane Almeida parte de R$ 1.200,00. No Códigos da Ascensão, você recebe uma sessão individual de uma hora como benefício especial após a conclusão integral do programa." },
              { q: "Por quanto tempo terei acesso ao curso?", a: "Você terá acesso ao conteúdo por 365 dias após a confirmação do pagamento. Nesse período, poderá acompanhar as aulas e realizar os exercícios no seu ritmo." },
              { q: "O curso serve para quem já tem muitos anos de experiência?", a: "Sim. A experiência profissional é um recurso importante, mas nem sempre é acompanhada de posicionamento estratégico. O programa ajuda a refletir sobre como valorizar sua trajetória e construir novas possibilidades." },
              { q: "O curso ajuda quem deseja mudar de emprego ou buscar uma promoção?", a: "Sim. Os conteúdos podem contribuir para desenvolver clareza sobre seus diferenciais, comunicar melhor suas competências e preparar movimentos profissionais mais estratégicos. O programa oferece ferramentas de desenvolvimento, mas não garante promoção ou contratação." },
              { q: "Como recebo acesso ao curso?", a: "Após a confirmação do pagamento, você terá acesso ao conteúdo por 365 dias, conforme o fluxo de entrega configurado na Kiwify." },
              { q: "O que está incluído no investimento?", a: "O curso gravado Códigos da Ascensão, os exercícios no Notion, uma hora de mentoria individual após a conclusão de todas as aulas e exercícios, o e-book LinkedIn e o e-book 8 Benefícios do Posicionamento Profissional de Destaque." },
            ].map((f) => <details key={f.q} className="group bg-card border border-border rounded-2xl p-6 open:border-wine/40 transition-colors"><summary className="flex items-center justify-between gap-4 cursor-pointer list-none font-display text-xl">{f.q}<span aria-hidden="true" className="shrink-0 text-wine text-2xl group-open:rotate-45 transition-transform">+</span></summary><p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p></details>)}
          </div>
          <div className="mt-16 text-center">
            <CtaButton>QUERO GARANTIR MINHA VAGA</CtaButton>
            <p className="mt-4 text-sm font-semibold text-wine">Preço por tempo limitado.</p>
          </div>
        </div>
      </Section>
      {/* FOOTER */}
      <footer className="bg-ink text-cream/80 px-6 md:px-10 py-16">
        <div className="mx-auto max-w-6xl grid md:grid-cols-3 gap-10 items-start">
          <div><div className="font-display text-3xl text-cream mb-2">Liliane Almeida<span className="text-gold">, PhD</span></div><p className="text-sm leading-relaxed">Um programa de desenvolvimento profissional para quem deseja transformar competência em posicionamento, reconhecimento e autoridade.</p><p className="mt-4 text-sm text-cream/60">Códigos da Ascensão</p></div>
          <div><h4 className="font-display text-xl text-gold mb-4">Suporte oficial</h4><ul className="space-y-2 text-sm"><li className="flex items-center gap-2"><MessageCircle className="size-4 shrink-0 text-gold" /><a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="hover:text-cream underline-offset-4 hover:underline">Falar no WhatsApp</a></li><li className="flex items-center gap-2"><Instagram className="size-4 shrink-0 text-gold" /><a href="https://www.instagram.com/lilianealmeida.phd/" target="_blank" rel="noreferrer" className="hover:text-cream underline-offset-4 hover:underline">@lilianealmeida.phd</a></li></ul></div>
          <div><h4 className="font-display text-xl text-gold mb-4">Mentora</h4><p className="text-sm leading-relaxed">Liliane Almeida, PhD — Mentora de carreira, liderança e posicionamento profissional.</p><p className="mt-3 text-sm">CRA 5-000121.</p></div>
        </div>
        <div className="mx-auto max-w-6xl mt-12 pt-8 border-t border-cream/10 text-xs text-cream/50"><span>© 2026 Liliane Almeida — Códigos da Ascensão. Todos os direitos reservados.</span></div>
      </footer>
    </main>
  );
}
