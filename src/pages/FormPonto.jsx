import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { buscarPonto, criarPonto, atualizarPonto } from '../services/api.js';
import FormularioPonto from '../components/FormularioPonto.jsx';
import Mensagem from '../components/Mensagem.jsx';

export default function FormPonto() {
  const { id } = useParams();
  const navigate = useNavigate();
  const ehEdicao = Boolean(id);

  const [pontoInicial, setPontoInicial] = useState(null);
  const [carregando, setCarregando] = useState(ehEdicao);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState('');

  useEffect(() => {
    if (!ehEdicao) {
      setPontoInicial(null);
      return;
    }

    async function carregar() {
      try {
        setCarregando(true);
        const dados = await buscarPonto(id);
        setPontoInicial(dados);
      } catch (e) {
        setErro(e.message || 'Erro ao carregar ponto para edição.');
      } finally {
        setCarregando(false);
      }
    }

    carregar();
  }, [id, ehEdicao]);

  async function handleSalvar(dados) {
    try {
      setSalvando(true);
      setErro('');
      if (ehEdicao) {
        await atualizarPonto(id, dados);
      } else {
        await criarPonto(dados);
      }
      navigate('/pontos');
    } catch (e) {
      setErro(e.message || 'Erro ao salvar ponto.');
    } finally {
      setSalvando(false);
    }
  }

  return (
    <section>
      <div className="topo">
        <div>
          <h1>{ehEdicao ? `Editar Ponto #${id}` : 'Novo Ponto'}</h1>
          <p className="subtitulo">
            {ehEdicao ? 'Atualize os dados do ponto geográfico' : 'Preencha os dados para cadastrar um novo ponto'}
          </p>
        </div>
        <Link to="/pontos" className="botao secundario">
          Voltar
        </Link>
      </div>

      <Mensagem tipo="erro" texto={erro} />

      {carregando ? (
        <Mensagem tipo="info" texto="Carregando..." />
      ) : (
        <FormularioPonto
          pontoInicial={pontoInicial}
          aoEnviar={handleSalvar}
          salvando={salvando}
          textoBotao={ehEdicao ? 'Salvar alterações' : 'Cadastrar'}
        />
      )}
    </section>
  );
}