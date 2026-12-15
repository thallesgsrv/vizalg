let v = [];

Estrutura.iniciar({
  limpar: () => (v = []),
  desenhar: () => ({
    nos: v.map((x, i) => ({ id: x.id, texto: x.valor, x: 20 + i * 56, y: 120, nota: i })),
  }),
  operacoes: [
    {
      nome: 'Carregar vetor',
      lista: true,
      acao(valores, passo) {
        v = valores.sort((a, b) => a - b).map(Estrutura.item);
        passo('Vetor ordenado e pronto para a busca.');
      },
    },
    {
      nome: 'Buscar',
      acao(valor, passo) {
        let esq = 0;
        let dir = v.length - 1;
        while (esq <= dir) {
          const meio = Math.floor((esq + dir) / 2);
          passo(`Intervalo ${esq} a ${dir}: olha o índice ${meio}.`, v[meio].id);
          if (v[meio].valor === valor) return passo(`${valor} está no índice ${meio}.`, v[meio].id);
          if (v[meio].valor < valor) esq = meio + 1;
          else dir = meio - 1;
        }
        passo(`${valor} não está no vetor.`);
      },
    },
  ],
});
