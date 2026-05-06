// =============================================================
// SCRIPT.JS — Portfólio de Lucas Cassol dos Santos
// Funcionalidades:
//   1. Validação completa do formulário de contato
//   2. Modal de confirmação de envio
//   3. Toggle de tema claro/escuro
//   4. Menu hamburguer (mobile)
//   5. Reveal de seções ao rolar a página
// =============================================================


// =============================================================
// 1. VALIDAÇÃO DO FORMULÁRIO DE CONTATO
//    Verifica se todos os campos estão preenchidos e se o
//    e-mail possui formato válido antes de "enviar" o formulário.
// =============================================================

// Aguarda o DOM estar completamente carregado antes de executar
document.addEventListener('DOMContentLoaded', function () {

    // Referências aos elementos do formulário
    const form        = document.getElementById('formContato');
    const campoNome   = document.getElementById('nome');
    const campoEmail  = document.getElementById('email');
    const campoMsg    = document.getElementById('mensagem');

    // Referências às mensagens de erro
    const erroNome    = document.getElementById('erroNome');
    const erroEmail   = document.getElementById('erroEmail');
    const erroMsg     = document.getElementById('erroMensagem');

    // Modal de confirmação
    const modal         = document.getElementById('modal');
    const btnFecharModal = document.getElementById('btnFecharModal');

    // -------------------------------------------------------
    // Função auxiliar: exibe mensagem de erro em um campo
    // -------------------------------------------------------
    function mostrarErro(campo, spanErro, mensagem) {
        campo.classList.add('invalido');     // Borda vermelha via CSS
        spanErro.textContent = mensagem;     // Texto do erro
    }

    // -------------------------------------------------------
    // Função auxiliar: limpa o estado de erro de um campo
    // -------------------------------------------------------
    function limparErro(campo, spanErro) {
        campo.classList.remove('invalido');
        spanErro.textContent = '';
    }

    // -------------------------------------------------------
    // Validação de formato de e-mail com expressão regular
    // Aceita o padrão: usuario@dominio.com
    // -------------------------------------------------------
    function emailValido(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // -------------------------------------------------------
    // Remove o erro em tempo real quando o usuário começa
    // a digitar em um campo inválido (boa experiência de uso)
    // -------------------------------------------------------
    campoNome.addEventListener('input',  function () { limparErro(campoNome,  erroNome); });
    campoEmail.addEventListener('input', function () { limparErro(campoEmail, erroEmail); });
    campoMsg.addEventListener('input',   function () { limparErro(campoMsg,   erroMsg); });

    // -------------------------------------------------------
    // Evento de SUBMIT do formulário
    // Intercepta o envio padrão do HTML e executa a validação
    // -------------------------------------------------------
    form.addEventListener('submit', function (evento) {
        evento.preventDefault(); // Impede o recarregamento da página

        let formularioValido = true; // Controle de validade geral

        // --- Validação do campo Nome ---
        if (campoNome.value.trim() === '') {
            mostrarErro(campoNome, erroNome, 'Por favor, informe seu nome.');
            formularioValido = false;
        } else {
            limparErro(campoNome, erroNome);
        }

        // --- Validação do campo E-mail ---
        if (campoEmail.value.trim() === '') {
            mostrarErro(campoEmail, erroEmail, 'Por favor, informe seu e-mail.');
            formularioValido = false;
        } else if (!emailValido(campoEmail.value.trim())) {
            // Formato inválido (ex: sem @, sem domínio)
            mostrarErro(campoEmail, erroEmail, 'Informe um e-mail válido (ex: usuario@dominio.com).');
            formularioValido = false;
        } else {
            limparErro(campoEmail, erroEmail);
        }

        // --- Validação do campo Mensagem ---
        if (campoMsg.value.trim() === '') {
            mostrarErro(campoMsg, erroMsg, 'Por favor, escreva uma mensagem.');
            formularioValido = false;
        } else {
            limparErro(campoMsg, erroMsg);
        }

        // --- Se tudo válido: simula o envio ---
        if (formularioValido) {
            form.reset();               // Limpa todos os campos
            abrirModal();               // Exibe confirmação visual
        }
    });


    // =============================================================
    // 2. MODAL DE CONFIRMAÇÃO
    //    Exibido após o envio bem-sucedido do formulário
    // =============================================================

    function abrirModal() {
        modal.classList.add('ativo');      // Torna o modal visível
        modal.setAttribute('aria-hidden', 'false');
    }

    function fecharModal() {
        modal.classList.remove('ativo');   // Esconde o modal
        modal.setAttribute('aria-hidden', 'true');
    }

    // Fecha ao clicar no botão "Fechar"
    btnFecharModal.addEventListener('click', fecharModal);

    // Fecha ao clicar fora da caixa do modal (no overlay escuro)
    modal.addEventListener('click', function (e) {
        if (e.target === modal) fecharModal();
    });

    // Fecha ao pressionar a tecla Escape (acessibilidade)
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') fecharModal();
    });


    // =============================================================
    // 3. TOGGLE DE TEMA CLARO / ESCURO
    //    Alterna a classe 'tema-claro' no body.
    //    As cores são controladas por variáveis CSS em style.css.
    //    A preferência é salva no localStorage para persistir.
    // =============================================================

    const btnTema = document.getElementById('btnTema');

    // Verifica se o usuário já tinha uma preferência salva
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'claro') {
        document.body.classList.add('tema-claro');
        btnTema.textContent = '🌙'; // Ícone de lua (indicando que clicará para modo escuro)
    }

    btnTema.addEventListener('click', function () {
        document.body.classList.toggle('tema-claro'); // Alterna a classe

        const temaAtual = document.body.classList.contains('tema-claro');

        // Atualiza o ícone do botão conforme o tema ativo
        btnTema.textContent = temaAtual ? '🌙' : '☀';

        // Salva a preferência para a próxima visita
        localStorage.setItem('tema', temaAtual ? 'claro' : 'escuro');
    });


    // =============================================================
    // 4. MENU HAMBURGUER (MOBILE)
    //    Mostra/esconde o menu de navegação em telas pequenas.
    //    Controla a classe 'aberto' no <nav> e no botão.
    // =============================================================

    const btnMenu = document.getElementById('btnMenu');
    const nav     = document.getElementById('nav');

    btnMenu.addEventListener('click', function () {
        const estaAberto = nav.classList.toggle('aberto'); // Alterna a visibilidade

        // Atualiza o ícone: hamburguer (fechado) ou X (aberto)
        btnMenu.classList.toggle('aberto', estaAberto);

        // Atualiza atributo ARIA para acessibilidade
        btnMenu.setAttribute('aria-expanded', estaAberto ? 'true' : 'false');
    });

    // Fecha o menu ao clicar em qualquer link (navegação por âncora)
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            nav.classList.remove('aberto');
            btnMenu.classList.remove('aberto');
            btnMenu.setAttribute('aria-expanded', 'false');
        });
    });


    // =============================================================
    // 5. REVEAL DE SEÇÕES AO ROLAR A PÁGINA (INTERSECTION OBSERVER)
    //    Cada seção aparece com animação suave quando entra na tela.
    //    Usa a API IntersectionObserver (sem bibliotecas externas).
    // =============================================================

    // Configuração do observador
    const observer = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    // Elemento visível: aplica a animação de entrada
                    entry.target.style.opacity    = '1';
                    entry.target.style.transform  = 'translateY(0)';
                    observer.unobserve(entry.target); // Anima uma só vez
                }
            });
        },
        { threshold: 0.1 } // Dispara quando 10% do elemento estiver visível
    );

    // Aplica o estado inicial (invisível e deslocado para baixo)
    // e registra cada seção no observador
    document.querySelectorAll('.section').forEach(function (secao) {
        secao.style.opacity    = '0';
        secao.style.transform  = 'translateY(30px)';
        secao.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(secao);
    });

}); // Fim do DOMContentLoaded
