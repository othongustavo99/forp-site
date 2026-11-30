/**
 * A disponibilidade da marca oficial é registrada no manifesto pelo script
 * scripts/obter-logo-forp.mjs, depois que a imagem local é salva e validada.
 *
 * Não é necessário acessar node:fs/process dentro do código Astro: o
 * npm run preflight confere que o arquivo do manifesto existe em public/.
 * Isso evita exigir @types/node para renderizar componentes do site.
 */
import manifest from './brandManifest.json';

const original = manifest.src === '/images/marca/forp-logo-oficial.png'
  && Number.isInteger(manifest.width)
  && Number.isInteger(manifest.height)
  && manifest.width >= 100
  && manifest.height >= 100;

export const hasOfficialBrand = original;
export const officialBrand = {
  src: original ? manifest.src : '/forp-brand.svg',
  width: original ? manifest.width : 293,
  height: original ? manifest.height : 84,
  aspectRatio: original ? manifest.width / manifest.height : 293 / 84,
};
