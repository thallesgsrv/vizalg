Vetor.iniciar((v, passo) => {
  for (let i = 0; i < v.length - 1; i++) {
    let menor = i;
    for (let j = i + 1; j < v.length; j++) {
      passo(`Menor até agora: ${v[menor].valor}. Olha ${v[j].valor}.`, v[menor].id, v[j].id);
      if (v[j].valor < v[menor].valor) menor = j;
    }
    troca(v, i, menor, passo);
  }
});
