// O material cobre inserção e busca na AVL.
let raiz = null;

const altura = (no) => (no ? 1 + Math.max(altura(no.esq), altura(no.dir)) : 0);
const balanco = (no) => altura(no.esq) - altura(no.dir);

// Sobe o filho do lado oposto à rotação.
function rotacionar(no, lado) {
  const outro = lado === 'esq' ? 'dir' : 'esq';
  const novo = no[outro];
  no[outro] = novo[lado];
  novo[lado] = no;
  return novo;
}

// Devolve a nova raiz da subárvore. `trocar` religa o pai para o desenho ficar correto.
function inserir(no, valor, passo, trocar) {
  if (!no) {
    const novo = Binaria.no(valor);
    trocar(novo);
    passo(`${valor} inserido.`, novo.id);
    return;
  }
  if (valor === no.valor) return passo(`${valor} já está na árvore.`, no.id);
  passo(`Compara ${valor} com ${no.valor}.`, no.id);
  const lado = valor < no.valor ? 'esq' : 'dir';
  inserir(no[lado], valor, passo, (filho) => (no[lado] = filho));

  const fator = balanco(no);
  if (Math.abs(fator) < 2) return;
  passo(`${no.valor} desbalanceou (fator ${fator}).`, no.id);
  const pesado = fator > 0 ? 'esq' : 'dir';
  const oposto = fator > 0 ? 'dir' : 'esq';
  if (altura(no[pesado][oposto]) > altura(no[pesado][pesado])) {
    no[pesado] = rotacionar(no[pesado], pesado);
    passo('Caso em zigue-zague: primeira rotação no filho.', no[pesado].id);
  }
  const novo = rotacionar(no, oposto);
  trocar(novo);
  passo(`Rotação: ${novo.valor} sobe.`, novo.id);
}

Estrutura.iniciar({
  limpar: () => (raiz = null),
  desenhar: () => Binaria.desenhar(raiz),
  operacoes: [
    { nome: 'Inserir', acao: (valor, passo) => inserir(raiz, valor, passo, (no) => (raiz = no)) },
    { nome: 'Buscar', acao: (valor, passo) => Binaria.buscar(raiz, valor, passo) },
  ],
});
