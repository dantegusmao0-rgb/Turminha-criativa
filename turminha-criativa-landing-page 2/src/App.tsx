import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Cloud, 
  Printer, 
  CheckCircle2, 
  AlertTriangle, 
  Smile, 
  ChevronDown, 
  ChevronUp, 
  Star, 
  Lock, 
  Smartphone, 
  BookOpen, 
  PenTool, 
  Award, 
  Layers, 
  HelpCircle,
  Eye,
  ShieldCheck,
  ShoppingBag
} from 'lucide-react';

// Types and Interfaces
interface NotebookItem {
  id: string;
  title: string;
  benefit: string;
  description: string;
  pages: number;
  color: string;
  textColor: string;
  icon: React.ReactNode;
  skills: string[];
  image: string;
}

interface Testimonial {
  name: string;
  location: string;
  childAge: string;
  text: string;
  rating: number;
  avatarBg: string;
  avatarText: string;
}

export default function App() {
  // State for interactive features
  const [selectedAge, setSelectedAge] = useState<number>(4);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [showLiveNotification, setShowLiveNotification] = useState<boolean>(true);
  const [notificationText, setNotificationText] = useState<string>('Mariana S. acabou de garantir o acesso de 4 anos');
  const [activeNotebookTab, setActiveNotebookTab] = useState<string>('alfabetizacao');
  const [isSampleModalOpen, setIsSampleModalOpen] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState({ minutes: 14, seconds: 53 });

  // Countdown timer for subtle scarcity (only in pricing section, not aggressive top header)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { minutes: prev.minutes - 1, seconds: 59 };
        } else {
          return { minutes: 15, seconds: 0 }; // Loop subtle timer
        }
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulating live purchase activity every 12 seconds to boost conversion trust
  useEffect(() => {
    const purchases = [
      'Ana Paula K. de São Paulo acabou de baixar o material para o Lucca (5 anos)',
      'Beatriz M. do Rio de Janeiro comprou para sua filha de 3 anos',
      'Cláudia R. de Belo Horizonte acabou de receber o PDF no e-mail',
      'Gabriela F. de Curitiba comentou: "Imprimi hoje e meu filho amou!"',
      'Juliana T. garantiu o desconto de R$ 9,90 agora mesmo'
    ];
    
    const interval = setInterval(() => {
      const randomPurchase = purchases[Math.floor(Math.random() * purchases.length)];
      setNotificationText(randomPurchase);
      setShowLiveNotification(true);
      
      // Auto-hide after 5 seconds
      setTimeout(() => {
        setShowLiveNotification(false);
      }, 5000);
    }, 14000);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Notebooks Data
  const notebooks: NotebookItem[] = [
    {
      id: 'alfabetizacao',
      title: 'Caderno de Alfabetização',
      benefit: 'Aprender as letras com amor',
      description: 'Método fônico e silábico ilustrado para associar sons e letras de forma natural e sem cobrança excessiva.',
      pages: 450,
      color: '#F8C8D8',
      textColor: '#7C3A4D',
      icon: <BookOpen className="w-6 h-6 text-[#7C3A4D]" />,
      skills: ['Reconhecimento de letras', 'Associação fonema-grafema', 'Primeiras palavras'],
      image: 'https://cdn.usegalileo.ai/sdxl10/c3c9780e-3603-4c55-8d59-25f09623101e.png'
    },
    {
      id: 'matematica',
      title: 'Caderno de Matemática Divertida',
      benefit: 'Números viram brincadeira',
      description: 'Contagem de bichinhos, raciocínio lógico básico e associação de quantidades com desenhos cheios de vida.',
      pages: 420,
      color: '#BFE7F7',
      textColor: '#1E4E63',
      icon: <Sparkles className="w-6 h-6 text-[#1E4E63]" />,
      skills: ['Contagem visual', 'Raciocínio lógico', 'Formas geométricas simples'],
      image: 'https://cdn.usegalileo.ai/sdxl10/c0f6f43e-a4c3-4d76-b51e-28ca7ec05374.png'
    },
    {
      id: 'coordenacao',
      title: 'Caderno de Coordenação Motora',
      benefit: 'Firmeza e controle para as mãozinhas',
      description: 'Caminhos do lápis, pontilhados divertidos e labirintos que preparam a criança para a escrita correta com leveza.',
      pages: 380,
      color: '#FFE58F',
      textColor: '#6B5200',
      icon: <PenTool className="w-6 h-6 text-[#6B5200]" />,
      skills: ['Preensão do lápis', 'Traçados curvos e retos', 'Firmeza muscular'],
      image: 'https://cdn.usegalileo.ai/sdxl10/6720d2d2-8b01-460d-8547-495b5c962b45.png'
    },
    {
      id: 'colorir',
      title: 'Caderno de Colorir & Criatividade',
      benefit: 'Expressão livre e foco total',
      description: 'Desenhos autorais de alta qualidade com contornos grossos ideais para a faixa etária de 3 a 7 anos.',
      pages: 500,
      color: '#D9C7F7',
      textColor: '#42325E',
      icon: <Smile className="w-6 h-6 text-[#42325E]" />,
      skills: ['Teoria das cores', 'Foco e paciência', 'Imaginação e criatividade'],
      image: 'https://cdn.usegalileo.ai/sdxl10/37207455-8120-435b-8012-788c005391ca.png'
    },
    {
      id: 'jogos',
      title: 'Caderno de Jogos Educativos',
      benefit: 'Aprender jogando em família',
      description: 'Jogo da memória, quebra-cabeças recortáveis, dominós de bichinhos e sombras para destacar e jogar juntos.',
      pages: 350,
      color: '#CDECCF',
      textColor: '#234E27',
      icon: <Award className="w-6 h-6 text-[#234E27]" />,
      skills: ['Socialização', 'Percepção visual', 'Resolução de problemas'],
      image: 'https://cdn.usegalileo.ai/sdxl10/89776f87-5778-450b-932d-209e992cc869.png'
    },
    {
      id: 'silabas',
      title: 'Caderno de Sílabas e Leitura',
      benefit: 'O clique da leitura em poucas semanas',
      description: 'Junção de consoantes e vogais explicada com pequenas historinhas e exercícios dinâmicos de completar.',
      pages: 400,
      color: '#F8C8D8',
      textColor: '#7C3A4D',
      icon: <Layers className="w-6 h-6 text-[#7C3A4D]" />,
      skills: ['Junção silábica', 'Leitura guiada de palavras', 'Autonomia na leitura'],
      image: 'https://cdn.usegalileo.ai/sdxl10/893c834a-9128-485a-83b6-128b76eb5268.png'
    },
    {
      id: 'alfabeto',
      title: 'Caderno de Alfabeto Traçado',
      benefit: 'Caligrafia sem cansaço',
      description: 'Letras em tamanho grande com setas indicativas de direção para treinar os movimentos corretos de cada letra.',
      pages: 320,
      color: '#BFE7F7',
      textColor: '#1E4E63',
      icon: <PenTool className="w-6 h-6 text-[#1E4E63]" />,
      skills: ['Direcionalidade da escrita', 'Letras maiúsculas', 'Memória motora'],
      image: 'https://cdn.usegalileo.ai/sdxl10/4e5e7790-2da8-444a-a71d-55e69e40638e.png'
    },
    {
      id: 'bonus',
      title: 'Bônus Exclusivos de Lançamento',
      benefit: 'Materiais extras de apoio',
      description: 'Cronograma sugerido de 15 minutos por dia, Guia Anti-Telas para mães e Flashcards de sentimentos.',
      pages: 200,
      color: '#FFE58F',
      textColor: '#6B5200',
      icon: <Sparkles className="w-6 h-6 text-[#6B5200]" />,
      skills: ['Inteligência emocional', 'Rotina leve', 'Uso inteligente do tempo'],
      image: 'https://cdn.usegalileo.ai/sdxl10/c3c9780e-3603-4c55-8d59-25f09623101e.png'
    }
  ];

  // Age Specific Insights for Widget
  const ageInsights = {
    3: {
      focus: 'Coordenação Grossa e Percepção',
      text: 'Para crianças de 3 anos, o foco está em traçados livres, identificação das cores, formas geométricas básicas e desenvolvimento da fala e vocabulário através de estímulos divertidos.',
      highlight: 'Perfeito para substituir as telas matinais com foco de 10 a 15 minutos.'
    },
    4: {
      focus: 'Coordenação Fina e Primeiras Letras',
      text: 'Aos 4 anos, a criança começa a dominar melhor o lápis. Os labirintos, pontilhados e o reconhecimento visual do alfabeto começam a fazer muito sentido para ela de forma lúdica.',
      highlight: 'Ajuda a dar autonomia e preparar para a rotina da escolinha.'
    },
    5: {
      focus: 'Alfabetização e Contagem Ativa',
      text: 'Aos 5 anos, o interesse por juntar sons e contar objetos atinge o ápice! Nossas atividades de associação numérica e o método fônico dão um salto gigantesco no aprendizado.',
      highlight: 'Aumenta a confiança da criança e reduz a frustração com lições tradicionais.'
    },
    6: {
      focus: 'Escrita Própria e Sílabas Simples',
      text: 'Com 6 anos, a criança consolida as sílabas e começa a ler pequenas frases. O Caderno de Sílabas e Leitura vira o companheiro ideal de todas as tardes.',
      highlight: 'Excelente reforço escolar caseiro sem cara de cobrança.'
    },
    7: {
      focus: 'Fluidez de Leitura e Operações Lógicas',
      text: 'Aos 7 anos, o material fixa a ortografia correta, caligrafia fluida e introduz pequenos desafios matemáticos de somar e subtrair ilustrados.',
      highlight: 'Garante que seu filho fique avançado no ano letivo com orgulho.'
    }
  };

  // Testimonials list
  const testimonials: Testimonial[] = [
    {
      name: 'Renata Vasconcellos',
      location: 'Campinas - SP',
      childAge: 'Mãe do Léo (4 anos)',
      text: 'Eu já não sabia mais o que fazer para tirar o Léo do tablet. Ele chorava toda vez que eu desligava. O Turminha Criativa salvou meus finais de tarde! Ele mesmo pede para pegar as folhas e "trabalhar" igual a mamãe. Imprimi tudo na impressora comum e o valor de 9,90 se pagou no primeiro dia!',
      rating: 5,
      avatarBg: '#F8C8D8',
      avatarText: 'RV'
    },
    {
      name: 'Camila Moreira',
      location: 'Salvador - BA',
      childAge: 'Mãe da Sofia (3 anos) e do Arthur (6 anos)',
      text: 'Comprar atividades prontas economizou horas que eu passava procurando no Pinterest. O material é lindo demais, as cores pastéis deixam as crianças calmas e focadas. Meu filho de 6 anos já está lendo as palavrinhas simples por causa do caderno de sílabas. Nota mil!',
      rating: 5,
      avatarBg: '#BFE7F7',
      avatarText: 'CM'
    },
    {
      name: 'Dra. Aline Mendes',
      location: 'Curitiba - PR',
      childAge: 'Mãe do Murilo (5 anos)',
      text: 'Como psicopedagoga e mãe, fiquei encantada com a sequência didática do material. Não é um monte de folha solta sem nexo, existe uma progressão pedagógica real. O Murilo desenvolveu muito a firmeza na mão e o traçado das letras. Recomendo muito na minha clínica e em casa.',
      rating: 5,
      avatarBg: '#FFE58F',
      avatarText: 'AM'
    },
    {
      name: 'Tatiane Ribeiro',
      location: 'Goiânia - GO',
      childAge: 'Mãe da Valentina (7 anos)',
      text: 'Minha filha estava com um pouco de atraso na alfabetização devido à pandemia e o reforço custava 350 reais por mês. Resolvi testar o material por R$ 9,90 sem muita expectativa, mas o resultado superou tudo. Prático, enviou na hora para o meu e-mail e as atividades são viciantes de tão gostosas.',
      rating: 5,
      avatarBg: '#D9C7F7',
      avatarText: 'TR'
    },
    {
      name: 'Mariana Drummond',
      location: 'Niterói - RJ',
      childAge: 'Mãe da Isabella (5 anos)',
      text: 'Excelente investimento! O material chega super arrumado em formato PDF. Baixei no celular e enviei pro WhatsApp da gráfica do bairro, custou centavos para imprimir e minha filha passa horas concentrada. O clima da casa mudou, menos telas e mais conversas.',
      rating: 5,
      avatarBg: '#CDECCF',
      avatarText: 'MD'
    }
  ];

  // FAQ Data
  const faqs = [
    {
      question: 'Como vou receber o material do Turminha Criativa?',
      answer: 'O envio é 100% digital e imediato! Assim que o seu pagamento for confirmado (o PIX e o cartão aprovam na mesma hora), você receberá um e-mail com os links de acesso para baixar todos os arquivos em formato PDF de alta qualidade.'
    },
    {
      question: 'O material é físico ou digital?',
      answer: 'É um produto digital. Nós não enviamos livros pelo correio. Isso é ótimo porque elimina o frete caro e demorado, permite que você pague apenas R$ 9,90 e você pode imprimir no seu ritmo, quantas vezes desejar.'
    },
    {
      question: 'Posso imprimir as atividades quantas vezes eu quiser?',
      answer: 'Sim! Uma das maiores vantagens é que os arquivos são seus para sempre. Se o seu filho errar a atividade, se quiser repetir daqui a alguns meses ou se você tiver mais de um filho, basta imprimir a mesma página novamente.'
    },
    {
      question: 'Funciona para qual faixa etária?',
      answer: 'Foi perfeitamente desenhado por pedagogos para crianças de 3 a 7 anos de idade. Ele cobre desde os estímulos de coordenação motora grossa e fina (para os menores) até a alfabetização completa e matemática divertida (para os maiores).'
    },
    {
      question: 'Preciso ter uma impressora colorida obrigatoriamente?',
      answer: 'Não! Embora os cabeçalhos tenham tons pastéis lindos, todas as atividades principais de escrita, desenho e traçado foram feitas pensadas para funcionar perfeitamente em preto e branco (impressão monocromática clássica), economizando tinta da sua impressora caseira.'
    },
    {
      question: 'Existe alguma mensalidade ou taxa oculta?',
      answer: 'Não, de forma alguma. O pagamento de R$ 9,90 é único. Você paga uma vez e tem acesso vitalício a todo o pacote de mais de 3.000 atividades, sem assinaturas recorrentes ou cobranças surpresas no seu cartão.'
    }
  ];

  return (
    <div className="min-h-screen relative text-slate-800 antialiased overflow-x-hidden" style={{ backgroundColor: '#FAF8F5' }}>
      
      {/* Dynamic Trust Alert Banner (Bottom Left or Top) */}
      {showLiveNotification && (
        <div className="fixed bottom-4 left-4 z-50 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl border border-[#F8C8D8] flex items-center gap-3 transition-all duration-500 animate-bounce max-w-sm">
          <div className="w-3 h-3 bg-emerald-500 rounded-full animate-ping shrink-0" />
          <div className="bg-[#CDECCF] p-1.5 rounded-full shrink-0">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
          </div>
          <p className="text-xs font-medium text-slate-700">
            {notificationText}
          </p>
          <button 
            onClick={() => setShowLiveNotification(false)}
            className="text-slate-400 hover:text-slate-600 text-xs font-bold pl-1"
          >
            ×
          </button>
        </div>
      )}

      {/* Top Value / Safe Header */}
      <div className="bg-gradient-to-r from-[#F8C8D8] via-[#FFE58F] to-[#BFE7F7] text-center py-2 px-4 border-b border-white/20 relative z-20">
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-slate-800 flex items-center justify-center gap-2 flex-wrap">
          <Sparkles className="w-4 h-4 text-amber-600 animate-spin" style={{ animationDuration: '6s' }} />
          <span>PROMOÇÃO DE LANÇAMENTO: ACESSO VITALÍCIO COM 65% DE DESCONTO SÓ HOJE</span>
          <span className="hidden md:inline bg-white/60 px-2 py-0.5 rounded-full text-[11px] border border-amber-400">⚡ PDF Pronto para Imprimir</span>
        </p>
      </div>

      {/* Decorative Floating Background Elements */}
      <div className="absolute top-20 right-[-5%] text-[#F8C8D8]/30 pointer-events-none select-none hidden lg:block">
        <Cloud className="w-44 h-44 fill-current" />
      </div>
      <div className="absolute top-96 left-[-5%] text-[#BFE7F7]/40 pointer-events-none select-none hidden lg:block">
        <Cloud className="w-64 h-64 fill-current" />
      </div>
      <div className="absolute top-[1800px] right-2 text-[#FFE58F]/30 pointer-events-none select-none hidden md:block">
        <svg className="w-24 h-24 fill-current" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      </div>

      {/* ==================== 1. HERO SECTION ==================== */}
      <section className="relative pt-8 pb-16 sm:pb-24 px-4 overflow-hidden bg-gradient-to-b from-[#BFE7F7]/30 via-[#F8C8D8]/10 to-transparent">
        <div className="max-w-6xl mx-auto text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white px-4 py-1.5 rounded-full shadow-sm text-xs sm:text-sm font-medium text-slate-700 border border-amber-200/60 mb-6 mx-auto animate-pulse">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500"></span>
            <span>Biblioteca Completa Digital para Mães e Educadoras</span>
          </div>

          {/* Headline */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-800 tracking-tight leading-[1.15] max-w-4xl mx-auto">
            +3.000 atividades prontas para <span className="underline decoration-[#F8C8D8] decoration-wavy decoration-2">imprimir</span> e ajudar seu filho a aprender brincando em casa
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
            Sem depender de celular, sem estresse e sem gastar fortunas com reforço escolar ou livros caros. Atividades lúdicas de 3 a 7 anos.
          </p>

          {/* Soft CTA Button with directional caption */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="bg-white hover:bg-slate-50 text-slate-800 font-bold px-8 py-4 rounded-full shadow-md hover:shadow-lg transition-all transform hover:-translate-y-0.5 border-2 border-[#BFE7F7] flex items-center gap-3 text-base sm:text-lg cursor-pointer"
            >
              <span>Ver como funciona</span>
              <ChevronDown className="w-5 h-5 text-[#7C3A4D] animate-bounce" />
            </button>
            <p className="text-xs text-slate-500 font-medium flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5 text-slate-400" /> Leva menos de 2 minutos para conhecer a proposta completa abaixo
            </p>
          </div>

          {/* REAL PRODUCT IMAGES & EMOTIONAL BLOCK */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center max-w-6xl mx-auto">
            
            {/* Left side: Hero Product Image */}
            <div className="md:col-span-6 lg:col-span-7 relative group">
              <div className="absolute -top-6 -left-6 bg-white text-rose-500 font-bold px-4 py-2 text-sm rounded-2xl shadow-lg transform -rotate-6 z-10 border border-rose-100 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> 3.000+ Atividades
              </div>
              
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white transform transition-transform group-hover:scale-[1.01]">
                <img 
                  src="https://cdn.usegalileo.ai/sdxl10/c3c9780e-3603-4c55-8d59-25f09623101e.png" 
                  alt="Turminha Criativa - Caderno de Alfabetização" 
                  className="w-full h-auto"
                />
              </div>

              {/* Floating elements to give depth */}
              <div className="absolute -bottom-6 -right-6 bg-white p-3 rounded-2xl shadow-xl border border-slate-50 hidden sm:flex items-center gap-3 max-w-[200px] animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-10 h-10 rounded-full bg-[#CDECCF] flex items-center justify-center text-emerald-700">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <p className="text-[10px] font-bold text-slate-700 leading-tight">Envio Automático via E-mail</p>
              </div>
            </div>

            {/* Right side: Secondary emotional preview */}
            <div className="md:col-span-6 lg:col-span-5 space-y-6">
              <div className="bg-white/80 backdrop-blur-md p-6 rounded-[2rem] shadow-xl border border-white/50 space-y-4 text-left">
                <div className="inline-flex bg-amber-50 text-amber-700 font-bold px-3 py-1 rounded-full text-[10px] uppercase tracking-wider items-center gap-1.5">
                  <Star className="w-3 h-3 fill-amber-500 text-amber-500" /> Material Premium
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-800 leading-tight">
                  A ajuda que você precisava para uma rotina leve e educativa
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Chega de procurar atividades soltas na internet. Tenha em mãos um método testado que as crianças adoram e as mães confiam.
                </p>
                
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="bg-[#BFE7F7]/30 p-3 rounded-2xl border border-[#BFE7F7]/50 flex flex-col items-center gap-1">
                    <Smartphone className="w-5 h-5 text-cyan-700" />
                    <span className="text-[10px] font-bold text-slate-700">Baixe no Celular</span>
                  </div>
                  <div className="bg-[#F8C8D8]/30 p-3 rounded-2xl border border-[#F8C8D8]/50 flex flex-col items-center gap-1">
                    <Printer className="w-5 h-5 text-rose-700" />
                    <span className="text-[10px] font-bold text-slate-700">Imprima em Casa</span>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 rounded-[2rem] shadow-xl text-left text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -mr-10 -mt-10 blur-xl" />
                <div className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                    {[1,2,3].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-800 bg-slate-700 flex items-center justify-center text-[10px] font-bold">Mãe</div>
                    ))}
                  </div>
                  <div>
                    <div className="flex text-amber-400">
                      {[1,2,3,4,5].map(i => <Star key={i} className="w-3 h-3 fill-current" />)}
                    </div>
                    <p className="text-[11px] font-medium text-slate-300">Aprovado por +14 mil mães</p>
                  </div>
                </div>
                <p className="mt-4 text-xs italic text-slate-100 leading-relaxed">
                  "Minha filha de 5 anos amou! Agora ela mesma pede para pintar e fazer as letrinhas. O material é lindo!"
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== INTERACTIVE AGE TOOL BANNER ==================== */}
      <section className="bg-white py-8 border-y border-slate-100 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Simulador de Atividades por Idade</p>
          <h3 className="text-lg sm:text-xl font-bold text-slate-700 mb-4">Veja o foco do aprendizado de acordo com a idade do seu filho:</h3>
          
          {/* Age Buttons */}
          <div className="flex justify-center flex-wrap gap-2 sm:gap-3 mb-6">
            {[3, 4, 5, 6, 7].map((age) => (
              <button
                key={age}
                onClick={() => setSelectedAge(age)}
                className={`px-5 py-2.5 rounded-full font-bold text-sm sm:text-base transition-all cursor-pointer ${
                  selectedAge === age 
                    ? 'shadow-md scale-105 border-2 border-slate-700' 
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200'
                }`}
                style={{ 
                  backgroundColor: selectedAge === age ? (
                    age === 3 ? '#F8C8D8' : age === 4 ? '#BFE7F7' : age === 5 ? '#FFE58F' : age === 6 ? '#D9C7F7' : '#CDECCF'
                  ) : undefined 
                }}
              >
                {age} Anos
              </button>
            ))}
          </div>

          {/* Age content panel */}
          <div className="bg-[#FAF8F5] p-5 rounded-2xl border border-slate-200 text-left max-w-2xl mx-auto transition-all duration-300">
            <div className="flex items-center justify-between gap-2 mb-2 flex-wrap">
              <span className="text-xs font-bold uppercase px-2.5 py-1 rounded bg-white text-slate-700 border border-slate-200">
                Foco Pedagógico:
              </span>
              <span className="text-sm font-bold text-slate-800">
                {ageInsights[selectedAge as keyof typeof ageInsights].focus}
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {ageInsights[selectedAge as keyof typeof ageInsights].text}
            </p>
            <div className="mt-3 pt-2 border-t border-dashed border-slate-200 flex items-center gap-2 text-xs font-medium text-emerald-800">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span>{ageInsights[selectedAge as keyof typeof ageInsights].highlight}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. IDENTIFICATION / PROBLEM SECTION ==================== */}
      <section id="como-funciona" className="py-16 sm:py-20 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-rose-500 bg-rose-50 px-3 py-1 rounded-full">Dilema de Mãe</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mt-3 leading-tight">
              A verdade que ninguém te conta sobre as telas e a rotina em casa...
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Se você se sente culpada ou exausta no fim do dia, saiba que você não está sozinha.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* The Real Problems Grid */}
            <div className="space-y-4">
              
              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex gap-3.5 items-start">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">O imã das telas (Celular e TV)</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Sabemos que o celular distrai por uns minutos, mas o preço é alto: irritabilidade, falta de foco e sono agitado.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex gap-3.5 items-start">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Mães sobrecarregadas e sem tempo</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Pesquisar na internet, baixar arquivos com vírus ou tentar inventar brincadeiras do zero gasta uma energia preciosa que você não tem.
                  </p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F5] border border-slate-100 flex gap-3.5 items-start">
                <div className="p-2 rounded-xl bg-rose-50 text-rose-600 shrink-0 mt-0.5">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm sm:text-base">Reforço escolar ou livrarias caras</h4>
                  <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                    Livros de atividades infantis nas lojas custam mais de R$ 40 ou R$ 50 cada um, duram poucas horas e a criança logo perde o interesse.
                  </p>
                </div>
              </div>

            </div>

            {/* Emotional Empathetic Copy Side Card */}
            <div className="bg-gradient-to-br from-[#F8C8D8]/20 to-[#FFE58F]/30 p-6 sm:p-8 rounded-3xl border border-[#F8C8D8]/50 text-left space-y-4">
              <span className="text-[28px]">💝</span>
              <h3 className="text-xl font-bold text-slate-800">Uma rotina sem culpa é possível</h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Você não precisa ser uma "super-mãe" perfeita 24 horas por dia. O que seu filho precisa é de estímulos certeiros, divertidos e organizados.
              </p>
              <p className="text-sm text-slate-700 leading-relaxed font-semibold">
                Imagine abrir o seu e-mail, escolher o caderno perfeito para o dia, imprimir em poucos segundos e ver seu pequeno concentrado com giz de cera na mão, orgulhoso das próprias conquistas.
              </p>
              <div className="bg-white/80 p-3 rounded-xl border border-white text-xs text-slate-600 italic">
                "Não é sobre mantê-los ocupados, é sobre construir memórias afetivas enquanto eles aprendem as bases para o futuro escolar."
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== 3. SOLUTION INTRO ==================== */}
      <section className="py-16 px-4 bg-[#FAF8F5] border-t border-slate-100 relative overflow-hidden">
        
        {/* Floating background design doodle */}
        <div className="absolute bottom-4 left-4 text-[#CDECCF] opacity-50 hidden md:block">
          <Cloud className="w-32 h-32 fill-current" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-bold text-emerald-700 bg-[#CDECCF] px-4 py-1 rounded-full uppercase tracking-wider">A Solução Inteligente</span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mt-4 max-w-2xl mx-auto leading-tight">
            Foi pensando nisso que criamos o <span className="text-slate-900 px-2 rounded-lg bg-[#FFE58F]/60">Turminha Criativa</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-600 max-w-2xl mx-auto">
            Um ecossistema pedagógico completo em formato digital com mais de 3.000 folhas de atividades estruturadas e prontas para imprimir de forma instantânea.
          </p>

          {/* 5 Core Pillars Grid */}
          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#F8C8D8] flex items-center justify-center font-bold text-rose-800 text-sm mb-3">🖨️</div>
              <h5 className="font-bold text-xs sm:text-sm text-slate-800">100% Imprimível</h5>
              <p className="text-[11px] text-slate-500 text-center mt-1">Baixe e imprima quantas vezes quiser</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#BFE7F7] flex items-center justify-center font-bold text-cyan-900 text-sm mb-3">🛠️</div>
              <h5 className="font-bold text-xs sm:text-sm text-slate-800">Super Prático</h5>
              <p className="text-[11px] text-slate-500 text-center mt-1">Dividido em PDFs organizados por tema</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#FFE58F] flex items-center justify-center font-bold text-amber-900 text-sm mb-3">♻️</div>
              <h5 className="font-bold text-xs sm:text-sm text-slate-800">Reutilizável</h5>
              <p className="text-[11px] text-slate-500 text-center mt-1">Esqueceu ou errou? É só reimprimir</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-[#D9C7F7] flex items-center justify-center font-bold text-purple-900 text-sm mb-3">🎓</div>
              <h5 className="font-bold text-xs sm:text-sm text-slate-800">Educacional</h5>
              <p className="text-[11px] text-slate-500 text-center mt-1">Alinhado com as fases de desenvolvimento</p>
            </div>

            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200/60 flex flex-col items-center col-span-2 sm:col-span-1 mx-auto w-full max-w-[180px] sm:max-w-none">
              <div className="w-10 h-10 rounded-full bg-[#CDECCF] flex items-center justify-center font-bold text-emerald-900 text-sm mb-3">🎈</div>
              <h5 className="font-bold text-xs sm:text-sm text-slate-800">100% Divertido</h5>
              <p className="text-[11px] text-slate-500 text-center mt-1">A criança aprende sem perceber</p>
            </div>

          </div>

          {/* Interactive Trigger Button for Preview Sheet */}
          <div className="mt-10 bg-white/80 max-w-xl mx-auto p-4 rounded-2xl border border-dashed border-slate-300 flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-[#BFE7F7] rounded-xl text-cyan-800">
                <Eye className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-700">Quer espiar uma amostra grátis virtual?</p>
                <p className="text-[11px] text-slate-500">Veja o design premium das atividades sem compromisso.</p>
              </div>
            </div>
            <button 
              onClick={() => setIsSampleModalOpen(true)}
              className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold px-4 py-2 rounded-xl transition-all whitespace-nowrap cursor-pointer"
            >
              Visualizar Amostra
            </button>
          </div>

        </div>
      </section>

      {/* ==================== 4. PRODUCT SHOWCASE (VERY IMPORTANT) ==================== */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Conteúdo por Dentro</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mt-3 leading-tight">
              Uma espiada nos Cadernos Digitais inclusos no seu pacote premium
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Cada caderno foi planejado para acalmar a mente da criança e focar nos marcos de aprendizado corretos.
            </p>

            {/* Sub-navigation Tabs for quick filter feel */}
            <div className="mt-6 flex flex-wrap justify-center gap-1 bg-slate-100 p-1 rounded-xl max-w-xl mx-auto text-xs font-medium">
              <button 
                onClick={() => setActiveNotebookTab('all')} 
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${activeNotebookTab === 'all' ? 'bg-white shadow text-slate-800 font-bold' : 'text-slate-600'}`}
              >
                Todos ({notebooks.length})
              </button>
              <button 
                onClick={() => setActiveNotebookTab('essential')} 
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${activeNotebookTab === 'essential' ? 'bg-white shadow text-slate-800 font-bold' : 'text-slate-600'}`}
              >
                Alfabetização & Leitura
              </button>
              <button 
                onClick={() => setActiveNotebookTab('skills')} 
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${activeNotebookTab === 'skills' ? 'bg-white shadow text-slate-800 font-bold' : 'text-slate-600'}`}
              >
                Coordenação & Lógica
              </button>
            </div>
          </div>

          {/* Cards Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {notebooks
              .filter(item => {
                if (activeNotebookTab === 'essential') return ['alfabetizacao', 'silabas', 'alfabeto'].includes(item.id);
                if (activeNotebookTab === 'skills') return ['matematica', 'coordenacao', 'jogos', 'colorir'].includes(item.id);
                return true;
              })
              .map((notebook) => (
                <div 
                  key={notebook.id}
                  className="rounded-3xl shadow-sm hover:shadow-md transition-all duration-300 border border-slate-100 flex flex-col justify-between overflow-hidden bg-white group hover:-translate-y-1"
                >
                  {/* REAL NOTEBOOK IMAGE COVER */}
                  <div className="relative h-56 overflow-hidden bg-slate-100 group">
                    <img 
                      src={notebook.image} 
                      alt={notebook.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    
                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                      <div className="bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-sm">
                        {notebook.icon}
                      </div>
                      <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md bg-white/90 text-slate-800 shadow-sm">
                        {notebook.pages} pág.
                      </span>
                    </div>
                  </div>

                  <div className="p-5 text-left border-b border-slate-50" style={{ backgroundColor: notebook.color + '20' }}>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500 block mb-1">
                      {notebook.benefit}
                    </span>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-slate-900 transition-colors">
                      {notebook.title}
                    </h3>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 text-left flex-1 flex flex-col justify-between bg-white">
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {notebook.description}
                    </p>

                    {/* Mini pills tag for specific child skills */}
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-1.5">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Habilidades estimuladas:</p>
                      <div className="flex flex-wrap gap-1">
                        {notebook.skills.map((skill, index) => (
                          <span 
                            key={index} 
                            className="text-[10px] bg-slate-50 text-slate-600 px-2 py-0.5 rounded-md font-medium border border-slate-100"
                          >
                            ✓ {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================== 5. VALUE PERCEPTION SECTION ==================== */}
      <section className="py-16 px-4 bg-gradient-to-b from-white via-[#FFE58F]/15 to-[#BFE7F7]/20 text-center relative border-t border-slate-100">
        <div className="max-w-4xl mx-auto">
          
          <h3 className="text-lg sm:text-xl font-bold tracking-wide uppercase text-slate-500">
            Atenção, mãe corajosa...
          </h3>

          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-800 mt-3 max-w-3xl mx-auto leading-tight">
            “Você não está levando apenas algumas atividades isoladas…”
          </h2>

          <p className="mt-4 text-base sm:text-lg md:text-xl text-slate-700 max-w-2xl mx-auto">
            Você está levando uma <span className="font-bold underline decoration-[#BFE7F7] decoration-4">biblioteca completa de aprendizado infantil</span> que servirá por meses ou anos para o seu filho.
          </p>

          {/* Large image placeholder showing ALL notebooks together / Abundance Perception Graphic */}
          <div className="mt-12 bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-white max-w-3xl mx-auto relative overflow-hidden">
            
            {/* Playful background blobs */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#F8C8D8]/20 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#CDECCF]/20 rounded-full blur-2xl pointer-events-none" />

            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">VISUALIZAÇÃO COMPLETA DO COMBO DIGITAL VITALÍCIO</p>
            
            <div className="space-y-4">
              
              {/* Stacked Row 1 */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 text-xs font-bold">
                <span className="px-3 py-1.5 rounded-xl bg-[#F8C8D8] text-rose-900 border border-rose-200 shadow-sm">📚 Alfabetização (450 pág)</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#BFE7F7] text-cyan-900 border border-cyan-200 shadow-sm">🔢 Matemática Divertida (420 pág)</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#FFE58F] text-amber-900 border border-amber-200 shadow-sm">✍️ Coordenação Motora (380 pág)</span>
              </div>

              {/* Stacked Row 2 */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 text-xs font-bold">
                <span className="px-3 py-1.5 rounded-xl bg-[#D9C7F7] text-purple-900 border border-purple-200 shadow-sm">🎨 Colorir & Foco (500 pág)</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#CDECCF] text-emerald-900 border border-emerald-200 shadow-sm">🧩 Jogos Educativos (350 pág)</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#F8C8D8] text-rose-900 border border-rose-200 shadow-sm">🗣️ Sílabas e Leitura (400 pág)</span>
              </div>

              {/* Stacked Row 3 */}
              <div className="flex flex-wrap justify-center gap-2 sm:gap-3 text-xs font-bold">
                <span className="px-3 py-1.5 rounded-xl bg-[#BFE7F7] text-cyan-900 border border-cyan-200 shadow-sm">✏️ Alfabeto Traçado (320 pág)</span>
                <span className="px-3 py-1.5 rounded-xl bg-[#FFE58F] text-amber-900 border border-amber-200 shadow-sm">🎁 Bônus Exclusivos (200 pág)</span>
              </div>

            </div>

            {/* Grand Total Value Indicator */}
            <div className="mt-8 bg-slate-50 rounded-2xl p-4 border border-slate-200 flex flex-col sm:flex-row items-center justify-around gap-4 text-left">
              <div>
                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Tamanho Total Estimado</span>
                <p className="text-xl font-bold text-slate-800">+3.000 Atividades em Alta Resolução</p>
                <p className="text-xs text-slate-500">Pronto para visualização imediata em celulares, tablets ou computadores.</p>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl text-center border border-slate-200 shrink-0 shadow-xs">
                <p className="text-[10px] text-slate-400 uppercase font-bold">Valor Normal</p>
                <p className="text-sm font-bold text-slate-500 line-through">R$ 29,90</p>
                <p className="text-xs text-emerald-600 font-bold">Hoje: R$ 9,90</p>
              </div>
            </div>

            {/* Small reassurance tag */}
            <p className="text-[11px] text-slate-400 mt-4 italic">
              *Você não precisa baixar tudo de uma vez. O acesso é vitalício, baixe apenas o caderno que for usar na semana.
            </p>
          </div>

        </div>
      </section>

      {/* ==================== 6. BENEFITS SECTION ==================== */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">Impacto na Vida Real</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mt-3 leading-tight">
              Os 8 benefícios invisíveis que você vai notar logo nos primeiros dias
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Veja por que o Turminha Criativa é amado por mães e elogiado por psicopedagogos em todo o país.
            </p>
          </div>

          {/* Benefits Grid - Modern rounded benefit cards with soft shadows & pastel colors */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            
            {/* Benefit 1 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#F8C8D8' }}>
                💡
              </div>
              <h4 className="font-bold text-slate-800 text-base">Estimula o aprendizado</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Desenvolve a curiosidade natural e o raciocínio sequencial rápido da criança sem fazê-la se sentir testada ou pressionada.
              </p>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#BFE7F7' }}>
                ✍️
              </div>
              <h4 className="font-bold text-slate-800 text-base">Desenvolve coordenação</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Fortalece os pequenos músculos das mãos, facilitando o manuseio correto do lápis e diminuindo dores ou frustrações no início da caligrafia.
              </p>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#FFE58F' }}>
                🎨
              </div>
              <h4 className="font-bold text-slate-800 text-base">Incentiva a criatividade</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Espaço livre para misturar cores, inventar finais para jogos e expressar o mundo interior único que toda criança possui.
              </p>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#D9C7F7' }}>
                📱
              </div>
              <h4 className="font-bold text-slate-800 text-base">Afasta das telas</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Substitui a dopamina rápida dos vídeos do YouTube pela satisfação concreta de tocar no papel, pintar e recortar com segurança.
              </p>
            </div>

            {/* Benefit 5 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#CDECCF' }}>
                🖨️
              </div>
              <h4 className="font-bold text-slate-800 text-base">Fácil de imprimir</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Arquivos otimizados com margem de segurança. Imprima na impressora de casa ou mande o link para a papelaria mais próxima.
              </p>
            </div>

            {/* Benefit 6 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#F8C8D8' }}>
                🗓️
              </div>
              <h4 className="font-bold text-slate-800 text-base">Pode usar todos os dias</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Mais de 3.000 opções garantem uma variedade infinita. Seu filho nunca vai reclamar que está fazendo "a mesma coisa de ontem".
              </p>
            </div>

            {/* Benefit 7 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#BFE7F7' }}>
                🗣️
              </div>
              <h4 className="font-bold text-slate-800 text-base">Ajuda na alfabetização</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Passo a passo natural que respeita o ritmo da criança, servindo como uma ponte dourada entre as vogais e as primeiras leituras completas.
              </p>
            </div>

            {/* Benefit 8 */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow text-left">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm mb-4" style={{ backgroundColor: '#FFE58F' }}>
                💰
              </div>
              <h4 className="font-bold text-slate-800 text-base">Economiza com reforço</h4>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Tenha suporte pedagógico de alto nível em casa sem precisar pagar mensalidades absurdas de clínicas de apoio pedagógico particulares.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== 7. CHECKOUT PAGE A STYLE (HIGH CONVERSION) ==================== */}
      <section id="oferta" className="py-20 px-4 bg-gradient-to-b from-white to-[#FAF8F5] relative overflow-hidden">
        
        {/* Decorative elements for the white checkout */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFE58F]/10 rounded-full -mr-32 -mt-32 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#BFE7F7]/10 rounded-full -ml-32 -mb-32 blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left side: Value Abundance visual */}
            <div className="lg:col-span-7 text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full mb-4 inline-block">
                OFERTA EXCLUSIVA PARA NOVAS MAMÃES
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                Tudo o que seu filho precisa para <span className="text-rose-500">aprender e se divertir</span> por um valor simbólico
              </h2>
              <p className="mt-6 text-slate-600 text-base sm:text-lg leading-relaxed">
                Você não está comprando um produto, está investindo em <span className="font-bold text-slate-800">tempo de qualidade e desenvolvimento</span>. Imagine a alegria do seu pequeno ao descobrir o mundo através dessas atividades.
              </p>
              
              <div className="mt-8 space-y-4">
                {[
                  'Acesso Vitalício a todos os Cadernos',
                  'Mais de 3.000 atividades prontas para imprimir',
                  'Bônus Exclusivos de Alfabetização Fônica',
                  'Atualizações mensais gratuitas incluídas',
                  'Garantia total de satisfação por 7 dias'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-sm sm:text-base font-medium text-slate-700">{item}</span>
                  </div>
                ))}
              </div>

              {/* Secure Payment Badges */}
              <div className="mt-10 flex items-center gap-6 opacity-60 grayscale hover:grayscale-0 transition-all">
                <ShieldCheck className="w-12 h-12" />
                <Lock className="w-12 h-12" />
                <Award className="w-12 h-12" />
              </div>
            </div>

            {/* Right side: High Contrast Pricing Box (The "Page A" heart) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-[2.5rem] shadow-2xl border-2 border-slate-100 p-8 sm:p-10 relative transform hover:scale-[1.02] transition-transform">
                
                {/* Floating "Best Seller" badge */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] font-black px-6 py-2 rounded-full shadow-lg uppercase tracking-widest">
                  Campeão de Vendas
                </div>

                <div className="text-center">
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-widest line-through">
                    De R$ 29,90
                  </p>
                  
                  <div className="mt-2 flex flex-col items-center">
                    <span className="text-slate-500 text-xs font-bold">Por apenas</span>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-slate-900">R$</span>
                      <span className="text-6xl sm:text-7xl font-black text-slate-900 tracking-tighter">9,90</span>
                    </div>
                    <span className="text-slate-500 text-sm font-medium mt-1">Pagamento Único • Sem Mensalidade</span>
                  </div>

                  {/* Scarcity / Trust Timer */}
                  <div className="mt-6 p-4 rounded-2xl bg-[#FFE58F]/20 border border-[#FFE58F]/50 flex items-center justify-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                    <p className="text-[11px] sm:text-xs font-bold text-slate-800">
                      OFERTA EXPIRA EM: {timeLeft.minutes}:{timeLeft.seconds < 10 ? `0${timeLeft.seconds}` : timeLeft.seconds}
                    </p>
                  </div>

                  {/* High Contrast CTA */}
                  <div className="mt-8 space-y-4">
                    <a 
                      href="https://pay.kiwify.com.br" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="w-full bg-[#FFE58F] hover:bg-slate-900 hover:text-white text-slate-900 font-black text-center py-5 px-8 rounded-[1.5rem] shadow-[0_10px_30px_-10px_rgba(255,229,143,1)] hover:shadow-2xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3 text-lg cursor-pointer"
                    >
                      <ShoppingBag className="w-6 h-6" />
                      <span>COMPRAR AGORA</span>
                    </a>
                    
                    <div className="flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      <Lock className="w-3 h-3" />
                      Acesso Seguro e Imediato
                    </div>
                  </div>

                  {/* Payment Methods Icons Mockup */}
                  <div className="mt-8 pt-6 border-t border-slate-50 flex justify-center items-center gap-4 opacity-40">
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                    <div className="w-8 h-5 bg-slate-200 rounded" />
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ==================== 8. SOCIAL PROOF ==================== */}
      <section className="py-16 px-4 bg-gradient-to-b from-[#FAF8F5] to-white">
        <div className="max-w-5xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-pink-600 bg-pink-50 px-3 py-1 rounded-full">Depoimentos Reais</span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mt-3 leading-tight">
              O que dizem as mães que já estão aplicando com seus filhos
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Histórias autênticas de transformação doméstica e orgulho escolar.
            </p>
          </div>

          {/* Testimonials Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="bg-white p-6 rounded-2xl shadow-xs border border-slate-200/80 flex flex-col justify-between text-left relative"
              >
                {/* Visual Quote mark overlay */}
                <span className="absolute top-4 right-4 text-slate-100 text-5xl font-serif select-none pointer-events-none">“</span>

                <div>
                  {/* Rating Stars */}
                  <div className="flex text-amber-400 gap-0.5 mb-3">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed italic">
                    "{t.text}"
                  </p>
                </div>

                {/* Profile Meta info footer */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center text-slate-800 shrink-0 shadow-xs"
                    style={{ backgroundColor: t.avatarBg }}
                  >
                    {t.avatarText}
                  </div>
                  <div>
                    <h5 className="text-xs sm:text-sm font-bold text-slate-800">{t.name}</h5>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 font-medium">
                      <span>{t.location}</span>
                      <span>•</span>
                      <span className="text-slate-500 font-semibold">{t.childAge}</span>
                    </div>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* ==================== 9. GUARANTEE SECTION ==================== */}
      <section className="py-12 px-4 bg-white border-t border-slate-100">
        <div className="max-w-3xl mx-auto bg-[#CDECCF]/30 p-6 sm:p-10 rounded-3xl border border-emerald-200 text-center relative overflow-hidden">
          
          {/* Decorative subtle ribbon */}
          <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-full blur-xl" />

          <div className="flex flex-col items-center max-w-2xl mx-auto">
            
            {/* Seal / Badge Illustration */}
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md border-2 border-emerald-400 text-2xl mb-4 text-emerald-700 font-bold">
              7
            </div>

            <h3 className="text-xl sm:text-2xl font-bold text-emerald-900 tracking-tight">
              7 dias de garantia incondicional e sem pegadinhas
            </h3>

            <p className="mt-3 text-xs sm:text-sm text-emerald-950/80 leading-relaxed">
              O risco é todo nosso. Se você baixar as atividades e achar que o conteúdo não serve para o seu filho, ou se ele não gostar do formato das figuras, basta nos enviar um único e-mail dentro do prazo de 7 dias. Nós devolveremos 100% do seu dinheiro de forma imediata. Sem perguntas embaraçosas e sem estresse.
            </p>

            <div className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-emerald-800 bg-white/70 px-3 py-1 rounded-full border border-emerald-300">
              <span>🛡️ Satisfação garantida ou seu dinheiro de volta</span>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== 10. FAQ SECTION ==================== */}
      <section className="py-16 px-4 bg-[#FAF8F5] border-t border-slate-100">
        <div className="max-w-3xl mx-auto">
          
          <div className="text-center max-w-xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400 bg-slate-100 px-3 py-1 rounded-full">Dúvidas Frequentes</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-800 mt-3">
              Perguntas frequentes das mamães antes de garantir o acesso
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1">
              Clique na sua dúvida abaixo para ler a resposta pedagógica.
            </p>
          </div>

          {/* Accordion Layout */}
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div 
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <HelpCircle className="w-4 h-4 text-slate-400 shrink-0" />
                      <span>{faq.question}</span>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {/* Accordion Body with soft transitions */}
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-50 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Final support info indicator */}
          <p className="text-center text-xs text-slate-400 mt-6 font-medium">
            Ainda tem alguma dúvida específica? Fique tranquila! Nosso e-mail de suporte exclusivo para compradoras está no rodapé da página de download.
          </p>

        </div>
      </section>

      {/* ==================== 11. FINAL CTA ==================== */}
      <section className="py-16 sm:py-20 px-4 text-center relative overflow-hidden bg-gradient-to-tr from-[#F8C8D8]/30 via-[#FFE58F]/20 to-[#BFE7F7]/30 border-t border-slate-100">
        
        {/* Playful decorative stars/pencils icons */}
        <div className="absolute top-10 left-10 text-rose-300 animate-spin-slow opacity-60 hidden md:block">
          <Sparkles className="w-10 h-10" />
        </div>
        <div className="absolute bottom-10 right-10 text-cyan-300 opacity-60 hidden md:block">
          <Cloud className="w-16 h-16 fill-current" />
        </div>

        <div className="max-w-3xl mx-auto relative z-10">
          
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-slate-800 tracking-tight leading-tight">
            Transforme os momentos em casa em aprendizado divertido
          </h2>

          <p className="mt-4 text-sm sm:text-base md:text-lg text-slate-600 max-w-xl mx-auto">
            Diga adeus à briga pelo tablet e à frustração de não saber como ajudar seu filho. Dê a ele as ferramentas certas para vencer.
          </p>

          {/* Bundle placeholder visual feedback element inside final cta */}
          <div className="mt-8 mb-8 inline-flex items-center gap-3 bg-white/90 backdrop-blur-xs py-2 px-4 rounded-full shadow-sm border border-[#F8C8D8] text-xs font-medium text-slate-700">
            <span>🎁 Inclusos 7 Cadernos Completos + Todos os Bônus por R$ 9,90</span>
          </div>

          <div>
            <a 
              href="https://pay.kiwify.com.br"
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex bg-slate-900 hover:bg-slate-800 text-white font-black px-10 py-4 rounded-full shadow-xl hover:shadow-2xl transition-all transform hover:-translate-y-0.5 text-base sm:text-lg items-center gap-3 cursor-pointer"
            >
              <span>Começar agora</span>
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </a>
            <p className="text-xs text-slate-500 mt-3 font-medium">
              Acesso Vitalício Garantido • Link Seguro para Download em menos de 1 minuto
            </p>
          </div>

        </div>
      </section>

      {/* ==================== FOOTER ==================== */}
      <footer className="bg-slate-100 py-10 px-4 text-center text-xs text-slate-500 border-t border-slate-200">
        <div className="max-w-4xl mx-auto space-y-4">
          <p className="font-bold text-slate-700">
            Turminha Criativa © 2026 — Todos os direitos reservados.
          </p>
          <p className="max-w-2xl mx-auto leading-relaxed text-[11px]">
            Aviso Legal: Os resultados podem variar de criança para criança de acordo com a constância de aplicação. Este produto digital é um material de apoio pedagógico e familiar para entretenimento educativo e não substitui o diagnóstico profissional ou o plano de ensino regular escolar.
          </p>
          <div className="flex justify-center gap-4 text-[11px] text-slate-400 font-medium">
            <span>Termos de Uso</span>
            <span>•</span>
            <span>Políticas de Privacidade</span>
            <span>•</span>
            <span>Contato Suporte: suporte@turminhacriativa.com</span>
          </div>
        </div>
      </footer>

      {/* ==================== INTERACTIVE SAMPLE MODAL ==================== */}
      {isSampleModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 transition-opacity animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl relative border border-[#F8C8D8]">
            
            <button 
              onClick={() => setIsSampleModalOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-black text-lg p-1 bg-slate-100 rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
              title="Fechar"
            >
              ×
            </button>

            <div className="text-left space-y-4">
              
              <div className="inline-flex bg-[#BFE7F7] text-cyan-900 font-bold px-3 py-1 rounded-full text-xs">
                ✨ Amostra de Visualização Premium
              </div>

              <h3 className="text-xl font-bold text-slate-800">
                Como são as folhas de atividades por dentro?
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                Aqui está um modelo de como a folha estruturada é formatada para impressão. O design limpo evita poluição visual para reter a atenção plena das crianças de 3 a 7 anos:
              </p>

              {/* Mock Activity Sheet Box drawing */}
              <div className="bg-[#FAF8F5] border-2 border-dashed border-slate-300 p-4 rounded-2xl text-slate-700 font-sans space-y-3">
                
                {/* Header of sheet */}
                <div className="flex justify-between items-center pb-2 border-b border-slate-200 text-[10px] text-slate-400 font-bold">
                  <span>NOME: _________________________</span>
                  <span>DATA: __/__/____</span>
                </div>

                {/* Title inside sheet */}
                <div className="text-center py-2 bg-[#FFE58F]/40 rounded-xl">
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">✏️ Vamos treinar a letra "A" da dona Abelha!</p>
                </div>

                {/* Dotted tracer exercise illustration simulation */}
                <div className="py-4 flex justify-center items-center gap-4 text-2xl font-mono text-slate-400 tracking-widest select-none">
                  <span className="border border-dashed border-slate-400 p-2 rounded">A</span>
                  <span className="border border-dashed border-slate-400 p-2 rounded">A</span>
                  <span className="border border-dashed border-slate-400 p-2 rounded">A</span>
                  <span className="border border-dashed border-slate-400 p-2 rounded">A</span>
                </div>

                {/* Quick coloring instructions simulation text */}
                <p className="text-[10px] text-center text-slate-500 italic">
                  💡 Instrução: Pinte a abelhinha com seu lápis amarelo favorito e depois cubra o pontilhado devagar!
                </p>

              </div>

              <div className="bg-[#CDECCF] p-3 rounded-xl text-xs text-emerald-900 font-medium flex items-start gap-2">
                <span className="text-sm">✔</span>
                <p>O material completo vem em alta resolução pronto para papel A4 tradicional. Você pode imprimir quantas vezes precisar!</p>
              </div>

              <div className="pt-2">
                <button 
                  onClick={() => {
                    setIsSampleModalOpen(false);
                    scrollToSection('oferta');
                  }}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 px-4 rounded-xl text-xs sm:text-sm text-center transition-all cursor-pointer"
                >
                  Fechar Amostra e Ver Preço Promocional
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
