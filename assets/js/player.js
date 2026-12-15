// Player comum a todos os algoritmos.
//
//   const player = Vizalg.player(desenhar);
//   player.load(quadros);
//
// Cada quadro precisa de `msg`. A função `desenhar(quadro, duracao, pulou)`
// é responsável por mostrá-lo na tela.

const Vizalg = {
  player(desenhar) {
    const porId = (id) => document.getElementById(id);
    const reduzirMovimento = matchMedia('(prefers-reduced-motion: reduce)');
    const duracoes = [1300, 1000, 750, 500, 300];
    let quadros = [];
    let atual = 0;
    let espera = null;

    const duracao = () => (reduzirMovimento.matches ? 0 : duracoes[porId('spd').value - 1]);
    const noFim = () => atual === quadros.length - 1;

    function mostrar(pulou) {
      desenhar(quadros[atual], duracao(), pulou);
      porId('msg').textContent = quadros[atual].msg;
      porId('count').textContent = `${atual + 1} / ${quadros.length}`;
      porId('prev').disabled = atual === 0;
      for (const id of ['play', 'next', 'end']) porId(id).disabled = noFim();
    }

    function parar() {
      clearTimeout(espera);
      espera = null;
      porId('play').textContent = 'Reproduzir';
    }

    function agendar() {
      espera = setTimeout(() => {
        atual++;
        mostrar();
        if (noFim()) parar();
        else agendar();
      }, duracao() + 700);
    }

    function reproduzir() {
      parar();
      if (noFim()) return;
      porId('play').textContent = 'Pausar';
      agendar();
    }

    function irPara(indice, pulou) {
      parar();
      atual = indice;
      mostrar(pulou);
    }

    porId('prev').addEventListener('click', () => irPara(atual - 1));
    porId('next').addEventListener('click', () => irPara(atual + 1));
    porId('end').addEventListener('click', () => irPara(quadros.length - 1, true));
    porId('play').addEventListener('click', () => (espera ? parar() : reproduzir()));

    return {
      load(novos) {
        quadros = novos;
        irPara(0);
        reproduzir();
      },
      warn(texto) {
        parar();
        porId('msg').textContent = texto;
      },
      atEnd: noFim,
    };
  },
};
