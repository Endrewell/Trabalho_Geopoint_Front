import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar"> 
      <div className="navbar-conteudo">           
        <span className="logo">GeoPoint</span>
        <nav>
          <NavLink to="/pontos" end>Pontos</NavLink>
          <NavLink to="/pontos/novo">Novo ponto</NavLink>
        </nav>
      </div>
    </header>
  );
}
