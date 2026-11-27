import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ListaPontos from './pages/ListaPontos.jsx';
import FormPonto from './pages/FormPonto.jsx';
import DetalhePonto from './pages/DetalhePonto.jsx';
import NaoEncontrado from './pages/NaoEncontrado.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/pontos" replace />} />
          <Route path="/pontos" element={<ListaPontos />} />
          <Route path="/pontos/novo" element={<FormPonto />} />
          <Route path="/pontos/:id" element={<DetalhePonto />} />
          <Route path="/pontos/:id/editar" element={<FormPonto />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Routes>
      </main>
    </>
  );
}