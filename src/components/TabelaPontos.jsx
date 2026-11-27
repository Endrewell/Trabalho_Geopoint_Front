import LinhaPonto from './LinhaPonto.jsx';

export default function TabelaPontos({ pontos, aoExcluir }) {
  return (
    <div className="tabela-wrapper">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Descrição</th>
            <th>Latitude</th>
            <th>Longitude</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {pontos.map((ponto) => (
            <LinhaPonto
              key={ponto.id}
              ponto={ponto}
              aoExcluir={aoExcluir}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}