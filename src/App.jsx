import React, { useState, useEffect } from 'react';
import {
  NavLink,
  Routes,
  Route,
  Navigate,
  useLocation,
} from 'react-router-dom';
import Painel from './pages/Painel';
import Metas2027 from './pages/Metas2027';
import Batismos from './pages/Batismos';
import Organizacoes from './pages/Organizacoes';
import Sacramental from './pages/Sacramental';
import Jejum from './pages/Jejum';
const paginas = [
  { path: '/', label: 'Metas 2026', icon: '◉', comp: Painel },
  { path: '/metas-2027', label: 'Metas 2027', icon: '◎', comp: Metas2027 },
  { path: '/batismos', label: 'Batismos mensais', icon: '↗', comp: Batismos },
  {
    path: '/organizacoes',
    label: 'Por organização',
    icon: '▥',
    comp: Organizacoes,
  },
  { path: '/sacramental', label: 'Sacramental', icon: '▤', comp: Sacramental },
  { path: '/jejum', label: 'Jejum', icon: '◇', comp: Jejum },
];
export default function App() {
  const [apresentar, setApresentar] = useState(false);
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
  }, [location.pathname]);
  const i = paginas.findIndex((p) => p.path === location.pathname);
  async function alternarTela() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      setApresentar((v) => !v);
    }
  }
  return (
    <div className={'app ' + (apresentar ? 'presentation' : '')}>
      <aside className={'sidebar ' + (menu ? 'open' : '')}>
        <div className="brand">
          <span className="brand-icon">AT</span>
          <div>
            <strong>Ala Tatuapé</strong>
            <small>Conselho da ala</small>
          </div>
        </div>
        <div className="nav-label">ACOMPANHAMENTO</div>
        <nav aria-label="Páginas">
          {paginas.map((p) => (
            <NavLink key={p.path} to={p.path} end={p.path === '/'}>
              <span aria-hidden="true" className="nav-icon">
                {p.icon}
              </span>
              {p.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <span className="live-dot" /> Dados consolidados
          <br />
          <small>Referências: out/nov 2026</small>
        </div>
      </aside>
      <div className="main">
        <div className="topbar">
          <button
            className="mobile-menu"
            onClick={() => setMenu((v) => !v)}
            aria-label="Abrir menu"
          >
            ☰
          </button>
          <span className="topbar-title">
            Indicadores da ala <span> / </span> {paginas[i]?.label}
          </span>
          <div className="topbar-actions">
            <button
              onClick={() => setApresentar((v) => !v)}
              aria-pressed={apresentar}
            >
              {apresentar ? 'Mostrar menu' : 'Modo apresentação'}
            </button>
            <button onClick={alternarTela} aria-label="Alternar tela cheia">
              ⛶ <span>Tela cheia</span>
            </button>
          </div>
        </div>
        <main className="content">
          <Routes>
            {paginas.map((p) => (
              <Route key={p.path} path={p.path} element={<p.comp />} />
            ))}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <footer className="page-footer">
            <span>Ala Tatuapé · Conselho da ala</span>
            <div className="pager">
              {i > 0 && <NavLink to={paginas[i - 1].path}>← Anterior</NavLink>}
              <span>
                {Math.max(0, i) + 1} / {paginas.length}
              </span>
              {i < paginas.length - 1 && i >= 0 && (
                <NavLink to={paginas[i + 1].path}>Próxima →</NavLink>
              )}
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
