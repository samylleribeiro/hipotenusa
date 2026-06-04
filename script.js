// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let hipotenusaSalva = localStorage.getItem("ultimaHipotenusa");
if (hipotenusaSalva) {
    document.getElementById("resultado").innerHTML = hipotenusaSalva;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}

// Função para calcular a hipotenusa
function calcularHipotenusa() {
    // Pegar os dados em formato de texto (String) que o usuário digitou
    let cateto1 = document.getElementById("a").value.trim();
    let cateto2 = document.getElementById("b").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    // Converte para números reais para fazer as validações matemáticas
    let num1 = Number(cateto1);
    let num2 = Number(cateto2);

    // Conferir se os campos estão vazios,se são numeros,ou se são iguaia ou menores que zero (não faz sentido calcular a hipotenusa com catetos negativos ou zero)
    if (cateto1 === "" || isNaN(num1) || cateto2 === "" || isNaN(num2) || num1 <= 0 || num2 <= 0) { 
        // mensagém de erro para caso o usuário digitar um número negativo ou zero.
        if (cateto1 !== "" && cateto2 !== "" && (num1 <= 0 || num2 <= 0)) {
            resultado.innerHTML = "Os catetos devem ser números positivos maiores que zero ❌.";
        } else {
            resultado.innerHTML = "Por favor, insira os números para calcular a hipotenusa ❌.";
        }

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('a').focus(); 
        return; // Para o código aqui se houver erro
    }
    
    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    //Calcular a hopotenusa (Fórmula: hipotenusa = √(cateto1² + cateto2²))
    // Eleva os catetos ao quadrado, soma e depois tira a raiz quadrada
    //Math.sqrt() é a função de raiz quadrada, e o operador ** é para potência (eleva ao quadrado)
    let hipotenusa = Math.sqrt((num1 ** 2) + (num2 ** 2));
    // Arredonda para 2 casas decimais se for um numero com muitas casas,deixa como está se for um número inteiro
    let resultadoHipotenusa = parseFloat(hipotenusa.toFixed(2));
    // Exibir o resultado na tela
    resultado.innerHTML = `Cateto 1: <strong>${num1}</strong> <br> Cateto 2: <strong>${num2}</strong> <br> Hipotenusa: <strong>${resultadoHipotenusa}</strong> ✅`;

    // Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimaHipotenusa", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
}

// Função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("a").value = "";
   document.getElementById("b").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = "";
   resultado.style.color = "";
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimaHipotenusa");
   document.getElementById('a').focus();
   document.querySelector('.container-resultado').style.display = 'none'; // Esconde caixinha branca
}

// Função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. Liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // O botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo escuro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes(" devem ser positivos")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        }
    } else {
        botao.innerText = "🌙"; // O botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        // SE ESTIVER MOSTRANDO ERRO: Atualiza para as cores do erro no modo claro
        if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes(" devem ser positivos")) {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        }
    }
}