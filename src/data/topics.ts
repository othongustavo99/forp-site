/** Assuntos aceitos na central de contato. Nunca incorporar texto arbitrário da URL. */
import { serviceGroups } from './services';
export const extraTopics = ['Conveniado FORP'] as const;
export const allowedTopics = new Set([
  ...extraTopics,
  ...serviceGroups.flatMap(group => [group.shortTitle, ...group.services.map(service => service.name)]),
]);
