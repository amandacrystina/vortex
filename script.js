let tipoUsuario = "aluno";

function selectRole(tipo) {
  tipoUsuario = tipo;

  document.getElementById("alunoBtn").classList.remove("active");
  document.getElementById("profBtn").classList.remove("active");

  if (tipo === "aluno") {
    document.getElementById("alunoBtn").classList.add("active");
  } else {
    document.getElementById("profBtn").classList.add("active");
  }
}

function login(event) {
  event.preventDefault();

  let email = document.getElementById("email").value.trim();
  let senha = document.getElementById("senha").value;
  let mensagem = document.getElementById("mensagem");

  // 1. Validação de campos vazios
  if (email === "" || senha === "") {
    mensagem.style.color = "red";
    mensagem.textContent = "Preencha todos os campos!";
    return;
  }

  // 2. CREDENCIAIS DO ADMINISTRADOR
  const ADMIN_EMAIL = "admin@vortex.com";
  const ADMIN_SENHA = "123";

  if (email === ADMIN_EMAIL && senha === ADMIN_SENHA) {
    mensagem.style.color = "#00e5a0"; // Verde neon do seu root corporativo
    mensagem.textContent = "Acesso Administrativo detectado! Redirecionando...";

    setTimeout(() => {
      window.location.href = "admin.html";
    }, 1500);
    
    return;
  }

  // 3. FLUXO NORMAL (Alunos e Professores)
  mensagem.style.color = "lightgreen";
  mensagem.textContent = `Login como ${tipoUsuario} realizado! Redirecionando...`;

  setTimeout(() => {
    if (tipoUsuario === "aluno") {
      window.location.href = "home.html";
    } else {
      window.location.href = "prof-aulas.html";
    }
  }, 2000);
}