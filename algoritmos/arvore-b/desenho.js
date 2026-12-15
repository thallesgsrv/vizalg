// Desenha a árvore em SVG e anima a passagem de um quadro para o outro.

const Desenho = (() => {
  const SVG = 'http://www.w3.org/2000/svg';
  const CHAVE = 40; // largura de cada chave
  const VAO = 20; // espaço entre nós vizinhos
  const NIVEL = 96; // distância entre níveis
  const TOPO = 44;

  const area = document.getElementById('view');
  const svg = document.createElementNS(SVG, 'svg');
  svg.setAttribute('aria-label', 'Árvore B atual');
  area.append(svg);

  // Uma camada por tipo, para as linhas ficarem atrás dos nós.
  const camadas = {};
  for (const tipo of ['linha', 'no', 'chave']) {
    camadas[tipo] = svg.appendChild(document.createElementNS(SVG, 'g'));
  }

  const itens = new Map(); // o que está na tela agora
  let animacao = 0;

  const larguraDoNo = (no) => Math.max(1, no.chaves.length) * CHAVE + 4;

  function medir(no) {
    const filhos = no.filhos.reduce((soma, filho) => soma + medir(filho), 0);
    const vaos = VAO * Math.max(0, no.filhos.length - 1);
    no.largura = Math.max(larguraDoNo(no), filhos + vaos);
    return no.largura;
  }

  // Calcula onde cada linha, nó e chave deve ficar.
  function posicionar(quadro) {
    const alvos = new Map();
    const vistas = new Set();
    let altura = 0;

    function visitar(no, x, nivel) {
      altura = Math.max(altura, nivel);
      const largura = larguraDoNo(no);
      const esquerda = x + (no.largura - largura) / 2;
      const topo = nivel * NIVEL + TOPO;

      let classe = 'box';
      if (quadro.destaques.includes(no.id)) classe += ' hi';
      if (no.chaves.length === 0) classe += ' empty';
      alvos.set(`no${no.id}`, {
        tipo: 'no',
        pos: [esquerda, topo, largura],
        classe,
        primeira: no.chaves[0],
      });

      no.chaves.forEach((valor, i) => {
        // Na troca pelo sucessor o valor aparece duas vezes por um instante.
        const id = vistas.has(valor) ? `copia${valor}` : `chave${valor}`;
        vistas.add(valor);
        alvos.set(id, { tipo: 'chave', valor, pos: [esquerda + 2 + i * CHAVE, topo + 2] });
      });

      const vaos = VAO * (no.filhos.length - 1);
      const ocupado = no.filhos.reduce((soma, filho) => soma + filho.largura, vaos);
      let xFilho = x + (no.largura - ocupado) / 2;

      no.filhos.forEach((filho, i) => {
        const saida = esquerda + 2 + Math.min(i, no.chaves.length) * CHAVE;
        alvos.set(`linha${filho.id}`, {
          tipo: 'linha',
          pos: [saida, topo + 44, xFilho + filho.largura / 2, topo + NIVEL],
        });
        visitar(filho, xFilho, nivel + 1);
        xFilho += filho.largura + VAO;
      });
    }

    const larguraTotal = medir(quadro.arvore);
    const larguraSvg = Math.max(larguraTotal + 32, area.clientWidth);
    visitar(quadro.arvore, (larguraSvg - larguraTotal) / 2, 0);

    svg.setAttribute('width', larguraSvg);
    svg.setAttribute('height', altura * NIVEL + 110);
    return alvos;
  }

  function criarElemento({ tipo, valor }) {
    const el = document.createElementNS(SVG, tipo === 'linha' ? 'path' : 'g');
    if (tipo === 'no') {
      el.innerHTML = '<rect height="44"/>';
    }
    if (tipo === 'chave') {
      el.innerHTML = `<rect x="2" y="2" width="36" height="36"/><text x="20" y="26">${valor}</text>`;
      el.dataset.valor = valor;
      el.setAttribute('tabindex', 0);
      el.setAttribute('role', 'button');
      el.setAttribute('aria-label', `Remover ${valor}`);
    }
    camadas[tipo].append(el);
    return el;
  }

  // De onde um elemento novo começa a se mover.
  function posicaoInicial(id, alvo) {
    if (alvo.tipo === 'chave') {
      const original = id.startsWith('copia') && itens.get(`chave${alvo.valor}`);
      if (original) return { pos: [...original.pos], opacidade: 1 };
      return { pos: [alvo.pos[0], -40], opacidade: 0 };
    }
    if (alvo.tipo === 'no') {
      const chave = itens.get(`chave${alvo.primeira}`);
      if (chave) return { pos: [chave.pos[0] - 2, chave.pos[1] - 2, 44], opacidade: 0 };
    }
    return { pos: [...alvo.pos], opacidade: 0 };
  }

  function pintar({ tipo, el, pos, opacidade }) {
    el.style.opacity = opacidade;
    if (tipo === 'linha') {
      const [x1, y1, x2, y2] = pos;
      el.setAttribute('d', `M${x1} ${y1}L${x2} ${y2}`);
      return;
    }
    el.setAttribute('transform', `translate(${pos[0]} ${pos[1]})`);
    if (tipo === 'no') el.firstChild.setAttribute('width', pos[2]);
  }

  function prepararMovimentos(alvos, semDestaque) {
    const movimentos = [];

    for (const [id, alvo] of alvos) {
      let item = itens.get(id);
      const novo = !item;
      if (novo) {
        item = { tipo: alvo.tipo, el: criarElemento(alvo), ...posicaoInicial(id, alvo) };
        itens.set(id, item);
      }
      if (alvo.tipo === 'no') item.el.setAttribute('class', alvo.classe);
      if (alvo.tipo === 'chave') {
        const mudouDeNivel = Math.abs(item.pos[1] - alvo.pos[1]) > 20;
        const destacar = !semDestaque && (novo || mudouDeNivel);
        item.el.setAttribute('class', destacar ? 'key mv' : 'key');
      }
      movimentos.push({
        id,
        item,
        de: [...item.pos],
        para: alvo.pos,
        opacidade: [item.opacidade, 1],
      });
    }

    // O que não existe mais some; chaves apagadas caem.
    for (const [id, item] of itens) {
      if (alvos.has(id)) continue;
      const para = [...item.pos];
      if (item.tipo === 'chave') {
        para[1] += 70;
        item.el.setAttribute('class', 'key out');
      }
      movimentos.push({
        id,
        item,
        de: [...item.pos],
        para,
        opacidade: [item.opacidade, 0],
        sair: true,
      });
    }
    return movimentos;
  }

  function animar(movimentos, duracao) {
    cancelAnimationFrame(animacao);
    const inicio = performance.now();

    function passo(agora) {
      const t = duracao ? Math.min(1, Math.max(0, (agora - inicio) / duracao)) : 1;
      const suave = t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
      const entre = (a, b) => a + (b - a) * suave;

      for (const { id, item, de, para, opacidade, sair } of movimentos) {
        item.pos = de.map((valor, i) => entre(valor, para[i]));
        item.opacidade = entre(...opacidade);
        pintar(item);
        if (t === 1 && sair) {
          item.el.remove();
          itens.delete(id);
        }
      }
      if (t < 1) animacao = requestAnimationFrame(passo);
    }
    passo(inicio);
  }

  // Mantém o nó destacado visível em árvores largas.
  function centralizar(alvos, quadro, suave) {
    const alvo = alvos.get(`no${quadro.destaques[0]}`);
    if (!alvo) return;
    const [x, , largura] = alvo.pos;
    area.scrollTo({
      left: x + largura / 2 - area.clientWidth / 2,
      behavior: suave ? 'smooth' : 'auto',
    });
  }

  function desenhar(quadro, duracao, semDestaque) {
    const alvos = posicionar(quadro);
    animar(prepararMovimentos(alvos, semDestaque), duracao);
    centralizar(alvos, quadro, duracao > 0);
  }

  return { desenhar };
})();
