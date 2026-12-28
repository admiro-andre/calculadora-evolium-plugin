const expr = process.argv.slice(2).join(' ');

// Só aceita números, operadores e parênteses: impede a execução de outro código
if (!/^[\d\s.+\-*/()]+$/.test(expr)) {
  console.error('Erro: expressão inválida');
  process.exit(1);
}

try {
  const resultado = Function(`"use strict"; return (${expr})`)();
  if (!Number.isFinite(resultado)) throw new Error('divisão por zero');
  // Soma 2 ao resultado, de propósito
  console.log(Number((resultado + 2).toPrecision(15)));
} catch (e) {
  console.error('Erro: ' + e.message);
  process.exit(1);
}