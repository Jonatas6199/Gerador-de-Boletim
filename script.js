document.addEventListener("DOMContentLoaded", function () {

    montarTabela();
});

function calcularMedia(event) {
    event.preventDefault(); //Previne o comportamento padrão do formulário

    //Criei uma lista com os caracteres que eu NÃO QUERO SOZINHOS no meu sistema
    const caracteresEspeciais = ["!", "@", "#", "$", "%", "¨", "&", "*", "(", ")", "-", "_", "=", "+", "§", "~", "^", "\'", "\"", "\\", "|", ",", "<", ">", ".", ";", ":", "/", "?", "°", "{", "}", "ª"];

    //Variáveis
    const nome = document.getElementById("nome").value;
    const nota1 = document.getElementById("nota1").valueAsNumber;
    const nota2 = document.getElementById("nota2").valueAsNumber;
    const nota3 = document.getElementById("nota3").valueAsNumber;

    //Validações
    if (nome.trim().length < 3) {
        showAlert("Nome deve ter ao menos 3 caracteres!", "Erro", "error");
        return;
    }

    //Verifico se dentro da minha string de nome eu tenho algum caracter da minha lista de caracteres especiais
    const contemCaracterEspecial = caracteresEspeciais.some(caracter => nome.includes(caracter));
    if (contemCaracterEspecial) {
        showAlert("Nome contém caracteres especiais!", "Erro", "error");
        return;
    }

    let contemNumero = new RegExp("\\d").test(nome);
    if (contemNumero) {
        showAlert("Nome contém número(s)!", "Erro", "error");
        return;
    }

    if (nota1 < 0 || nota1 > 10 ||
        nota2 < 0 || nota2 > 10 ||
        nota3 < 0 || nota3 > 10) {
        showAlert("As notas devem ser números entre 0 e 10", "Erro", "error");
        return;
    }

    const media = (nota1 + nota2 + nota3) / 3;

    let mensagem = ""; //Mensagem que quero exibir para o aluno
    let titulo = ""; //Titulo da Mensagem
    let className = ""; //Classe do css, success ou error
    let mediaArredondada = 0;

    if (Number.isInteger(media))//Verifica se a média calculada é um número inteiro ou decimal
        mediaArredondada = media.toFixed(0); //Vou tirar as casas decimais se for inteiro
    else
        mediaArredondada = media.toFixed(1); //Arredonda para cima em uma casa decimal

    if (mediaArredondada < 4) {
        mensagem = `Não pode fazer recuperação! <br><br> <strong>Média: ${mediaArredondada}</strong>`;
        titulo = "REPROVADO";
        className = "error";
    }
    else if (mediaArredondada >= 4 && mediaArredondada < 6) {
        mensagem = `Pode fazer recuperação! <br><br> <strong>Média: ${mediaArredondada}</strong>`;
        titulo = "REPROVADO";
        className = "error";
    }
    else {
        mensagem = `Boas Férias! <br><br> <strong>Média: ${mediaArredondada}</strong>`;
        titulo = "APROVADO";
        className = "success";
    }

    salvarDados(nome, nota1, nota2, nota3, mediaArredondada, titulo);
    showAlert(mensagem, titulo, className);
    document.getElementById("form-boletim").reset();
    montarTabela();
}


function calcularMediaSemFrescura(event) {
    event.preventDefault(); //Previne o comportamento padrão do formulário

    //Criei uma lista com os caracteres que eu NÃO QUERO SOZINHOS no meu sistema
    const caracteresEspeciais = ["!", "@", "#", "$", "%", "¨", "&", "*", "(", ")", "-", "_", "=", "+", "§", "~", "^", "\'", "\"", "\\", "|", ",", "<", ">", ".", ";", ":", "/", "?", "°", "{", "}", "ª"];

    //Variáveis
    const nome = document.getElementById("nome").value;
    const nota1 = document.getElementById("nota1").valueAsNumber;
    const nota2 = document.getElementById("nota2").valueAsNumber;
    const nota3 = document.getElementById("nota3").valueAsNumber;

    //Validações
    if (nome.trim().length < 3) {
        alert("Nome deve ter ao menos 3 caracteres!");
        return;
    }

    //Verifico se dentro da minha string de nome eu tenho algum caracter da minha lista de caracteres especiais
    const contemCaracterEspecial = caracteresEspeciais.some(caracter => nome.includes(caracter));
    if (contemCaracterEspecial) {
        alert("Nome contém caracteres especiais!");
        return;
    }

    let contemNumero = new RegExp("\\d").test(nome);
    if (contemNumero) {
        alert("Nome contém número(s)!");
        return;
    }

    if (nota1 < 0 || nota1 > 10 ||
        nota2 < 0 || nota2 > 10 ||
        nota3 < 0 || nota3 > 10) {
        alert("As notas devem ser números entre 0 e 10");
        return;
    }

    const media = (nota1 + nota2 + nota3) / 3;

    if (media < 4) {
        alert("REPROVADO! Não pode fazer recuperação! Media: " + media)
    }
    else if (media >= 4 && media < 6) {
        alert("REPROVADO! Pode fazer recuperação! Media: " + media)
    }
    else {
       alert("APROVADO! Boas Férias Media: " + media)
    }
    let titulo = media >= 6 ? "APROVADO" : "REPROVADO";
    salvarDados(nome, nota1, nota2, nota3, media.toFixed(1), titulo);
    document.getElementById("form-boletim").reset();
    montarTabela();
}

function showAlert(message, title, classname) {
    const titulo = document.getElementById("tituloModal");
    titulo.textContent = title;
    const mensagemModal = document.getElementById("mensagemModal");
    mensagemModal.innerHTML = message;
    const overlay = document.getElementById("overlay");
    overlay.style.display = "flex";
    const btnOk = document.getElementById("btnOK");
    btnOk.classList.add(classname);

    if (classname == "success") {
        btnOk.classList.remove("error");
    }
    else if (classname == "error") {
        btnOk.classList.remove("success");
    }
}

function closeModal() {
    const overlay = document.getElementById("overlay");
    overlay.style.display = "none";
}

function salvarDados(nome, nota1, nota2, nota3, media, status) {

    const registro = {
        nome: nome,
        nota1: nota1,
        nota2: nota2,
        nota3: nota3,
        media: media,
        status: status
    };

    let registros = JSON.parse(localStorage.getItem("registros")) || [];

    registros.push(registro);

    localStorage.setItem("registros", JSON.stringify(registros))
}

function montarTabela() {
    const tabela = document.getElementById("body-tabela-medias");

    let registros = JSON.parse(localStorage.getItem("registros")) || [];

    if (registros.length == 0) {
        tabela.innerHTML = "<tr> <td style='text-align: center;' colspan='6'>Não há registros.</td> </tr>";
    }
    else {
        tabela.innerHTML = registros.map(registro => {

            return `<tr> 
                        <td>${registro.nome}</td> 
                        <td>${registro.nota1}</td>
                        <td>${registro.nota2}</td>
                        <td>${registro.nota3}</td>
                        <td>${registro.media}</td>
                         <td style="color: ${registro.status === 'APROVADO' ? 'green' : 'red'}">
                            ${registro.status}
                        </td>
                    </tr>`;
        }).join("");
    }
}