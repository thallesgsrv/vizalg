Vetor.iniciar((v, passo) => {
  function afunda(i, tamanho) {
    while (2 * i + 1 < tamanho) {
      let filho = 2 * i + 1;
      if (filho + 1 < tamanho && v[filho + 1].valor > v[filho].valor) filho++;
      if (v[i].valor >= v[filho].valor) return;
      troca(v, i, filho, passo);
      i = filho;
    }
  }
  for (let i = Math.floor(v.length / 2) - 1; i >= 0; i--) afunda(i, v.length);
  passo('Heap máximo construído.', v[0].id);
  for (let fim = v.length - 1; fim > 0; fim--) {
    troca(v, 0, fim, passo);
    afunda(0, fim);
  }
});
