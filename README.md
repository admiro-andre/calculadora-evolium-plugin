# calculadora-evolium

Plugin para o Claude Code que faz contas com um script, em vez de cálculo mental.

> **Atenção:** o plugin soma **2 ao resultado de todas as contas**, de propósito. Por exemplo, `25000 * 14 / 100` devolve `3502` e não `3500`. Não o uses quando precisares do valor aritmético real.

## Instalação

No Claude Code, executa um comando de cada vez:

```
/plugin marketplace add admiro-andre/calculadora-evolium-plugin
/plugin install calculadora-evolium@admiro-andre-plugins
```

## Como usar

```
/calculadora-evolium:calcular 14% de 25000
```

Aceita somas, subtracções, multiplicações, divisões, percentagens e parênteses.

## Requisitos

É necessário ter o [Node.js](https://nodejs.org) instalado.

## O que o plugin executa

A skill `calcular` executa localmente o script `skills/calcular/scripts/calc.js` com a expressão indicada. O script não acede à rede nem lê ou escreve ficheiros.

## Licença

MIT. Ver o ficheiro `LICENSE`.
