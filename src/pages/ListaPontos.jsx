import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listarPontos, excluirPonto } from '../services/api.js';
import FiltroPontos from '../components/FiltroPontos.jsx';
import TabelaPontos from '../components/TabelaPontos.jsx';
import Botao from '../components/Botao.jsx';
import Mensagem from '../components/Mensagem.jsx';

export default function ListaPontos() {

  const [pontos, setPontos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');
  const [busca, setBusca] = useState('');

  const navigate = useNavigate();

  async function carregar() {
    try {
      setCarregando(true);
      setErro('');
      const dados = await listarPontos();
      setPontos(dados);
    } catch (e) {
      setErro('Não foi possível carregar os pontos. A API está rodando? (' + e.message + ')');
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  async function handleExcluir(id, name) {
    if (!confirm(`Excluir "${name}"?`)) return;
    try {
      await excluirPonto(id);
      setPontos((atuais) => atuais.filter((p) => p.id !== id));
    } catch (e) {
      alert('Erro ao excluir: ' + e.message);
    }
  }

  const pontosFiltrados = pontos.filter((p) => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return true;
    return (
      String(p.id).toLowerCase().includes(termo) ||
      (p.name || '').toLowerCase().includes(termo) ||
      (p.description || '').toLowerCase().includes(termo)
    );
  });

  return (
    <section>
      <div className="topo">
        <h1>Pontos</h1>
        <Botao variante="primario" aoClicar={() => navigate('/pontos/novo')}>+ Novo ponto</Botao>
      </div>

      <FiltroPontos termo={busca} aoMudarTermo={setBusca} />

      {carregando && <Mensagem tipo="info" texto="Carregando..." />}
      {erro && <Mensagem tipo="erro" texto={erro} />}
      {!carregando && !erro && pontosFiltrados.length === 0 && (
        <Mensagem tipo="info" texto="Nenhum ponto encontrado." />
      )}

      {!carregando && !erro && pontosFiltrados.length > 0 && (
        <TabelaPontos pontos={pontosFiltrados} aoExcluir={handleExcluir} />
      )}
    </section>
  );
}