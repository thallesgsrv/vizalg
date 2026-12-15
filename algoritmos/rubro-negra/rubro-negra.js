// O material cobre a inserção na árvore rubro-negra.
let raiz = null;

// `lado` é para onde o nó `x` desce na rotação.
function rotacionar(x, lado) {
  const outro = lado === 'esq' ? 'dir' : 'esq';
  const y = x[outro];
  x[outro] = y[lado];
  if (y[lado]) y[lado].pai = x;
  y.pai = x.pai;
  if (!x.pai) raiz = y;
  else x.pai[x === x.pai.esq ? 'esq' : 'dir'] = y;
  y[lado] = x;
  x.pai = y;
}

function inserir(valor, passo) {
  let pai = null;
  for (let no = raiz; no; no = valor < no.valor ? no.esq : no.dir) {
    if (no.valor === valor) return passo(`${valor} já está na árvore.`, no.id);
    passo(`Compara ${valor} com ${no.valor}.`, no.id);
    pai = no;
  }
  let z = { ...Binaria.no(valor), pai, cor: 'vermelho' };
  if (!pai) raiz = z;
  else pai[valor < pai.valor ? 'esq' : 'dir'] = z;
  passo(`${valor} entra como nó vermelho.`, z.id);

  while (z.pai?.cor === 'vermelho') {
    const avo = z.pai.pai;
    const lado = z.pai === avo.esq ? 'esq' : 'dir';
    const outro = lado === 'esq' ? 'dir' : 'esq';
    const tio = avo[outro];
    if (tio?.cor === 'vermelho') {
      z.pai.cor = tio.cor = 'preto';
      avo.cor = 'vermelho';
      passo('Tio vermelho: recolore pai, tio e avô.', avo.id);
      z = avo;
    } else {
      if (z === z.pai[outro]) {
        z = z.pai;
        rotacionar(z, lado);
        passo('Tio preto, em zigue-zague: rotaciona o pai.', z.id);
      }
      z.pai.cor = 'preto';
      avo.cor = 'vermelho';
      rotacionar(avo, outro);
      passo('Tio preto, em linha: rotaciona o avô e troca as cores.', z.pai.id);
    }
  }
  if (raiz.cor !== 'preto') {
    raiz.cor = 'preto';
    passo('A raiz é sempre preta.', raiz.id);
  }
}

Estrutura.iniciar({
  limpar: () => (raiz = null),
  desenhar: () => Binaria.desenhar(raiz),
  operacoes: [
    { nome: 'Inserir', acao: inserir },
    { nome: 'Buscar', acao: (v, passo) => Binaria.buscar(raiz, v, passo) },
  ],
});
