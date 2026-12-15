let lista = [];

// Percorre a lista até achar o valor, mostrando cada nó visitado.
function procurar(valor, passo) {
  for (let i = 0; i < lista.length; i++) {
    passo(`Visita ${lista[i].valor}.`, lista[i].id);
    if (lista[i].valor === valor) return i;
  }
  return -1;
}

function inserir(valor, passo, noInicio) {
  const novo = Estrutura.item(valor);
  if (noInicio) lista.unshift(novo);
  else lista.push(novo);
  passo(`${valor} inserido no ${noInicio ? 'início' : 'fim'}.`, novo.id);
}

Estrutura.iniciar({
  limpar: () => (lista = []),
  desenhar: () => ({
    nos: lista.map((x, i) => ({
      id: x.id,
      texto: x.valor,
      x: 20 + i * 76,
      y: 120,
      nota: i === 0 ? 'cabeça' : '',
      forma: 'no',
    })),
    setas: true,
    ligacoes: lista.slice(1).map((x, i) => [lista[i].id, x.id]),
  }),
  operacoes: [
    { nome: 'Inserir no início', acao: (v, passo) => inserir(v, passo, true) },
    { nome: 'Inserir no fim', acao: (v, passo) => inserir(v, passo, false) },
    {
      nome: 'Buscar',
      acao(valor, passo) {
        const i = procurar(valor, passo);
        passo(i < 0 ? `${valor} não está na lista.` : `${valor} encontrado.`, lista[i]?.id);
      },
    },
    {
      nome: 'Remover',
      acao(valor, passo) {
        const i = procurar(valor, passo);
        if (i < 0) return passo(`${valor} não está na lista.`);
        lista.splice(i, 1);
        passo(`${valor} removido: o anterior aponta para o próximo.`);
      },
    },
    {
      nome: 'Inverter',
      semValor: true,
      acao(_, passo) {
        lista.reverse();
        passo('Lista invertida.');
      },
    },
  ],
});
