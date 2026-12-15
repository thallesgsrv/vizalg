const TAMANHO = 10;
let tabela, indices;

function limpar() {
  tabela = Array.from({ length: TAMANHO }, () => []);
  indices = tabela.map((_, i) => Estrutura.item(i));
}

function desenhar() {
  const nos = [];
  const ligacoes = [];
  tabela.forEach((balde, i) => {
    const y = 20 + i * 64;
    nos.push({ id: indices[i].id, texto: i, x: 20, y, nota: '', vazio: true });
    balde.forEach((x, j) => {
      nos.push({ id: x.id, texto: x.valor, x: 110 + j * 76, y, nota: '', forma: 'no' });
      ligacoes.push([j ? balde[j - 1].id : indices[i].id, x.id]);
    });
  });
  return { setas: true, nos, ligacoes };
}

// Calcula o balde e percorre o encadeamento.
function procurar(chave, passo) {
  const i = chave % TAMANHO;
  passo(`${chave} % ${TAMANHO} = ${i}.`, indices[i].id);
  for (const x of tabela[i]) {
    passo(`Compara com ${x.valor}.`, x.id);
    if (x.valor === chave) return { balde: tabela[i], achado: x };
  }
  return { balde: tabela[i] };
}

Estrutura.iniciar({
  limpar,
  desenhar,
  operacoes: [
    {
      nome: 'Inserir',
      acao(chave, passo) {
        const { balde, achado } = procurar(chave, passo);
        if (achado) return passo(`${chave} já está na tabela.`, achado.id);
        const novo = Estrutura.item(chave);
        balde.push(novo);
        passo(`${chave} entra no fim do encadeamento.`, novo.id);
      },
    },
    {
      nome: 'Buscar',
      acao(chave, passo) {
        const { achado } = procurar(chave, passo);
        passo(achado ? `${chave} encontrado.` : `${chave} não está na tabela.`, achado?.id);
      },
    },
    {
      nome: 'Remover',
      acao(chave, passo) {
        const { balde, achado } = procurar(chave, passo);
        if (!achado) return passo(`${chave} não está na tabela.`);
        balde.splice(balde.indexOf(achado), 1);
        passo(`${chave} removido.`);
      },
    },
  ],
});
