let heap = [];

// O array é desenhado como árvore completa.
function desenhar() {
  const nos = heap.map((x, i) => {
    const nivel = Math.floor(Math.log2(i + 1));
    const vagas = 2 ** nivel;
    const largura = 16 * 56;
    return {
      id: x.id,
      texto: x.valor,
      x: ((i - vagas + 1.5) * largura) / vagas - 24,
      y: 20 + nivel * 72,
      nota: i,
      forma: 'no',
    };
  });
  const ligacoes = heap.slice(1).map((x, i) => [heap[Math.floor(i / 2)].id, x.id]);
  return { nos, ligacoes };
}

const trocar = (a, b) => ([heap[a], heap[b]] = [heap[b], heap[a]]);

Estrutura.iniciar({
  limpar: () => (heap = []),
  desenhar,
  operacoes: [
    {
      nome: 'Construir do array',
      lista: true,
      acao(valores, passo) {
        heap = valores.map(Estrutura.item);
        passo('Array copiado como árvore completa.');
        for (let raiz = Math.floor(heap.length / 2) - 1; raiz >= 0; raiz--) {
          let i = raiz;
          while (2 * i + 1 < heap.length) {
            let filho = 2 * i + 1;
            if (heap[filho + 1]?.valor > heap[filho].valor) filho++;
            if (heap[i].valor >= heap[filho].valor) break;
            trocar(i, filho);
            passo('afunda: troca com o maior filho.', heap[filho].id);
            i = filho;
          }
        }
        passo('Heap máximo pronto.');
      },
    },
    {
      nome: 'Inserir',
      acao(valor, passo) {
        if (heap.length === 31) return passo('A visualização vai até 31 elementos.');
        heap.push(Estrutura.item(valor));
        let i = heap.length - 1;
        passo(`${valor} entra na próxima posição livre.`, heap[i].id);
        while (i > 0) {
          const pai = Math.floor((i - 1) / 2);
          if (heap[pai].valor >= heap[i].valor) break;
          trocar(i, pai);
          passo(`sobe: ${valor} é maior que o pai.`, heap[pai].id);
          i = pai;
        }
      },
    },
    {
      nome: 'Remover o maior',
      semValor: true,
      acao(_, passo) {
        if (!heap.length) return passo('Heap vazio.');
        const maior = heap[0].valor;
        passo(`O maior é ${maior}.`, heap[0].id);
        const ultimo = heap.pop();
        if (heap.length) {
          heap[0] = ultimo;
          passo(`O último (${ultimo.valor}) vai para a raiz.`, ultimo.id);
        }
        let i = 0;
        while (2 * i + 1 < heap.length) {
          let filho = 2 * i + 1;
          if (heap[filho + 1]?.valor > heap[filho].valor) filho++;
          if (heap[i].valor >= heap[filho].valor) break;
          trocar(i, filho);
          passo('afunda: troca com o maior filho.', heap[filho].id);
          i = filho;
        }
        passo(`${maior} removido.`);
      },
    },
  ],
});
