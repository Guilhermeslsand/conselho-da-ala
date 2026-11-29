import React from 'react';
import { numero, percentual, faltam } from '../domain/indicadores';
export function Cabecalho({ titulo, descricao, referencia }) {
  return (
    <header className="page-header">
      <div>
        <div className="eyebrow">CONSELHO DA ALA · TATUAPÉ</div>
        <h1>{titulo}</h1>
        <p>{descricao}</p>
      </div>
      {referencia && <span className="reference">{referencia}</span>}
    </header>
  );
}
export function Card({ titulo, valor, descricao, cor = 'teal' }) {
  return (
    <article className={'card kpi ' + cor}>
      <h3>{titulo}</h3>
      <div className="kpi-value">{valor}</div>
      {descricao && <p>{descricao}</p>}
    </article>
  );
}
export function PainelGrafico({ titulo, descricao, children, actions }) {
  return (
    <section className="card chart-card">
      <div className="chart-head">
        <div>
          <h2>{titulo}</h2>
          {descricao && <p>{descricao}</p>}
        </div>
        {actions}
      </div>
      {children}
    </section>
  );
}
export function Segmentos({ label, opcoes, valor, onChange }) {
  return (
    <div className="control">
      <span className="control-label">{label}</span>
      <div className="segments" role="group" aria-label={label}>
        {opcoes.map((o) => (
          <button
            type="button"
            key={o.valor}
            aria-pressed={valor === o.valor}
            className={valor === o.valor ? 'active' : ''}
            onClick={() => onChange(o.valor)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Check({ label, checked, onChange, cor }) {
  return (
    <label className="check">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      {cor && <span className="color-dot" style={{ background: cor }} />}
      {label}
    </label>
  );
}
export function Nota({ children }) {
  return <aside className="note">{children}</aside>;
}
export function Medidor({ realizado, meta, modo }) {
  const p = percentual(realizado, meta) ?? 0;
  const cor = p >= 100 ? '#16805c' : p >= 75 ? '#087f8c' : '#bf812c';
  return (
    <div className="gauge">
      <svg
        viewBox="0 0 220 128"
        role="img"
        aria-label={`${numero(p, 1)}% da meta`}
      >
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke="#e3ebed"
          strokeWidth="17"
          strokeLinecap="round"
        />
        <path
          d="M 20 110 A 90 90 0 0 1 200 110"
          fill="none"
          stroke={cor}
          strokeWidth="17"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray={`${Math.min(100, Math.max(0, p))} 100`}
        />
        <text x="110" y="85" textAnchor="middle" className="gauge-number">
          {modo === 'percentual' ? `${numero(p, 1)}%` : numero(realizado)}
        </text>
        <text x="110" y="108" textAnchor="middle" className="gauge-label">
          {modo === 'percentual' ? 'da meta' : `de ${numero(meta)}`}
        </text>
      </svg>
    </div>
  );
}
export function MetaCard({ nome, realizado, meta, modo }) {
  return (
    <article className="card goal-card">
      <h3>{nome}</h3>
      <Medidor realizado={realizado} meta={meta} modo={modo} />
      <div className="goal-footer">
        <span>
          Realizado <b>{numero(realizado)}</b>
        </span>
        <span>
          Meta <b>{numero(meta)}</b>
        </span>
      </div>
      <div className={'status ' + (realizado >= meta ? 'done' : '')}>
        {realizado >= meta
          ? realizado === meta
            ? 'Meta alcançada'
            : `${numero(realizado - meta)} acima da meta`
          : `Faltam ${numero(faltam(realizado, meta))}`}
      </div>
    </article>
  );
}
