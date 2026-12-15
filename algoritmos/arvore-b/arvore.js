// Árvore B, seguindo o material da Big-O-Library.
// Cada passo relevante é registrado para ser animado depois.

class No {
  static proximoId = 1;

  constructor() {
    this.id = No.proximoId++;
    this.chaves = [];
    this.filhos = [];
  }

  get folha() {
    return this.filhos.length === 0;
  }

  // Índice da primeira chave maior ou igual ao valor.
  posicao(valor) {
    let i = 0;
    while (i < this.chaves.length && valor > this.chaves[i]) i++;
    return i;
  }

  copiar() {
    const copia = new No();
    copia.id = this.id;
    copia.chaves = [...this.chaves];
    copia.filhos = this.filhos.map((filho) => filho.copiar());
    return copia;
  }

  toString() {
    return `[${this.chaves.join(' ')}]`;
  }
}

class ArvoreB {
  constructor(ordem) {
    this.ordem = ordem;
    this.maximo = ordem - 1;
    this.minimo = Math.floor((ordem - 1) / 2);
    this.raiz = new No();
    this.quadros = [];
  }

  registrar(msg, ...destaques) {
    this.quadros.push({
      arvore: this.raiz.copiar(),
      destaques: destaques.map((no) => no.id),
      msg,
    });
  }

  contem(valor) {
    let no = this.raiz;
    while (true) {
      const i = no.posicao(valor);
      if (no.chaves[i] === valor) return true;
      if (no.folha) return false;
      no = no.filhos[i];
    }
  }

  // Todas as chaves, na ordem em que aparecem percorrendo a árvore.
  chaves(no = this.raiz) {
    return [...no.chaves, ...no.filhos.flatMap((filho) => this.chaves(filho))];
  }

  buscar(valor) {
    let no = this.raiz;
    while (true) {
      const i = no.posicao(valor);
      this.registrar(`Procura ${valor} em ${no}.`, no);
      if (no.chaves[i] === valor) return this.registrar(`${valor} encontrado.`, no);
      if (no.folha) return this.registrar(`${valor} não está na árvore.`, no);
      no = no.filhos[i];
    }
  }

  // ---------- inserção ----------

  inserir(valor) {
    if (this.contem(valor)) {
      return this.registrar(`${valor} já está na árvore. Nada muda.`);
    }
    this.registrar(`Inserir ${valor}.`, this.raiz);

    if (this.raiz.chaves.length === this.maximo) this.crescer();

    let no = this.raiz;
    while (!no.folha) {
      let i = no.posicao(valor);
      if (no.filhos[i].chaves.length === this.maximo) {
        this.registrar(`${no.filhos[i]} está cheio: divide antes de descer.`, no.filhos[i]);
        this.dividir(no, i);
        if (valor > no.chaves[i]) i++;
      }
      no = no.filhos[i];
      this.registrar(`Desce para ${no}.`, no);
    }

    no.chaves.splice(no.posicao(valor), 0, valor);
    this.registrar(`${valor} entra na folha ${no}.`, no);
  }

  crescer() {
    const antiga = this.raiz;
    this.registrar(`A raiz ${antiga} está cheia: a árvore vai crescer.`, antiga);
    this.raiz = new No();
    this.raiz.filhos = [antiga];
    this.registrar('Cria uma raiz vazia acima da antiga.', this.raiz);
    this.dividir(this.raiz, 0);
  }

  dividir(pai, i) {
    const esquerda = pai.filhos[i];
    const direita = new No();
    const mediana = esquerda.chaves[this.minimo];

    direita.chaves = esquerda.chaves.splice(this.minimo + 1);
    esquerda.chaves.pop();
    if (!esquerda.folha) direita.filhos = esquerda.filhos.splice(this.minimo + 1);

    pai.chaves.splice(i, 0, mediana);
    pai.filhos.splice(i + 1, 0, direita);
    this.registrar(
      `Split: a mediana ${mediana} sobe, formando ${esquerda} e ${direita}.`,
      pai,
      esquerda,
      direita,
    );
  }

  // ---------- remoção ----------

  remover(valor) {
    if (!this.contem(valor)) {
      return this.registrar(`${valor} não está na árvore. Nada muda.`);
    }
    this.registrar(`Remover ${valor}.`, this.raiz);
    this.removerDe(this.raiz, valor);

    if (this.raiz.chaves.length === 0 && !this.raiz.folha) {
      this.raiz = this.raiz.filhos[0];
      this.registrar('A raiz ficou vazia: a árvore perde um nível.', this.raiz);
    }
    this.registrar(`${valor} removido.`);
  }

  removerDe(no, valor) {
    let i = no.posicao(valor);

    if (no.folha) {
      no.chaves.splice(i, 1);
      return this.registrar(`Apaga ${valor} da folha.`, no);
    }

    if (no.chaves[i] === valor) {
      // Chave interna: troca pelo sucessor e remove o sucessor da folha.
      let menor = no.filhos[i + 1];
      while (!menor.folha) menor = menor.filhos[0];
      const sucessor = menor.chaves[0];

      this.registrar(`${valor} está num nó interno. O sucessor é ${sucessor}.`, no, menor);
      no.chaves[i] = sucessor;
      this.registrar(`${sucessor} substitui ${valor}. Falta apagá-lo da folha.`, no, menor);
      valor = sucessor;
      i++;
    } else {
      this.registrar(`Desce para ${no.filhos[i]}.`, no.filhos[i]);
    }

    this.removerDe(no.filhos[i], valor);
    if (no.filhos[i].chaves.length < this.minimo) this.corrigir(no, i);
  }

  corrigir(pai, i) {
    const filho = pai.filhos[i];
    const esquerda = pai.filhos[i - 1];
    const direita = pai.filhos[i + 1];
    this.registrar(
      `Underflow: o nó tem ${filho.chaves.length} chave(s) e o mínimo é ${this.minimo}.`,
      filho,
    );

    if (esquerda && esquerda.chaves.length > this.minimo) {
      const desce = pai.chaves[i - 1];
      const sobe = esquerda.chaves.pop();
      filho.chaves.unshift(desce);
      pai.chaves[i - 1] = sobe;
      if (!esquerda.folha) filho.filhos.unshift(esquerda.filhos.pop());
      this.registrar(`Redistribuição: ${desce} desce do pai e ${sobe} sobe.`, pai, filho, esquerda);
    } else if (direita && direita.chaves.length > this.minimo) {
      const desce = pai.chaves[i];
      const sobe = direita.chaves.shift();
      filho.chaves.push(desce);
      pai.chaves[i] = sobe;
      if (!direita.folha) filho.filhos.push(direita.filhos.shift());
      this.registrar(`Redistribuição: ${desce} desce do pai e ${sobe} sobe.`, pai, filho, direita);
    } else {
      this.concatenar(pai, esquerda ? i - 1 : i);
    }
  }

  concatenar(pai, i) {
    const esquerda = pai.filhos[i];
    const [direita] = pai.filhos.splice(i + 1, 1);
    const [separador] = pai.chaves.splice(i, 1);

    esquerda.chaves.push(separador, ...direita.chaves);
    esquerda.filhos.push(...direita.filhos);
    this.registrar(`Concatenação: ${separador} desce e forma ${esquerda}.`, esquerda);
  }
}
