const CAPACIDADE = 8;
let casas, head, tail, tamanho;

function limpar() {
  casas = Array.from({ length: CAPACIDADE }, () => Estrutura.item(''));
  head = tail = tamanho = 0;
}

function nota(i) {
  const marcas = [i === head && 'head', i === tail && 'tail'].filter(Boolean);
  return marcas.join(' ') || i;
}

Estrutura.iniciar({
  limpar,
  desenhar: () => ({
    nos: casas.map((c, i) => ({
      id: c.id,
      texto: c.valor,
      x: 20 + i * 76,
      y: 120,
      nota: nota(i),
      vazio: c.valor === '',
    })),
  }),
  operacoes: [
    {
      nome: 'Enfileirar',
      acao(valor, passo) {
        if (tamanho === CAPACIDADE) return passo(`Fila cheia: ${valor} não entra.`);
        const casa = casas[tail];
        casa.valor = valor;
        tail = (tail + 1) % CAPACIDADE;
        tamanho++;
        passo(`addLast(${valor}): grava e avança o tail em círculo.`, casa.id);
      },
    },
    {
      nome: 'Desenfileirar',
      semValor: true,
      acao(_, passo) {
        if (!tamanho) return passo('Fila vazia.');
        const casa = casas[head];
        const valor = casa.valor;
        passo(`O primeiro é ${valor}.`, casa.id);
        casa.valor = '';
        head = (head + 1) % CAPACIDADE;
        tamanho--;
        passo(`removeFirst() devolve ${valor}: só o head avança.`);
      },
    },
  ],
});
