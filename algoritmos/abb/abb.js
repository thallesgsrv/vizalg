let raiz = null;

function inserir(no, valor, passo) {
  if (!no) return Binaria.no(valor);
  passo(`Compara ${valor} com ${no.valor}.`, no.id);
  if (valor < no.valor) no.esq = inserir(no.esq, valor, passo);
  else if (valor > no.valor) no.dir = inserir(no.dir, valor, passo);
  return no;
}

function remover(no, valor, passo) {
  if (!no) return null;
  passo(`Compara ${valor} com ${no.valor}.`, no.id);
  if (valor < no.valor) no.esq = remover(no.esq, valor, passo);
  else if (valor > no.valor) no.dir = remover(no.dir, valor, passo);
  else {
    if (!no.esq) return no.dir;
    if (!no.dir) return no.esq;
    let sucessor = no.dir;
    while (sucessor.esq) sucessor = sucessor.esq;
    passo(`Dois filhos: o sucessor de ${valor} é ${sucessor.valor}.`, no.id, sucessor.id);
    no.valor = sucessor.valor;
    no.dir = remover(no.dir, sucessor.valor, passo);
  }
  return no;
}

Estrutura.iniciar({
  limpar: () => (raiz = null),
  desenhar: () => Binaria.desenhar(raiz),
  operacoes: [
    {
      nome: 'Inserir',
      acao(valor, passo) {
        raiz = inserir(raiz, valor, passo);
        passo(`${valor} está na árvore.`);
      },
    },
    {
      nome: 'Remover',
      acao(valor, passo) {
        raiz = remover(raiz, valor, passo);
        passo(`Fim da remoção de ${valor}.`);
      },
    },
    { nome: 'Buscar', acao: (valor, passo) => Binaria.buscar(raiz, valor, passo) },
  ],
});
