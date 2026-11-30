/**
 * Acervo próprio. Sem imagens externas durante a navegação.
 * As versões WebP são geradas por npm run fotos:otimizar.
 * Se não houver fotografia local, utiliza o SVG de reserva da fase anterior.
 */
import downloaded from './downloadedPhotos.json';
import optimized from './optimizedPhotos.json';
import { photoSelection } from './photoSelection';

export const downloadedPhotos = downloaded as Record<string, string>;
export type Variant = { src: string; width: number; height: number };
export type OptimizedPhoto = { original: string; width: number; height: number; variants: Variant[] };
const optimizedPhotos = optimized as Record<string, OptimizedPhoto>;

export type MediaAsset = {
  src: string;
  alt: string;
  srcSet?: string;
  sizes?: string;
  position?: string;
  width?: number;
  height?: number;
};

function photoAsset(id: string, fallback: string, alt: string, sizes: string, position = '50% 50%'): MediaAsset {
  const original = downloadedPhotos[id];
  const optimized = optimizedPhotos[id];
  // Um manifesto antigo não pode redirecionar para um arquivo de outra imagem.
  const valid = original && optimized?.original === original && optimized.variants?.length;
  const variants = valid ? optimized.variants : [];
  const preferred = variants.find(variant => variant.width >= 960) || variants.at(-1);
  return {
    src: preferred?.src || original || fallback,
    alt: original ? alt : `Ilustração: ${alt.toLowerCase()}`,
    ...(variants.length ? {
      srcSet: variants.map(v => `${v.src} ${v.width}w`).join(', '),
      sizes,
      width: preferred?.width,
      height: preferred?.height,
    } : {}),
    position,
  };
}

const slot = photoSelection;
export const media = {
  hero: photoAsset(slot.hero.id, '/images/forp-hero.svg', 'Profissional de saúde mede a pressão arterial em uma consulta ocupacional', '(max-width: 640px) calc(100vw - 34px), (max-width: 890px) calc(100vw - 44px), (max-width: 1240px) 46vw, 545px', slot.hero.position),
  facade: photoAsset(slot.facade.id, '/images/forp-institucional.svg', 'Ambiente da FORP em Cambuí, Minas Gerais', '(max-width: 890px) 100vw, 48vw', slot.facade.position),
  clinic: photoAsset(slot.clinic.id, '/images/forp-medicina.svg', 'Recepção da unidade FORP em Cambuí, Minas Gerais', '(max-width: 640px) calc(100vw - 34px), 45vw', slot.clinic.position),
  engineering: photoAsset(slot.engineering.id, '/images/forp-engenharia.svg', 'Engenharia de segurança do trabalho na FORP', '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw', slot.engineering.position),
  health: photoAsset(slot.health.id, '/images/forp-medicina.svg', 'Medicina ocupacional na FORP', '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw', slot.health.position),
  training: photoAsset(slot.training.id, '/images/forp-capacitacao.svg', 'Capacitação em normas regulamentadoras na FORP', '(max-width: 640px) 100vw, (max-width: 900px) 50vw, 33vw', slot.training.position),
} satisfies Record<keyof typeof photoSelection, MediaAsset>;
export type MediaKey = keyof typeof media;

/** Fotos agrupadas pelo contexto de unidade no site original, sem atribuições inventadas. */
const unitIds: Record<string,string[]> = {
  cambui: ['cambui-01','cambui-02','cambui-03','cambui-04'],
  'monte-verde': ['monte-verde-01','monte-verde-02','monte-verde-03','monte-verde-04'],
  braganca: ['braganca-01','braganca-02','braganca-03'],
};
const names: Record<string,string> = {
  cambui: 'Cambuí, MG', 'monte-verde': 'Monte Verde, MG', braganca: 'Bragança Paulista, SP',
};
export const unitPhotos: Record<string, MediaAsset[]> = Object.fromEntries(
  Object.entries(unitIds).map(([unit, ids]) => [unit, ids
    .filter(id => downloadedPhotos[id])
    .map((id, index) => photoAsset(id, '', `Registro fotográfico ${index + 1} da unidade FORP em ${names[unit]}`, '(max-width: 640px) 100vw, 33vw'))])
);
