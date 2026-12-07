import type { Messages } from "./en";

export const pt: Messages = {
  title: "Engenheiro de software e empreendedor",
  nav: {
    companies: "Empresas",
    engineering: "Experiência",
    skills: "Habilidades",
    contact: "Contato",
  },
  a11y: {
    skip: "Ir para o conteúdo",
    menu: "Menu",
    language: "Idioma",
    sections: "Seções",
    toDark: "Mudar para o modo escuro",
    toLight: "Mudar para o modo claro",
  },
  hero: {
    headline: "Eu crio software e também as empresas por trás dele.",
    intro:
      "Trabalho com software desde 2015, de máquinas agrícolas e varejo a ferramentas open source para blockchain. Também sou cofundador da Tapper e do Batatais Food, que ajudam restaurantes no Brasil a vender e cuidar do negócio.",
    email: "Enviar e-mail",
  },
  companies: {
    title: "Minhas empresas",
    intro: "Empresas que fundei ou das quais sou sócio.",
  },
  engineering: {
    title: "Experiência",
    intro: "Empregos e contratos, do mais recente ao mais antigo.",
  },
  entry: {
    more: "Mais detalhes",
    visit: "Visitar site",
    since: (year) => `Desde ${year}`,
    builtWith: "Feito com",
    stats: { orders: "pedidos", customers: "clientes", installs: "instalações", businesses: "estabelecimentos" },
  },
  entries: {
    kindweek: {
      role: "Cofundador e CTO",
      summary:
        "Agendamento online para negócios que atendem com hora marcada. Você compartilha seus horários, os clientes reservam e o Kindweek cuida de créditos, lembretes e cancelamentos.",
      more: [
        "Desenhei a plataforma desde a primeira linha, pensada para crescer sem recomeçar.",
        "Também participo das decisões do negócio: o rumo do produto, como ele escala e como vendemos.",
        "Confiança em primeiro lugar: um horário nunca é reservado duas vezes, e cada mudança de crédito fica registrada com o motivo.",
        "O negócio pode cuidar da semana conversando com um assistente de IA, com as mesmas regras do app.",
        "Custo baixo hoje, com espaço para crescer conforme chegam os clientes.",
      ],
    },
    replyos: {
      role: "Sócio, infraestrutura",
      summary:
        "Agentes de IA que respondem os clientes de uma empresa no WhatsApp em segundos, com o material dela, e passam para o time o que precisa de gente. Para vendas e atendimento.",
      more: [
        "Montei a infraestrutura: barata, mas segura e confiável desde o primeiro dia.",
        "Cada nova versão sai sempre do mesmo jeito, sem parar o serviço.",
        "Alertas pegam os problemas antes de o cliente perceber.",
      ],
    },
    "on-fire": {
      role: "Sócio, gestão",
      summary:
        "Hamburgueria na brasa em Batatais, conhecida pelas combinações agridoces que nenhuma outra casa da cidade faz.",
      more: [
        "Cuido de tudo o que fica fora da cozinha: administração, financeiro, organização, marketing e tecnologia.",
        "Antes de entrar, estudei o negócio do cardápio aos números e transformei o que o travava em um plano.",
        "Cada custo e cada venda ficam registrados, para que preços e decisões venham dos dados.",
        "Conduzi a nova marca: um nome mais curto, pronto para um cardápio maior, uma nova identidade e uma assinatura clara.",
      ],
    },
    tapper: {
      role: "Cofundador e líder técnico",
      summary:
        "Um sistema que restaurantes usam para receber pedidos e cuidar do negócio: PDV, cardápio digital, delivery e um assistente de IA que atende os clientes no WhatsApp.",
      more: [
        "Desenhei como todas as partes se encaixam, do balcão à cozinha e à entrega.",
        "Offline em primeiro lugar: o restaurante continua vendendo quando a internet cai, e nada se perde quando ela volta.",
        "Com a chegada de mais restaurantes, estudei onde a plataforma chegava ao limite e liderei o plano para levá-la a uma base mais forte, um restaurante por vez, sem parar a operação de ninguém.",
        "O monitoramento mostra os problemas antes de o restaurante sentir.",
      ],
    },
    "batatais-food": {
      role: "Cofundador, meio período",
      summary:
        "O aplicativo de delivery de Batatais, minha cidade, com as ferramentas que os restaurantes locais precisam para vender nele.",
      more: [
        "Desenhei a arquitetura que roda toda a operação, do primeiro pedido do dia à última entrega.",
        "Montei a infraestrutura por baixo dela, pronta para as noites mais movimentadas da cidade.",
        "Trabalhei nas duas pontas: nos sistemas dos bastidores e nas telas que clientes e restaurantes usam todo dia, feitas em Vue e Flutter.",
        "Essa base já levou mais de dois milhões de pedidos.",
      ],
    },
    "cardano-warriors": {
      role: "Cofundador e líder técnico",
      summary:
        "Uma das primeiras coleções criadas na blockchain Cardano, feita para virar um jogo de RPG.",
      proof: "Lançamos um beta do jogo em tempo real.",
      more: [
        "Desenhei a plataforma por trás do jogo e liderei o time de designers e desenvolvedores que a construiu.",
        "Os itens ficavam fora da blockchain para ganhar velocidade, e o jogador podia transformar qualquer item em um NFT realmente seu.",
        "A loja aguentava picos de venda sem nunca vender o mesmo item duas vezes.",
        "Os resultados do jogo eram protegidos, para ninguém falsificar a pontuação.",
      ],
    },
    iog: {
      role: "Engenheiro de experiência do desenvolvedor, contrato de seis meses",
      summary:
        "Um trabalho para facilitar os primeiros passos de quem desenvolve na Cardano, com a TapDano, em um contrato para a IOG.",
      more: [
        "Uma ferramenta que leva quem está começando do zero a um projeto rodando em um só passo.",
        "Novas aulas de introdução no Cardano Developer Portal, com exemplos verificados automaticamente para continuarem funcionando.",
      ],
    },
    txpipe: {
      role: "Engenheiro de software",
      summary:
        "Criei ferramentas open source para desenvolvedores de blockchain, incluindo uma plataforma de nuvem feita do zero.",
      more: [
        "Demeter: uma plataforma de nuvem com serviços da Cardano prontos para usar, para os desenvolvedores criarem sem manter os próprios servidores. Criei as partes que a fazem rodar e escalar.",
        "Criei os gateways que controlam o acesso e medem o uso de cada cliente.",
        "Oura: uma ferramenta que lê os dados da blockchain e os entrega a outros sistemas em tempo real.",
      ],
    },
    luizalabs: {
      role: "Desenvolvedor de software",
      summary:
        "O Luizalabs é o time de tecnologia do Magalu, um dos maiores varejistas do Brasil. Criei produtos para as lojas físicas.",
      more: [
        "Horus: contava as pessoas nas lojas pelas câmeras de segurança, para mostrar ao marketing os horários de pico.",
        "TVs nas lojas: permitia ao marketing enviar campanhas para as telas de lojas escolhidas.",
        "Venda remota: na pandemia, o cliente encontrava online um vendedor da loja mais próxima.",
        "Maga Chat: um único número de WhatsApp para todos os vendedores, ligado ao PDV móvel deles.",
      ],
    },
    citel: {
      role: "Desenvolvedor de software",
      summary:
        "Trabalhei em uma plataforma de e-commerce que ligava lojas a serviços de pagamento, marketplaces e correios no Brasil.",
      more: [
        "A plataforma era dividida em serviços para crescer conforme a demanda.",
        "Trabalhei no armazenamento de grandes volumes de dados das lojas e em manter a busca de produtos rápida.",
      ],
    },
    marispan: {
      role: "Desenvolvedor de software",
      summary:
        "Meu primeiro emprego em TI, em uma empresa que fabrica implementos agrícolas para o Brasil e outros países.",
      more: [
        "Ajudei a desenhar a rede de computadores da empresa.",
        "Junto com o gestor de TI, cuidei da manutenção dos computadores, da rede e do data center próprio da empresa.",
        "Criei sistemas que ajudavam os engenheiros a controlar projetos e ferramentas de fabricação.",
      ],
    },
  },
  skills: {
    title: "Habilidades",
    groups: {
      code: "Código",
      infrastructure: "Infraestrutura",
      data: "Dados e visão",
      blockchain: "Blockchain",
    },
    peopleTitle: "Pessoas",
    people: ["Liderança de times", "decisões de produto", "palestras"],
    languagesTitle: "Idiomas",
    languages: ["Português (nativo)", "inglês (proficiente)", "espanhol (intermediário)"],
  },
  learning: {
    talksTitle: "Palestras",
    talks: {
      blockchain: "Blockchain",
      "company-week": "Company Week",
      uemg: "Universidade do Estado de Minas Gerais",
      ifsuldeminas: "Instituto Federal do Sul de Minas Gerais",
    },
    educationTitle: "Formação",
    courses: {
      mba: "MBA em Ciência de Dados e Machine Learning",
      systems: "Análise e Desenvolvimento de Sistemas",
      technical: "Informática e Desenvolvimento de Sistemas",
    },
  },
  contact: {
    title: "Vamos conversar",
    text: "Sobre um contrato, um produto ou uma ideia de negócio. Escreva em português ou inglês.",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
  },
};
