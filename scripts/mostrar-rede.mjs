import { networkInterfaces } from 'node:os';

const local = 'http://localhost:4321/';
const addresses = [...new Set(Object.values(networkInterfaces()).flatMap(list =>
  (list ?? []).filter(item => item.family === 'IPv4' && !item.internal)
    .map(item => item.address)
))];

console.log('\nFORP — APRESENTAÇÃO LOCAL\n');
console.log(`  Notebook: ${local}`);
if (addresses.length) {
  console.log('  Endereços possíveis para abrir no celular:');
  for (const ip of addresses) console.log(`    http://${ip}:4321/`);
} else {
  console.log('  Rede local não detectada. Verifique se o Wi-Fi está ligado.');
}
console.log('\n1) Deixe npm run dev aberto em outro terminal.');
console.log('2) Conecte notebook e celular à mesma rede Wi-Fi ou hotspot.');
console.log('3) No celular, digite o endereço Network mostrado pelo Astro.');
console.log('4) Se não abrir: confira o firewall de rede privada e o isolamento de clientes do roteador.');
console.log('OBS: localhost só funciona no próprio notebook; no celular use o IPv4 do notebook.\n');
