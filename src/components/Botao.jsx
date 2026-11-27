export default function Botao({
  children,
  tipo = 'button',
  variante = 'primario',
  desabilitado = false,
  aoClicar,
}) {
  return (
    <button
      type={tipo}
      className={`botao ${variante}`}
      disabled={desabilitado}
      onClick={aoClicar}
    >
      {children}
    </button>
  );
}