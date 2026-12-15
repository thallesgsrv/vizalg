// Base das visualizações feitas de caixas e linhas: desenho, animação e controles.
// Cada estrutura informa como se desenha e quais operações oferece.
const Estrutura = (() => {
  const SVG = 'http://www.w3.org/2000/svg';
  const porId = (id) => document.getElementById(id);
  let proximoId = 1;

  // Um valor guardado na estrutura. O id permite animar o mesmo item entre quadros.
  const item = (valor) => ({ id: proximoId++, valor });

  function iniciar({ desenhar, operacoes, limpar }) {
    const area = porId('view');
    const svg = area.appendChild(document.createElementNS(SVG, 'svg'));
    const linhas = svg.appendChild(document.createElementNS(SVG, 'g'));
    const caixas = svg.appendChild(document.createElementNS(SVG, 'g'));
    const naTela = new Map();
    let quadros = [];
    let animacao = 0;

    function criar(no) {
      const g = caixas.appendChild(document.createElementNS(SVG, 'g'));
      g.innerHTML =
        '<rect width="48" height="40"/><text x="24" y="25"></text><text class="nota" x="24" y="56"></text>';
      return { g, x: no.x, y: no.y - 40 };
    }

    function pintar({ nos, ligacoes, setas }, duracao) {
      cancelAnimationFrame(animacao);
      const vivos = new Set(nos.map((no) => no.id));
      for (const [id, atual] of naTela) {
        if (vivos.has(id)) continue;
        atual.g.remove();
        naTela.delete(id);
      }
      const movimentos = nos.map((no) => {
        if (!naTela.has(no.id)) naTela.set(no.id, criar(no));
        const atual = naTela.get(no.id);
        atual.g.setAttribute(
          'class',
          `key ${no.classe || ''}${no.destaque ? ' mv' : ''}${no.vazio ? ' vazio' : ''}`,
        );
        const [, texto, nota] = atual.g.children;
        texto.textContent = no.texto;
        nota.textContent = no.nota;
        return { atual, de: [atual.x, atual.y], para: [no.x, no.y] };
      });

      svg.setAttribute('width', Math.max(area.clientWidth, ...nos.map((no) => no.x + 72)));
      svg.setAttribute('height', Math.max(320, ...nos.map((no) => no.y + 80)));

      const inicio = performance.now();
      (function passo(agora) {
        const t = duracao ? Math.min(1, Math.max(0, (agora - inicio) / duracao)) : 1;
        for (const { atual, de, para } of movimentos) {
          atual.x = de[0] + (para[0] - de[0]) * t;
          atual.y = de[1] + (para[1] - de[1]) * t;
          atual.g.setAttribute('transform', `translate(${atual.x} ${atual.y})`);
        }
        linhas.innerHTML = ligacoes
          .map(([a, b]) => [naTela.get(a), naTela.get(b)])
          .map(([a, b]) => {
            if (!setas) return `<path d="M${a.x + 24} ${a.y + 20}L${b.x + 24} ${b.y + 20}"/>`;
            // Nas listas, a seta sai da borda direita e chega na borda esquerda.
            const ponta = `M${b.x - 6} ${b.y + 15}L${b.x} ${b.y + 20}L${b.x - 6} ${b.y + 25}`;
            return `<path d="M${a.x + 48} ${a.y + 20}L${b.x} ${b.y + 20}${ponta}"/>`;
          })
          .join('');
        if (t < 1) animacao = requestAnimationFrame(passo);
      })(inicio);
    }

    const player = Vizalg.player(pintar);

    // Registra o estado atual como um quadro da animação.
    function passo(msg, ...destaques) {
      const { nos, ligacoes = [], setas } = desenhar();
      for (const no of nos) no.destaque = destaques.includes(no.id);
      quadros.push({ msg, nos, ligacoes, setas });
    }

    function executar(acao, valores) {
      quadros = [];
      valores.forEach((valor) => acao(valor, passo));
      player.load(quadros);
    }

    function lerValores() {
      const partes = porId('in')
        .value.split(/[\s,;]+/)
        .filter(Boolean);
      const validos = partes.every((p) => /^\d{1,4}$/.test(p));
      if (!partes.length || partes.length > 30 || !validos) {
        player.warn('Digite de 1 a 30 inteiros entre 0 e 9999.');
        return [];
      }
      porId('in').value = '';
      return partes.map(Number);
    }

    for (const { nome, acao, semValor, lista } of operacoes) {
      const botao = document.createElement('button');
      botao.textContent = nome;
      botao.type = 'button';
      botao.addEventListener('click', () => {
        const valores = semValor ? [null] : lerValores();
        if (valores.length) executar(acao, lista ? [valores] : valores);
      });
      porId('ops').append(botao);
    }

    function reiniciar() {
      limpar();
      quadros = [];
      passo('Estrutura vazia.');
      player.load(quadros);
    }
    porId('clr').addEventListener('click', reiniciar);
    reiniciar();
  }

  return { iniciar, item };
})();
