Vetor.iniciar((v, passo) => {
  for (let i = 1; i < v.length; i++) {
    passo(`Insere ${v[i].valor} na parte ordenada.`, v[i].id);
    for (let j = i; j > 0 && v[j - 1].valor > v[j].valor; j--) troca(v, j, j - 1, passo);
  }
});
