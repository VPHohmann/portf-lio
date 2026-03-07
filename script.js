document.addEventListener('DOMContentLoaded', function() {
    // Abrir qualquer modal
    document.querySelectorAll('.abrir-modal').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            
            if (modal) {
                modal.showModal();
            }
        });
    });
    
    // Fechar qualquer modal
    document.querySelectorAll('.fechar-modal').forEach(botao => {
        botao.addEventListener('click', function() {
            const modal = this.closest('dialog');
            if (modal) {
                modal.close();
            }
        });
    });
    
    // Fechar modal ao clicar fora (opcional)
    document.querySelectorAll('dialog').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.close();
            }
        });
    });
});

// Função para abrir/fechar modais
document.addEventListener('DOMContentLoaded', function() {
    // Seleciona todos os botões que abrem modais
    const botoesAbrir = document.querySelectorAll('.abrir-modal');
    
    botoesAbrir.forEach(botao => {
        botao.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = this.getAttribute('data-modal');
            const modal = document.getElementById(modalId);
            if (modal) {
                modal.showModal();
            }
        });
    });

    // Fecha modal com botão fechar
    const botoesFechar = document.querySelectorAll('.fechar-modal');
    botoesFechar.forEach(botao => {
        botao.addEventListener('click', function() {
            const modal = this.closest('dialog');
            if (modal) {
                modal.close();
            }
        });
    });

    // Fecha modal clicando fora dele
    const modals = document.querySelectorAll('dialog');
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.close();
            }
        });
    });

    // Funcionalidade de copiar
    const botoesCopiar = document.querySelectorAll('.btn-copiar');
    
    botoesCopiar.forEach(botao => {
        botao.addEventListener('click', async function() {
            const textoParaCopiar = this.getAttribute('data-copiar');
            
            try {
                await navigator.clipboard.writeText(textoParaCopiar);
                
                // Feedback visual
                const textoOriginal = this.textContent;
                this.textContent = '✅ Copiado!';
                this.classList.add('copiado');
                
                // Volta ao normal após 2 segundos
                setTimeout(() => {
                    this.textContent = textoOriginal;
                    this.classList.remove('copiado');
                }, 2000);
                
            } catch (err) {
                console.error('Erro ao copiar:', err);
                alert('Não foi possível copiar o texto');
            }
        });
    });
});