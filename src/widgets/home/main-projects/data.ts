import cbf from "../../../../public/projects/cbf.svg";
import trilhares from "../../../../public/projects/trilhares.svg";

export const mainProjects = [
  {
    name: "CBF - Portal de Notícias com CMS Integrado",
    content:
      "Este projeto foi um grande desafio, pois exigiu a criação de uma estrutura que suportasse dois tipos de usuários, cada um com uma experiência personalizada: o usuário comum e o jornalista, que tem acesso ao CMS integrado. Desenvolvi diversas funcionalidades para esse CMS, incluindo publicação de matérias de notícias e vídeos, biblioteca de arquivos, gerenciamento de diversos componentes para compor áreas do site, visualização dinâmica de componentes e muitas outras ferramentas. Inicialmente, a solução foi desenvolvida com Next.js 12 e Styled-components. Após dois anos, realizei um upgrade para Next.js 15, migrando o sistema de estilos para Tailwind. Nesse processo, reformulei completamente os componentes, separando-os estrategicamente entre server-side e client-side, garantindo maior eficiência e performance.",
    technologies: ["NextJS", "Styled-components", "Strapi", "Node", "SASS"],
    logo: cbf,
    url: "https://www.cbf.com.br",
  },
  {
    name: "Trilhares - Plataforma de Ensino para o Instituto Reúna",
    content:
      "Desenvolvida para estudantes do ensino médio, a plataforma Trilhares unifica Itinerários Formativos e cursos em vídeo em uma solução escalável e interativa. A aplicação conta com busca inteligente, curadoria de materiais, curtidas, comentários e favoritos. Um dos principais destaques é a área de trilhas, que oferece uma jornada de aprendizado com progresso de aulas, avaliações e interações entre usuários. Tecnologias utilizadas: Next.js 14 com SASS no front-end, Strapi (Headless CMS) no backend e integrações com o backend em NestJS do Instituto Reúna para autenticação e serviços complementares.",
    technologies: ["NextJS", "SASS", "Strapi", "GraphQL", "Node", "NestJS"],
    logo: trilhares,
    url: "https://www.trilhares.org.br",
  },
];
