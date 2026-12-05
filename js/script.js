const inputCep = document.getElementById('cep');
const inputCidade = document.getElementById('cidade');
const inputUf = document.getElementById('uf');
const erroCep = document.getElementById('erro-cep');

function limparErro(id) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = '';
    el.classList.remove('erro-ativo');
  }
  const input = document.getElementById(id.replace('erro-', ''));
  if (input) {
    input.classList.remove('invalido');
  }
}

function mostrarErro(id, mensagem) {
  const el = document.getElementById(id);
  if (el) {
    el.textContent = mensagem;
    el.classList.add('erro-ativo');
  }
  const input = document.getElementById(id.replace('erro-', ''));
  if (input) {
    input.classList.add('invalido');
  }
}

function apenasNumeros(texto) {
  return texto.replace(/\D/g, '');
}

function validarEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

inputCep.addEventListener('blur', async () => {
  limparErro('erro-cep');

  const cep = apenasNumeros(inputCep.value);

  if (cep.length !== 8) {
    mostrarErro('erro-cep', 'Informe um CEP válido com 8 dígitos.');
    return;
  }

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error('Não foi possível consultar o CEP.');
    }

    const dados = await resposta.json();

    if (dados.erro) {
      mostrarErro('erro-cep', 'CEP não encontrado.');
      return;
    }

    inputCidade.value = dados.localidade;
    inputUf.value = dados.uf;
  } catch (erro) {
    mostrarErro('erro-cep', 'Erro ao consultar o CEP. Tente novamente.');
  }
});

['nome', 'email', 'cep', 'cidade', 'uf', 'mensagem'].forEach(campo => {
  const input = document.getElementById(campo);
  input.addEventListener('blur', () => {
    limparErro(`erro-${campo}`);
    const valor = input.value.trim();

    if (!valor) {
      mostrarErro(`erro-${campo}`, 'Este campo é obrigatório.');
      return;
    }

    if (campo === 'email' && !validarEmail(valor)) {
      mostrarErro('erro-email', 'Informe um e-mail válido.');
    }
  });
});

const form = document.getElementById('form-contato');
const mensagemSucesso = document.getElementById('mensagem-sucesso');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  let valido = true;

  ['nome', 'email', 'cep', 'cidade', 'uf', 'mensagem'].forEach(campo => {
    limparErro(`erro-${campo}`);
    const input = document.getElementById(campo);
    const valor = input.value.trim();

    if (!valor) {
      mostrarErro(`erro-${campo}`, 'Este campo é obrigatório.');
      valido = false;
    } else if (campo === 'email' && !validarEmail(valor)) {
      mostrarErro('erro-email', 'Informe um e-mail válido.');
      valido = false;
    }
  });

  const cep = apenasNumeros(document.getElementById('cep').value);
  if (cep.length !== 8) {
    mostrarErro('erro-cep', 'Informe um CEP válido com 8 dígitos.');
    valido = false;
  }

  if (!valido) {
    return;
  }

  mensagemSucesso.textContent =
    'Obrigado! Sua mensagem foi enviada com sucesso. Entraremos em contato em breve.';
  mensagemSucesso.classList.add('sucesso-ativo');

  form.reset();

  setTimeout(() => {
    mensagemSucesso.textContent = '';
    mensagemSucesso.classList.remove('sucesso-ativo');
  }, 5000);
});

let ultimoScroll = window.scrollY;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  const scrollAtual = window.scrollY;

  if (scrollAtual > ultimoScroll && scrollAtual > 60) {
    header.style.transform = 'translateY(-100%)';
  } else {
    header.style.transform = 'translateY(0)';
  }

  ultimoScroll = scrollAtual;
});

function toggleMenu() {
  const x = document.getElementById("myLinks");
  if (x.style.display === "block") {
    x.style.display = "none";
  } else {
    x.style.display = "block";
  }
}
