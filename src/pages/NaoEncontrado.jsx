import { Link } from 'react-router-dom';

export default function NaoEncontrado() {
  return (
    <section className="nao-encontrado">
      <h1>404 — Página não encontrada</h1>
      <Link to="/pontos" className="botao primario">Voltar para Pontos</Link>
    </section>
  );
}