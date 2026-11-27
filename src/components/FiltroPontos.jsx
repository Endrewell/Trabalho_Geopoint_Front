export default function FiltroPontos({ termo, aoMudarTermo }) {
  return (
    <div className="busca">
      <input
        type="text"
        placeholder="Filtrar por ID, nome ou descrição..."
        value={termo}
        onChange={(e) => aoMudarTermo(e.target.value)}
      />
      {termo && (
        <button
          type="button"
          className="botao secundario"
          onClick={() => aoMudarTermo('')}
        >
          Limpar
        </button>
      )}
    </div>
  );
}