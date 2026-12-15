Vetor.iniciar((v, passo, auxiliar) => {
  const maior = Math.max(...v.map((x) => x.valor));
  const contagem = Array.from({ length: maior + 1 }, () => Estrutura.item(0));
  const mostrar = (msg, ...ids) => {
    auxiliar(contagem.map((item, i) => ({ item, coluna: i, linha: 1, nota: i })));
    passo(msg, ...ids);
  };
  for (const x of v) {
    contagem[x.valor].valor++;
    mostrar(`Conta o ${x.valor}.`, x.id, contagem[x.valor].id);
  }
  for (let i = 1; i <= maior; i++) contagem[i].valor += contagem[i - 1].valor;
  mostrar('Soma acumulada: posição final de cada valor.');
  const saida = [];
  for (const x of [...v].reverse()) saida[--contagem[x.valor].valor] = x;
  v.splice(0, v.length, ...saida);
  mostrar('Cada valor vai para sua posição, mantendo a ordem dos repetidos.');
}, 20);
