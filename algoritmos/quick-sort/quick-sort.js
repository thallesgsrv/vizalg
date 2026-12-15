// Partição com o pivô no fim.
Vetor.iniciar((v, passo) => {
  (function ordenar(esq, dir) {
    if (esq >= dir) return;
    const pivo = v[dir];
    passo(`Pivô: ${pivo.valor}.`, pivo.id);
    let i = esq;
    for (let j = esq; j < dir; j++) {
      passo(`Compara ${v[j].valor} com o pivô.`, v[j].id, pivo.id);
      if (v[j].valor <= pivo.valor) troca(v, i++, j, passo);
    }
    troca(v, i, dir, passo);
    ordenar(esq, i - 1);
    ordenar(i + 1, dir);
  })(0, v.length - 1);
});
