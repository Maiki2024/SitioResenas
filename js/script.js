document.getElementById('buscar').addEventListener('input', function(e) {
    const filtro = e.target.value.toLowerCase();
    const tarjetas = document.querySelectorAll('#lista-peliculas .card');
    tarjetas.forEach(card => {
        const titulo = card.querySelector('.card-title').textContent.toLowerCase();
        card.parentElement.style.display = titulo.includes(filtro) ? '' : 'none';
    });
});
