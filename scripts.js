// Função para alternar as telas de autenticação
function trocarTela(id) {
  // Oculta todas as telas
  document.querySelectorAll(".auth-box").forEach(box => box.classList.remove("active"));
  
  // Exibe a tela desejada
  const tela = document.getElementById(id);
  if (tela) {
    tela.classList.add("active");
  }
}

// Validações
function validarEmail(email) {
  // Regex para formato de e-mail básico
  return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
}

function validarSenha(s) {
  // Mínimo de 8 caracteres, pelo menos 1 letra maiúscula e 1 número.
  return /^(?=.*[A-Z])(?=.*\d).{8,}$/.test(s);
}

// Função auxiliar para exibir mensagens no DOM
function exibirMensagem(elementoId, tipo, mensagem) {
  const el = document.getElementById(elementoId);
  if (el) {
    el.innerHTML = ""; // Limpa mensagens anteriores
    if (mensagem) {
      // Cria a nova mensagem com a classe de estilo apropriada
      el.innerHTML = `<div class="auth-${tipo}">${mensagem}</div>`;
    }
  }
}


// --- 1. LOGIN ---
function fazerLogin() {
  const emailInput = document.getElementById('loginEmail');
  const senhaInput = document.getElementById('loginSenha');

  // Limpa a mensagem anterior
  exibirMensagem('msgLogin', 'success', ''); 

  if (!emailInput.value || !senhaInput.value) {
    exibirMensagem('msgLogin', 'error', 'Preencha seu e-mail e senha.');
    return;
  }

  if (!validarEmail(emailInput.value)) {
    exibirMensagem('msgLogin', 'error', 'E-mail inválido. Verifique o formato.');
    return;
  }
  
  // Lógica de login fictícia (Simulação de sucesso)
  exibirMensagem('msgLogin', 'success', 'Login bem-sucedido! Redirecionando...');
  
  // Simulação de redirecionamento (em vez de alert)
  setTimeout(() => {
    // Você deve substituir isso pelo seu código real de redirecionamento ou autenticação
    console.log("Simulação de login: Usuário autenticado.");
    // window.location.href = "/dashboard.html"; 
  }, 1500);
}

// --- 2. REGISTRO ---
function registrarUsuario() {
  const nomeInput = document.getElementById('regNome');
  const emailInput = document.getElementById('regEmail');
  const senhaInput = document.getElementById('regSenha');

  exibirMensagem('msgRegister', 'success', ''); // Limpa

  if (!nomeInput.value || !emailInput.value || !senhaInput.value) {
    exibirMensagem('msgRegister', 'error', 'Preencha todos os campos obrigatórios.');
    return;
  }

  if (!validarEmail(emailInput.value)) {
    exibirMensagem('msgRegister', 'error', 'E-mail inválido. Verifique o formato.');
    return;
  }

  if (!validarSenha(senhaInput.value)) {
    exibirMensagem('msgRegister', 'error', 'A senha deve ter no mínimo 8 caracteres, 1 número e 1 letra maiúscula.');
    return;
  }

  // Lógica de registro fictícia (Simulação de sucesso)
  exibirMensagem('msgRegister', 'success', 'Cadastro realizado! Você já pode fazer login.');
  
  // Redireciona para o login após um tempo
  setTimeout(() => {
    trocarTela('tela-login');
  }, 2000);
}

// --- 3. RECUPERAÇÃO DE SENHA ---
function recuperarSenha() {
  const emailInput = document.getElementById('recEmail');

  exibirMensagem('msgRec', 'success', ''); // Limpa

  if (!emailInput.value) {
    exibirMensagem('msgRec', 'error', 'Digite seu e-mail para continuar.');
    return;
  }

  if (!validarEmail(emailInput.value)) {
    exibirMensagem('msgRec', 'error', 'E-mail inválido. Verifique o formato.');
    return;
  }

  // Lógica de recuperação fictícia (Simulação de sucesso)
  exibirMensagem('msgRec', 'success', `Link de recuperação enviado com sucesso para ${emailInput.value}!`);
  
  // Redireciona para o login após um tempo
  setTimeout(() => {
    trocarTela("tela-login");
  }, 3000);
}