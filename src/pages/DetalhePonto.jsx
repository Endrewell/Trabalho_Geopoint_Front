import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { buscarPonto, excluirPonto } from '../services/api.js';
import Botao from '../components/Botao.jsx';
import Mensagem from '../components/Mensagem.jsx';

export default function DetalhePonto() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [ponto, setPonto] = useState(null);
  const [erro, setErro] = useState('');

  useEffect(() => {
    buscarPonto(id)
      .then(setPonto)
      .catch((e) => setErro(e.message || 'Ponto não encontrado.'));
  }, [id]);

  async function handleExcluir() {
    if (!confirm(`Excluir "${ponto.name}"?`)) return;
    try {
      await excluirPonto(id);
      navigate('/pontos');
    } catch (e) {
      setErro(e.message || 'Erro ao excluir ponto.');
    }
  }
  
  if (erro) {
    return (
      <section>
        <Mensagem tipo="erro" texto={erro} />
        <Link to="/pontos" className="botao secundario">Voltar para a lista</Link>
      </section>
    );
  }
  if (!ponto) return <Mensagem tipo="info" texto="Carregando..." />;

  return (
    <section>
      <div className="topo">
        <div>
          <h1>{ponto.name}</h1>
          <p>Informações completas do ponto geográfico</p>
        </div>
        <Link to="/pontos" className="botao secundario">← Voltar</Link>
      </div>

      <dl className="cartao-detalhe">
        <dt>ID</dt>
        <dd>{ponto.id}</dd>
        <dt>Nome</dt>
        <dd>{ponto.name}</dd>
        <dt>Descrição</dt>
        <dd>{ponto.description || '—'}</dd>
        <dt>Latitude</dt>
        <dd>{ponto.latitude}</dd>
        <dt>Longitude</dt>
        <dd>{ponto.longitude}</dd>
      </dl>
      <div className="acoes">
        <Link to={`/pontos/${id}/editar`} className="botao secundario">
          Editar
        </Link>
        <Botao variante="perigo" aoClicar={handleExcluir}>Excluir</Botao>
      </div>
    </section>
  );
}