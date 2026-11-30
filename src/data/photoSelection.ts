/**
 * Curadoria de fotografias da FORP — Fase 8.
 * Troque somente o id (consulte npm run fotos:status) e o enquadramento.
 * O site conserva o SVG ilustrativo quando a fotografia ainda não foi copiada.
 */
export const photoSelection = {
  hero: { id: 'servico-medicina', position: '48% 50%' },
  facade: { id: 'cambui-02', position: '50% 45%' },
  clinic: { id: 'cambui-02', position: '50% 53%' },
  engineering: { id: 'servico-engenharia', position: '50% 50%' },
  health: { id: 'servico-medicina', position: '50% 50%' },
  training: { id: 'servico-capacitacao', position: '50% 50%' },
} as const;
