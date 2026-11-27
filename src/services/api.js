const API_BASE_URL = 'http://localhost:8080/api/points';

async function tratarResposta(resposta) {
  if (!resposta.ok) {
    
    let mensagemErro = `Erro na requisição (Status: ${resposta.status})`;
    try {
      const dadosErro = await resposta.json();
      if (dadosErro && dadosErro.message) {
        mensagemErro = dadosErro.message;
      }
    } catch {

    }
    throw new Error(mensagemErro);
  }

  if (resposta.status === 204) {
    return null;
  }

  return resposta.json();
}

export async function listarPontos() {
  const resposta = await fetch(API_BASE_URL);
  return tratarResposta(resposta);
}

export async function buscarPonto(id) {
  const resposta = await fetch(`${API_BASE_URL}/${id}`);
  return tratarResposta(resposta);
}

export async function criarPonto(dadosPonto) {
  const resposta = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: dadosPonto.name,
      description: dadosPonto.description || '',
      latitude: Number(dadosPonto.latitude),
      longitude: Number(dadosPonto.longitude),
    }),
  });
  return tratarResposta(resposta);
}

export async function atualizarPonto(id, dadosPonto) {
  const resposta = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      name: dadosPonto.name,
      description: dadosPonto.description || '',
      latitude: Number(dadosPonto.latitude),
      longitude: Number(dadosPonto.longitude),
    }),
  });
  return tratarResposta(resposta);
}

export async function excluirPonto(id) {
  const resposta = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
  });
  return tratarResposta(resposta);
}