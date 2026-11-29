import React, { useState } from 'react';
import { BarChart, Bar, LabelList } from 'recharts';
import dados from '../data';
import { Cabecalho, Card, Check, PainelGrafico, Nota } from '../components/UI';
import {
  Grafico,
  cores,
  grade,
  eixoX,
  eixoY,
  tooltip,
  legenda,
  referencia,
} from '../components/Charts';
import {
  MESES,
  media,
  metaPorId,
  frequenciasJejum,
  numero,
} from '../domain/indicadores';
const jejum = dados.jejum;
const mensal = MESES.map((mes, i) => ({ mes, total: jejum.mensal[i] }));
const avg = media(jejum.mensal);
const meta = metaPorId(dados.painel, 'jejum').meta2026;
const total = jejum.mensal.reduce((s, v) => s + (v ?? 0), 0);
const pessoas = jejum.frequencias.slice(1).reduce((s, n) => s + n, 0);
export default function Jejum() {
  const [mostrarMedia, setMedia] = useState(true);
  const [mostrarMeta, setMeta] = useState(true);
  const [vezes, setVezes] = useState(5);
  const freq = frequenciasJejum(jejum.frequencias, vezes);
  const variavel = Math.round(total/pessoas);
  return (
    <>
      <Cabecalho
        titulo="Doações de jejum"
        descricao="Participação mensal e frequência de participação ao longo do ano."
        referencia="Jan–nov/2026"
      />
      <div className="summary-grid">
        <Card
          titulo="Média mensal"
          valor={numero(avg, 0)}
          descricao="Essa é média de quantas pessoas jejuam por mês."
        />
        <Card
          titulo="Média de meses por participantes"
          valor={variavel}
          descricao="Média de doações contado os 69 doadores"
        />
        <Card
          titulo="Pessoas que participaram"
          valor={pessoas}
          descricao="Ao menos uma vez em 2026"
          cor="green"
        />
      </div>
      <div className="filters">
        <Check
          label="Exibir média mensal"
          checked={mostrarMedia}
          onChange={setMedia}
          cor={cores.navy}
        />
        <Check
          label="Exibir meta de 2026"
          checked={mostrarMeta}
          onChange={setMeta}
          cor={cores.amber}
        />
      </div>
      <PainelGrafico
        titulo="Participações de jejum por mês"
        descricao="Quantidade de pessoas com registro de doação em cada mês."
      >
        <Grafico>
          <BarChart
            data={mensal}
            margin={{ top: 32, right: 27, left: 0, bottom: 10 }}
          >
            {grade}
            {eixoX()}
            {eixoY()}
            {tooltip}
            {legenda}
            {mostrarMedia &&
              referencia(avg, cores.navy, `Média · ${numero(avg, 1)}`)}
            {mostrarMeta &&
              referencia(meta, cores.amber, `Meta 2026 · ${meta}`)}
            <Bar
              dataKey="total"
              name="Participações no mês"
              fill={cores.teal}
              radius={[6, 6, 0, 0]}
            >
              <LabelList
                position="top"
                style={{ fontSize: 20, fontWeight: 700, fill: cores.teal }}
              />
            </Bar>
          </BarChart>
        </Grafico>
      </PainelGrafico>
      <section className="section-head">
        <div>
          <h2>Frequência de participação</h2>
          <p>Selecione a quantidade de meses em que houve doação.</p>
        </div>
        <label className="select-wrap">
          Quantidade de vezes
          <select
            value={vezes}
            onChange={(e) => setVezes(Number(e.target.value))}
          >
            {Array.from({ length: 12 }, (_, i) => i + 1).map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? 'vez' : 'vezes'}
              </option>
            ))}
          </select>
        </label>
      </section>
      <div className="two-grid">
        <Card
          titulo={`Exatamente ${vezes} ${vezes === 1 ? 'vez' : 'vezes'}`}
          valor={freq.exato}
          descricao="Pessoas com a frequência exata selecionada"
        />
        <Card
          titulo={`De 1 até ${vezes} ${vezes === 1 ? 'vez' : 'vezes'}`}
          valor={freq.acumulado}
          descricao="Pessoas que participaram ao menos uma vez, até o limite"
          cor="green"
        />
      </div>
      <Nota>
        Os dados são anônimos e agregados; nenhum nome ou registro individual
        está no site. Dezembro ainda não foi consolidado, portanto 12
        participações não são possíveis no recorte atual. O CSV registra
        participação mensal (0 ou 1), não valores monetários nem múltiplas
        doações de uma mesma pessoa no mês.
      </Nota>
    </>
  );
}
