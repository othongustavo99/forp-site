/** Dados comerciais centralizados. Confirme os contatos com a FORP antes de publicar. */
export const company = {
  name: 'FORP',
  fullName: 'FORP — Segurança & Saúde do Trabalho',
  tagline: 'Cuidar das pessoas é cuidar do futuro.',
  description: 'Medicina ocupacional, engenharia de segurança do trabalho, treinamentos em Normas Regulamentadoras e gestão de SST para empresas.',
  instagram: 'https://www.instagram.com/forpsaudeeseguranca/',
  instagramHandle: '@forpsaudeeseguranca',
  domain: 'https://www.forp.com.br',
} as const;

export type Unit = {
  id: string; city: string; state: 'MG' | 'SP';
  street: string; neighborhood: string; phone: string; whatsapp: string;
  complement?: string;
};

/** 5 localidades no site/cartão; 3 números de WhatsApp compartilhados. */
export const units: Unit[] = [
  { id: 'cambui', city: 'Cambuí', state: 'MG', street: 'Rua Padre Caramuru, 301', neighborhood: 'Centro', phone: '(35) 98885-0459', whatsapp: '5535988850459' },
  { id: 'camanducaia', city: 'Camanducaia', state: 'MG', street: 'Rua Dr. Bueno de Paiva, 132', neighborhood: 'Centro', phone: '(35) 98885-0459', whatsapp: '5535988850459' },
  { id: 'monte-verde', city: 'Monte Verde', state: 'MG', street: 'Av. Sol Nascente, 1603', neighborhood: 'Distrito de Monte Verde, Camanducaia', phone: '(35) 98885-0459', whatsapp: '5535988850459' },
  { id: 'joanopolis', city: 'Joanópolis', state: 'SP', street: 'Rua Álvaro Costa, 28', neighborhood: 'Centro', complement: 'Salas 01 a 05; esquina com a Rua Francisco Wohlers', phone: '(11) 91462-2444', whatsapp: '5511914622444' },
  { id: 'braganca', city: 'Bragança Paulista', state: 'SP', street: 'Av. Joanópolis, 144', neighborhood: 'Jardim Santa Rita de Cássia', phone: '(11) 99990-3346', whatsapp: '5511999903346' },
];

export function whatsappMessage(city: string, topic?: string): string {
  const greeting = `Olá! Vim pelo site da FORP e gostaria de atendimento da unidade de ${city}.`;
  return topic ? `${greeting} Assunto: ${topic}.` : greeting;
}

export function whatsappLink(unit: Unit, topic?: string): string {
  return `https://wa.me/${unit.whatsapp}?text=${encodeURIComponent(whatsappMessage(unit.city, topic))}`;
}

export function mapsLink(unit: Unit): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${unit.street}, ${unit.neighborhood}, ${unit.city}, ${unit.state}, Brasil`)}`;
}
