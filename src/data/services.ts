export type ServiceEntry = { name: string; description: string };
export type ServiceGroup = { slug: string; number: string; eyebrow: string; title: string; shortTitle: string; summary: string; intro: string; icon: 'health' | 'engineering' | 'training'; services: ServiceEntry[] };

/** Conteúdo reescrito a partir das três páginas de serviços do site institucional da FORP, consultado em 16/11/2026. */
export const serviceGroups: ServiceGroup[] = [
  {
    slug: 'servicos-de-medicina-ocupacional', number: '01', eyebrow: 'Medicina ocupacional', title: 'Saúde ocupacional que acompanha cada etapa.', shortTitle: 'Medicina ocupacional',
    summary: 'Exames, avaliações e programas para acompanhar a saúde dos trabalhadores e apoiar a rotina das empresas.',
    intro: 'Atendimento ocupacional com possibilidade de realização de exames nas instalações da empresa, conforme a demanda e a disponibilidade da equipe.',
    icon: 'health', services: [
      { name: 'PCMSO', description: 'Programa de Controle Médico de Saúde Ocupacional: coordena o acompanhamento médico e as ações de prevenção de agravos relacionados ao trabalho.' },
      { name: 'Exame clínico ocupacional', description: 'Avaliação médica dos trabalhadores considerando as atividades, os riscos e as condições de saúde para emissão do parecer ocupacional correspondente.' },
      { name: 'Audiometria', description: 'Avaliação da capacidade auditiva, especialmente relevante para o acompanhamento de profissionais expostos a ruídos.' },
      { name: 'Espirometria', description: 'Exame da função pulmonar que auxilia no monitoramento respiratório de trabalhadores expostos a determinados agentes.' },
      { name: 'Acuidade visual', description: 'Avaliação da visão em atividades que exigem percepção visual adequada e atenção a riscos.' },
      { name: 'ECG — Eletrocardiograma', description: 'Registro da atividade elétrica do coração como exame complementar quando indicado.' },
      { name: 'EEG — Eletroencefalograma', description: 'Avaliação da atividade elétrica cerebral, utilizada conforme indicação médica ocupacional.' },
      { name: 'Raio X de tórax (padrão OIT)', description: 'Radiografia para avaliação de alterações pulmonares em situações com indicação ocupacional específica.' },
      { name: 'Perícia médica', description: 'Análises e pareceres médico-ocupacionais especializados para questões de saúde e capacidade laboral.' },
    ],
  },
  {
    slug: 'servicos-de-engenharia-de-seguranca-do-trabalho', number: '02', eyebrow: 'Segurança do trabalho', title: 'Prevenção técnica para decisões mais seguras.', shortTitle: 'Engenharia de segurança',
    summary: 'Programas, laudos e avaliações que ajudam a identificar riscos e planejar a prevenção nos ambientes de trabalho.',
    intro: 'Serviços especializados de engenharia de segurança, documentação técnica e orientação para o gerenciamento dos riscos ocupacionais.',
    icon: 'engineering', services: [
      { name: 'PGR — Programa de Gerenciamento de Riscos', description: 'Identificação e avaliação dos riscos ocupacionais, com planejamento de medidas de prevenção e acompanhamento.' },
      { name: 'PGRTR — Trabalho rural', description: 'Gerenciamento dos riscos específicos de atividades rurais, respeitando as particularidades dos ambientes do campo.' },
      { name: 'LTCAT', description: 'Laudo Técnico das Condições Ambientais do Trabalho, utilizado para avaliação de exposição a agentes nocivos e finalidades previdenciárias.' },
      { name: 'PCA — Programa de Conservação Auditiva', description: 'Medidas para prevenir perdas auditivas, integrando avaliação de ruído, audiometrias e ações de controle.' },
      { name: 'PPP — Perfil Profissiográfico Previdenciário', description: 'Organização e suporte às informações ocupacionais e previdenciárias do trabalhador.' },
      { name: 'Laudo de insalubridade (NR 15)', description: 'Avaliação técnica da exposição a agentes que podem caracterizar atividades insalubres.' },
      { name: 'Laudo de periculosidade (NR 16)', description: 'Análise de atividades e condições que podem caracterizar exposição a situações perigosas.' },
      { name: 'AVCB — Auto de Vistoria do Corpo de Bombeiros', description: 'Orientação técnica para atendimento aos requisitos de proteção contra incêndio e processos de regularização aplicáveis.' },
      { name: 'eSocial — SST', description: 'Gestão e envio das informações de saúde e segurança do trabalho vinculadas aos eventos aplicáveis do eSocial.' },
      { name: 'Perícia do trabalho', description: 'Análise técnica de condições de trabalho, riscos e conformidade, com emissão de pareceres e laudos.' },
      { name: 'Inspeção de rotina', description: 'Conferência periódica da documentação de SST de clientes conveniados e identificação de necessidades de atualização.' },
    ],
  },
  {
    slug: 'capacitacao-de-profissionais-em-normas', number: '03', eyebrow: 'Capacitação profissional', title: 'Conhecimento aplicado à segurança de todos.', shortTitle: 'Treinamentos em NRs',
    summary: 'Capacitações para preparar equipes, fortalecer a cultura preventiva e apoiar a aplicação das Normas Regulamentadoras.',
    intro: 'Treinamentos em Normas Regulamentadoras conduzidos conforme a necessidade da empresa, a função dos trabalhadores e os requisitos aplicáveis.',
    icon: 'training', services: [
      { name: 'NR 01 — Disposições gerais e gerenciamento de riscos', description: 'Fundamentos de SST, identificação de perigos, avaliação dos riscos e medidas preventivas.' },
      { name: 'NR 05 — CIPA', description: 'Capacitação para a Comissão Interna de Prevenção de Acidentes e de Assédio, inclusive modalidades designada e coletiva descritas pela FORP.' },
      { name: 'NR 06 — Equipamentos de Proteção Individual', description: 'Seleção, uso adequado, conservação e responsabilidades relacionadas aos EPIs.' },
      { name: 'NR 11 — Movimentação de materiais', description: 'Práticas seguras em transporte, armazenagem, manuseio e movimentação de materiais.' },
      { name: 'NR 12 — Máquinas e equipamentos', description: 'Prevenção de acidentes, proteções e procedimentos seguros no uso de máquinas e equipamentos.' },
      { name: 'NR 13 — Caldeiras e vasos de pressão', description: 'Segurança na operação e compreensão dos requisitos aplicáveis a caldeiras, vasos de pressão e tubulações.' },
      { name: 'NR 23 — Proteção contra incêndios', description: 'Ações preventivas, abandono de áreas e procedimentos relacionados à resposta a incêndios.' },
      { name: 'NR 31 — Trabalho rural', description: 'Prevenção de riscos em atividades agropecuárias e demais situações abrangidas pela norma.' },
      { name: 'NR 33 — Espaços confinados', description: 'Identificação de riscos, autorização de trabalho, monitoramento e procedimentos seguros em espaços confinados.' },
      { name: 'NR 35 — Trabalho em altura', description: 'Planejamento, medidas de proteção, análise de riscos e prevenção de quedas em atividades em altura.' },
    ],
  },
];
export const serviceHref = (group: ServiceGroup) => `/${group.slug}/`;

/** Âncora estável para ligar o catálogo a cada descrição de serviço. */
export function serviceAnchor(name: string): string {
  return `servico-${name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
}
