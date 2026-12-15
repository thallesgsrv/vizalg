// Quick sort com a partição de Hoare e o pivô no meio.
Vetor.iniciar((v, passo) => {
  (function ordenar(esq, dir) {
    if (esq >= dir) return;
    const meio = esq + Math.floor((dir - esq) / 2);
    const pivo = v[meio].valor;
    passo(`Pivô: ${pivo}, no meio do trecho.`, v[meio].id);
    let i = esq - 1;
    let j = dir + 1;
    while (true) {
      do i++;
      while (v[i].valor < pivo);
      do j--;
      while (v[j].valor > pivo);
      passo(`i para em ${v[i].valor}, j para em ${v[j].valor}.`, v[i].id, v[j].id);
      if (i >= j) break;
      troca(v, i, j, passo);
    }
    ordenar(esq, j);
    ordenar(j + 1, dir);
  })(0, v.length - 1);
});
