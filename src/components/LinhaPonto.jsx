import { Link } from 'react-router-dom';
import Botao from './Botao.jsx';

export default function LinhaPonto({ ponto, aoExcluir }) {
  return (
    <tr>
      <td>{ponto.id}</td>
      <td>
        <Link to={`/pontos/${ponto.id}`} className="link-ponto">
          {ponto.name}
        </Link>
      </td>
      <td>{ponto.description || '—'}</td>
      <td>{ponto.latitude}</td>
      <td>{ponto.longitude}</td>
      <td>
        <div className="acoes">
          <Link to={`/pontos/${ponto.id}`} className="botao secundario">
            Ver
          </Link>
          <Link to={`/pontos/${ponto.id}/editar`} className="botao secundario">
            Editar
          </Link>
          <Botao
            variante="perigo"
            aoClicar={() => aoExcluir(ponto.id, ponto.name)}
          >
            Excluir
          </Botao>
        </div>
      </td>
    </tr>
  );
}