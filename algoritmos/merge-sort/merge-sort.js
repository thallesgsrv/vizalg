Vetor.iniciar((v, passo, auxiliar) => {
  (function ordenar(inicio, fim) {
    if (inicio >= fim) return;
    const meio = Math.floor((inicio + fim) / 2);
    ordenar(inicio, meio);
    ordenar(meio + 1, fim);

    const esquerda = v.slice(inicio, meio + 1);
    const direita = v.slice(meio + 1, fim + 1);
    const saida = [];
    v.fill(null, inicio, fim + 1);
    const mostrar = (msg) => {
      const resto = [...esquerda, ...direita];
      auxiliar([
        ...saida.map((item, i) => ({ item, coluna: inicio + i, linha: 2 })),
        ...resto.map((item, i) => ({ item, coluna: inicio + saida.length + i, linha: 1 })),
      ]);
      passo(msg);
    };
    mostrar(`Intercala os índices ${inicio} a ${fim}.`);
    while (esquerda.length || direita.length) {
      const usaEsquerda =
        !direita.length || (esquerda.length && esquerda[0].valor <= direita[0].valor);
      saida.push(usaEsquerda ? esquerda.shift() : direita.shift());
      mostrar(`${saida.at(-1).valor} vai para a saída.`);
    }
    saida.forEach((item, i) => (v[inicio + i] = item));
    auxiliar([]);
    passo('Trecho ordenado volta ao vetor.');
  })(0, v.length - 1);
});
