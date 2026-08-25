function atualizarRelogio() {
    const agora = new Date();

    // Obtém horas, minutos e segundos com dois dígitos (adicionando zero à esquerda se necessário)
    const horas = String(agora.getHours()).padStart(2, '0');
    const minutos = String(agora.getMinutes()).padStart(2, '0');
    const segundos = String(agora.getSeconds()).padStart(2, '0');

    // Atualiza o texto dos elementos HTML
    document.getElementById('horas').textContent = horas;
    document.getElementById('minutos').textContent = minutos;
    document.getElementById('segundos').textContent = segundos;
}

// Executa a função a cada 1000 milissegundos (1 segundo)
setInterval(atualizarRelogio, 1000);

// Chama a função imediatamente para não esperar 1 segundo antes de mostrar a hora inicial
atualizarRelogio();