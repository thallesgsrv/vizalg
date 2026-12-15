// Tema claro/escuro. Usa a mesma chave da Big-O-Library ("color-theme"),
// então quem já escolheu um tema lá vê o mesmo aqui.
(function () {
  const raiz = document.documentElement;

  function lido() {
    try {
      return localStorage.getItem('color-theme');
    } catch (e) {
      return null;
    }
  }

  function aplicar(tema) {
    raiz.classList.toggle('dark', tema === 'dark');
  }

  const sistema = matchMedia('(prefers-color-scheme: dark)');
  aplicar(lido() || (sistema.matches ? 'dark' : 'light'));

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('tema').addEventListener('click', () => {
      const novo = raiz.classList.contains('dark') ? 'light' : 'dark';
      aplicar(novo);
      try {
        localStorage.setItem('color-theme', novo);
      } catch (e) {}
    });
  });
})();
