// Liga os controles da página à árvore e ao player.

const porId = (id) => document.getElementById(id);
const player = Vizalg.player(Desenho.desenhar);
let arvore;

function executar(operacao, valores) {
  arvore.quadros = [];
  valores.forEach((valor) => arvore[operacao](valor));
  player.load(arvore.quadros);
}

function lerChaves() {
  const partes = porId('in')
    .value.split(/[\s,;]+/)
    .filter(Boolean);
  const valida = (p) => /^-?\d+$/.test(p) && Number(p) >= -999 && Number(p) <= 9999;

  if (partes.length === 0 || partes.length > 60 || !partes.every(valida)) {
    player.warn('Digite de 1 a 60 inteiros entre -999 e 9999, separados por espaço ou vírgula.');
    return [];
  }
  porId('in').value = '';
  return partes.map(Number);
}

function aplicar(operacao) {
  const valores = lerChaves();
  if (valores.length) executar(operacao, valores);
}

function novaArvore(chaves, msg) {
  arvore = new ArvoreB(Number(porId('ord').value));
  chaves.forEach((valor) => arvore.inserir(valor));
  arvore.quadros = [];
  arvore.registrar(msg);
  player.load(arvore.quadros);
  porId('rules').textContent =
    `Ordem ${arvore.ordem}: cada nó tem no máximo ${arvore.maximo} chaves ` +
    `e, fora a raiz, no mínimo ${arvore.minimo}.`;
}

function removerClicada(evento) {
  const chave = evento.target.closest('.key');
  if (chave && player.atEnd()) executar('remover', [Number(chave.dataset.valor)]);
}

porId('form').addEventListener('submit', (evento) => {
  evento.preventDefault();
  aplicar('inserir');
});
porId('del').addEventListener('click', () => aplicar('remover'));
porId('find').addEventListener('click', () => aplicar('buscar'));
porId('clr').addEventListener('click', () => novaArvore([], 'Árvore vazia. Insira uma chave.'));
porId('ord').addEventListener('change', () => {
  novaArvore(
    arvore.chaves(),
    'Árvore remontada: as chaves foram reinseridas, então o formato não reflete o histórico.',
  );
});
porId('view').addEventListener('click', removerClicada);
porId('view').addEventListener('keydown', (evento) => {
  if (evento.key !== 'Enter' && evento.key !== ' ') return;
  evento.preventDefault();
  removerClicada(evento);
});

novaArvore([], 'Árvore vazia. Insira uma chave.');
