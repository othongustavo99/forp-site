/** Respostas institucionais para orientar o visitante. Validar com a FORP antes da publicação oficial. */
export type Faq = { question: string; answer: string };

export const faqs: Faq[] = [
  {
    question: 'Quais serviços a FORP oferece?',
    answer: 'As principais áreas são medicina ocupacional, engenharia de segurança do trabalho e capacitação em Normas Regulamentadoras. No catálogo, você pode encontrar exames, programas, laudos e treinamentos específicos.',
  },
  {
    question: 'Como encontrar PCMSO, PGR, exames e treinamentos?',
    answer: 'Acesse a página Serviços, use a pesquisa e selecione a especialidade. Cada serviço tem uma descrição e um atalho para conversar com a equipe da FORP.',
  },
  {
    question: 'Posso escolher a unidade antes de iniciar o WhatsApp?',
    answer: 'Sim. Na página Contato ou no botão flutuante do site, selecione Cambuí, Camanducaia, Monte Verde, Joanópolis ou Bragança Paulista antes de abrir a conversa.',
  },
  {
    question: 'Todas as unidades têm um WhatsApp diferente?',
    answer: 'Não. Algumas localidades compartilham o mesmo número de atendimento. Mesmo assim, ao selecionar a unidade, a mensagem identifica a localidade desejada.',
  },
  {
    question: 'Como solicitar informações para minha empresa?',
    answer: 'Abra a página Contato, escolha uma unidade e informe à equipe a necessidade da sua empresa. Você também pode selecionar um serviço específico no catálogo para levar o assunto à conversa.',
  },
  {
    question: 'Como conhecer o Conveniado FORP?',
    answer: 'A FORP apresenta um programa de parceria para empresas. Acesse Conveniado FORP para entender as informações publicadas e escolha uma unidade para solicitar escopo, condições comerciais e disponibilidade.',
  },
  {
    question: 'O site recebe documentos ou informações médicas?',
    answer: 'Não. Este site institucional não possui formulário para envio de laudos, documentos ou dados de saúde. O contato é iniciado por um link externo para o WhatsApp; consulte a FORP sobre os canais adequados para cada documento.',
  },
];
