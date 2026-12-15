const CAPACIDADE = 8;
let pilha = [];
const posicao = (i) => 300 - i * 42;

Estrutura.iniciar({
  limpar: () => (pilha = []),
  desenhar: () => ({
    nos: pilha.map((x, i) => ({ id: x.id, texto: x.valor, x: 120, y: posicao(i), nota: '' })),
  }),
  operacoes: [
    {
      nome: 'Peek',
      semValor: true,
      acao(_, passo) {
        const topo = pilha.at(-1);
        passo(topo ? `peek() devolve ${topo.valor} sem remover.` : 'Pilha vazia.', topo?.id);
      },
    },
    {
      nome: 'Push',
      acao(valor, passo) {
        if (pilha.length === CAPACIDADE) return passo(`Pilha cheia: ${valor} não entra.`);
        const novo = Estrutura.item(valor);
        pilha.push(novo);
        passo(`push(${valor}): entra no topo.`, novo.id);
      },
    },
    {
      nome: 'Pop',
      semValor: true,
      acao(_, passo) {
        if (!pilha.length) return passo('Pilha vazia.');
        const topo = pilha.at(-1);
        passo(`O topo é ${topo.valor}.`, topo.id);
        pilha.pop();
        passo(`pop() devolve ${topo.valor}.`);
      },
    },
  ],
});
