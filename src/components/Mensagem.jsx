export default function Mensagem({ tipo = 'info', texto }) {
  if (!texto) return null;
  return <p className={`mensagem ${tipo}`}>{texto}</p>;
}