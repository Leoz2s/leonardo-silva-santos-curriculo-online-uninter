// Arquivo JavaScript para aplicar funcionalidades ao site

// Funcionalidade: Menu responsivo para dispositivos móveis
const menuButton = document.getElementById("menu-button");
const menu = document.getElementById("menu");
// Exibe ou oculta o menu para o usuário
menuButton.addEventListener("click", () => {
    // Remove ou adiciona a classe que define se o Menu vai ser exibido ou não
    menu.classList.toggle("show");
});

// Funcionalidade: Troca o tema de claro para escuro e vice-versa
const themeButton = document.getElementById("theme-button");
themeButton.addEventListener("click", () => {
    // Adiciona ou remove a classe que define o tema
    document.body.classList.toggle("dark");
    // Atualiza o texto do botão
    if(document.body.classList.contains("dark")){
        themeButton.textContent = "☀️ Tema Claro";
    }else{
        themeButton.textContent = "🌙 Tema Escuro";
    };
});

// Funcionalidade: Validar os campos do formulário e simulação de envio do mesmo
const formulario = document.getElementById("formulario");
formulario.addEventListener("submit", function(event){
    // Impedindo o comportamento padrão do elemento HTML, que no caso, impede o recarregamento da página
    event.preventDefault();

    // Coleta os valores dos campos do formulário
    // O método .trim() serve para eliminar espaços nos valores dos campos
    const nome = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    // Validação dos campos
    // Verifica campos vazios, caso haja algum campo vazio, envia uma mensagem de alerta e impede o envio do formulário
    if(nome === "" || email === "" || mensagem === ""){
        alert("Preencha todos os campos do formulário!");
        return;
    };
    /* Expressão regular (regex) para validar a estrutura do e-mail */
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    /* Verifica se o e-mail coletado do campo do formulário é compatível com o formato válido */
    if(regexEmail.test(email) === false) {
        alert("Digite um e-mail válido!");
        return;
    };

    // Simulação de envio do formulário
    // Mensagem de sucesso de envio
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos do formulário
    formulario.reset();
});