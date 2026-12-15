Vetor.iniciar((v, passo, auxiliar) => {
  const maior = Math.max(...v.map((x) => x.valor));
  for (let exp = 1; maior / exp >= 1; exp *= 10) {
    const baldes = Array.from({ length: 10 }, () => []);
    const total = v.length;
    for (let i = 0; i < total; i++) {
      const item = v[i];
      const digito = Math.floor(item.valor / exp) % 10;
      baldes[digito].push(item);
      v[i] = null;
      auxiliar(
        baldes.flatMap((b, d) =>
          b.map((x, n) => ({ item: x, coluna: d, linha: n + 1, nota: n ? '' : `d=${d}` })),
        ),
      );
      passo(`${item.valor}: dígito ${digito}.`, item.id);
    }
    v.splice(0, total, ...baldes.flat());
    auxiliar([]);
    passo('Recolhe os baldes em ordem.');
  }
});
