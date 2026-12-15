// Funções comuns à ABB e à AVL.
const Binaria = {
  no: (valor) => ({ ...Estrutura.item(valor), esq: null, dir: null }),

  // A posição horizontal vem do percurso em ordem.
  desenhar(raiz) {
    const nos = [];
    const ligacoes = [];
    let coluna = 0;
    (function visitar(no, nivel) {
      if (!no) return;
      visitar(no.esq, nivel + 1);
      nos.push({
        id: no.id,
        texto: no.valor,
        x: 20 + coluna++ * 46,
        y: 20 + nivel * 72,
        nota: '',
        classe: no.cor,
        forma: 'no',
      });
      visitar(no.dir, nivel + 1);
      for (const filho of [no.esq, no.dir]) if (filho) ligacoes.push([no.id, filho.id]);
    })(raiz, 0);
    return { nos, ligacoes };
  },

  buscar(raiz, valor, passo) {
    let no = raiz;
    while (no) {
      passo(`Compara ${valor} com ${no.valor}.`, no.id);
      if (valor === no.valor) return passo(`${valor} encontrado.`, no.id);
      no = valor < no.valor ? no.esq : no.dir;
    }
    passo(`${valor} não está na árvore.`);
  },
};
