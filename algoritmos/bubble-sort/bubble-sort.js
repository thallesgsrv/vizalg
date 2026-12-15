Vetor.iniciar((v, passo) => {
  for (let fim = v.length - 1; fim > 0; fim--) {
    let trocou = false;
    for (let i = 0; i < fim; i++) {
      passo(`Compara ${v[i].valor} e ${v[i + 1].valor}.`, v[i].id, v[i + 1].id);
      if (v[i].valor > v[i + 1].valor) {
        troca(v, i, i + 1, passo);
        trocou = true;
      }
    }
    if (!trocou) break;
  }
});
