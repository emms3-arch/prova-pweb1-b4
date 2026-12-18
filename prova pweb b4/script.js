const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const usuario = document.getElementById("usuario");
  const email = document.getElementById("email");
  const senha = document.getElementById("senha");
  const confirmacao = document.getElementById("confirmacao");
  const idade = document.getElementById("idade");
  const mensagem = document.getElementById("mensagem");

  usuario.classList.remove("erro");
  email.classList.remove("erro");
  senha.classList.remove("erro");
  confirmacao.classList.remove("erro");
  idade.classList.remove("erro");
  mensagem.textContent = "";
  mensagem.className = "erro-texto";

  if (usuario.value.length < 4 || usuario.value.length > 12 || usuario.value.split("").some(function (caractere) {
    return !((caractere >= "a" && caractere <= "z") ||
             (caractere >= "A" && caractere <= "Z") ||
             (caractere >= "0" && caractere <= "9"));
  })) {
    usuario.classList.add("erro");
    mensagem.textContent = "Use de 4 a 12 letras e numeros no usuario.";
    return;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    email.classList.add("erro");
    mensagem.textContent = "Digite um e-mail valido.";
    return;
  }

  let temLetra = false;
  let temNumero = false;

  for (let i = 0; i < senha.value.length; i++) {
    const caractere = senha.value[i];

    if ((caractere >= "a" && caractere <= "z") || (caractere >= "A" && caractere <= "Z")) {
      temLetra = true;
    }

    if (caractere >= "0" && caractere <= "9") {
      temNumero = true;
    }
  }

  if (senha.value.length < 8 || !temLetra || !temNumero) {
    senha.classList.add("erro");
    mensagem.textContent = "A senha precisa ter 8 caracteres, uma letra e um numero.";
    return;
  }

  if (senha.value !== confirmacao.value) {
    confirmacao.classList.add("erro");
    mensagem.textContent = "As senhas nao sao iguais.";
    return;
  }
  if (idade.value < 13 || idade.value > 120) {
   idade.classList.add("erro");
   mensagem.textContent = "Digite uma idade valida (entre 13 e 120 anos).";
   return;
  }

  mensagem.textContent = "Cadastro realizado com sucesso!";
  mensagem.className = "sucesso";
});


