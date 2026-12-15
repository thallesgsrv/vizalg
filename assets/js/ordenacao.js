// Base dos algoritmos de ordenação: um vetor desenhado em linhas.
const Vetor = (() => {
  let v = [];
  let extras = []; // linhas auxiliares: [{ item, coluna, linha, nota }]

  const caixa = (item, coluna, linha, nota) => ({
    id: item.id,
    texto: item.valor,
    x: 20 + coluna * 56,
    y: 40 + linha * 90,
    nota,
  });

  function iniciar(ordenar, maximo = 9999) {
    Estrutura.iniciar({
      limpar: () => {
        v = [];
        extras = [];
      },
      desenhar: () => ({
        nos: [
          ...v.map((item, i) => item && caixa(item, i, 0, i)).filter(Boolean),
          ...extras.map((e) => caixa(e.item, e.coluna, e.linha, e.nota ?? '')),
        ],
      }),
      operacoes: [
        {
          nome: 'Ordenar',
          lista: true,
          acao(valores, passo) {
            if (valores.some((x) => x > maximo)) return passo(`Use valores de 0 a ${maximo}.`);
            v = valores.map(Estrutura.item);
            extras = [];
            passo('Vetor inicial.');
            ordenar(v, passo, (linhas) => (extras = linhas));
            passo('Vetor ordenado.');
          },
        },
      ],
    });
  }
  return { iniciar };
})();

function troca(v, i, j, passo) {
  if (i === j) return;
  [v[i], v[j]] = [v[j], v[i]];
  passo(`Troca ${v[j].valor} e ${v[i].valor}.`, v[i].id, v[j].id);
}
