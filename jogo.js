const tabuleiro = document.querySelector('.tabuleiro');

const btn = document.getElementById('embaralhar');

btn.addEventListener('click', () => {

const cartas = Array.from(tabuleiro.children);

const embaralhadas = cartas

.map(c => ({ sort: Math.random(), value: c }))

.sort((a, b) => a.sort - b.sort)

.map(c => c.value);

embaralhadas.forEach(carta => tabuleiro.appendChild(carta));

});
