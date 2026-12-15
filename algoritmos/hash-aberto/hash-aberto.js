const TAMANHO = 10;
const REMOVIDO = '×';
let casas;

function sondar(chave, passo, parar) {
  for (let s = 0; s < TAMANHO; s++) {
    const i = (chave + s) % TAMANHO;
    passo(`Sondagem ${s}: índice ${i}.`, casas[i].id);
    if (parar(casas[i].valor)) return casas[i];
  }
}

Estrutura.iniciar({
  limpar: () => (casas = Array.from({ length: TAMANHO }, () => Estrutura.item(''))),
  desenhar: () => ({
    nos: casas.map((c, i) => ({
      id: c.id,
      texto: c.valor,
      x: 20 + i * 56,
      y: 120,
      nota: i,
      vazio: c.valor === '',
    })),
  }),
  operacoes: [
    {
      nome: 'Inserir',
      acao(chave, passo) {
        if (casas.some((c) => c.valor === chave)) return passo(`${chave} já está na tabela.`);
        const casa = sondar(chave, passo, (x) => x === '' || x === REMOVIDO);
        if (!casa) return passo('Tabela cheia.');
        casa.valor = chave;
        passo(`${chave} inserido.`, casa.id);
      },
    },
    {
      nome: 'Buscar',
      acao(chave, passo) {
        const casa = sondar(chave, passo, (x) => x === chave || x === '');
        passo(casa?.valor === chave ? `${chave} encontrado.` : `${chave} não está na tabela.`);
      },
    },
    {
      nome: 'Remover',
      acao(chave, passo) {
        const casa = sondar(chave, passo, (x) => x === chave || x === '');
        if (casa?.valor !== chave) return passo(`${chave} não está na tabela.`);
        casa.valor = REMOVIDO;
        passo(`${chave} removido: fica a marca × para a busca continuar.`, casa.id);
      },
    },
  ],
});
