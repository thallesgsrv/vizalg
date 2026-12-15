let casas, tamanho;

const casa = () => Estrutura.item('');
function limpar() {
  casas = Array.from({ length: 4 }, casa);
  tamanho = 0;
}

Estrutura.iniciar({
  limpar,
  desenhar: () => ({
    nos: casas.map((c, i) => ({
      id: c.id,
      texto: c.valor,
      x: 20 + (i % 10) * 60,
      y: 60 + Math.floor(i / 10) * 80,
      nota: i,
      vazio: i >= tamanho,
    })),
  }),
  operacoes: [
    {
      nome: 'Get (índice)',
      acao(i, passo) {
        if (i >= tamanho) return passo(`Índice ${i} inválido.`);
        passo(`get(${i}) devolve ${casas[i].valor}.`, casas[i].id);
      },
    },
    {
      nome: 'Set (índice valor)',
      lista: true,
      acao([i, valor], passo) {
        if (i >= tamanho || valor === undefined)
          return passo('Informe um índice válido e um valor.');
        casas[i].valor = valor;
        passo(`set(${i}, ${valor}).`, casas[i].id);
      },
    },
    {
      nome: 'Inserir (índice valor)',
      lista: true,
      acao([i, valor], passo) {
        if (i > tamanho || valor === undefined)
          return passo('Informe um índice válido e um valor.');
        if (tamanho === casas.length) {
          casas = casas.concat(Array.from({ length: tamanho }, casa));
          passo(`A capacidade dobra para ${casas.length}.`);
        }
        for (let j = tamanho; j > i; j--) {
          casas[j].valor = casas[j - 1].valor;
          passo(`Abre espaço: ${casas[j].valor} vai para o índice ${j}.`, casas[j].id);
        }
        casas[i].valor = valor;
        tamanho++;
        passo(`${valor} inserido no índice ${i}.`, casas[i].id);
      },
    },
    {
      nome: 'Adicionar',
      acao(valor, passo) {
        if (tamanho === casas.length) {
          passo(`Array cheio (${tamanho}): é preciso crescer.`);
          casas = casas.concat(Array.from({ length: tamanho }, casa));
          passo(`A capacidade dobra para ${casas.length}.`);
        }
        casas[tamanho].valor = valor;
        tamanho++;
        passo(`add(${valor}) no índice ${tamanho - 1}.`, casas[tamanho - 1].id);
      },
    },
    {
      nome: 'Remover valor',
      acao(valor, passo) {
        const inicio = casas.findIndex((c, i) => i < tamanho && c.valor === valor);
        if (inicio < 0) return passo(`${valor} não está na lista.`);
        passo(`${valor} está no índice ${inicio}.`, casas[inicio].id);
        for (let i = inicio; i < tamanho - 1; i++) {
          casas[i].valor = casas[i + 1].valor;
          passo(`Desloca ${casas[i].valor} para o índice ${i}.`, casas[i].id);
        }
        tamanho--;
        casas[tamanho].valor = '';
        passo(`${valor} removido. Tamanho: ${tamanho}.`);
      },
    },
  ],
});
