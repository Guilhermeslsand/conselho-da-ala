import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  LabelList,
} from 'recharts';
import dados from '../data';
import {
  Cabecalho,
  Card,
  Segmentos,
  PainelGrafico,
  Nota,
} from '../components/UI';
import { Grafico, cores, eixo, tooltip, legenda } from '../components/Charts';
import {
  NOMES,
  numero,
  percentual,
  faltam,
  batismosAnuais,
} from '../domain/indicadores';
const linhas = dados.painel.map((x) => ({ ...x, nome: NOMES[x.id] }));
export default function Metas2027() {
  const [modo, setModo] = useState('percentual');
  const [atualizar, setAtualizar] = useState('out');
  const base = linhas.map((x) => {
    const real =
      atualizar === 'nov' && x.id === 'batismo'
        ? batismosAnuais(dados.batismos).at(-1).geral
        : x.realizado;
    return {
      ...x,
      real,
      progresso: percentual(real, x.meta2027),
      alvo: 100,
      falta: faltam(real, x.meta2027),
      meta: x.meta2027,
    };
  });
  return (
    <>
      <Cabecalho
        titulo="Metas de 2027"
        descricao="Compare os objetivos do próximo ano com a base de resultados de 2026."
        referencia="Planejamento · 2027"
      />
      <div className="summary-grid">
        <Card titulo="Indicadores planejados" valor={base.length} />
        <Card
          titulo="Indicadores já no nível da meta"
          valor={base.filter((x) => x.real >= x.meta).length}
          descricao="Comparação com 2026"
          cor="green"
        />
        <Card
          titulo="Indicadores a desenvolver"
          valor={base.filter((x) => x.real < x.meta).length}
          cor="amber"
        />
      </div>
      <div className="filters">
        <Segmentos
          label="Base de comparação"
          valor={atualizar}
          onChange={setAtualizar}
          opcoes={[
            { valor: 'out', label: 'Outubro · painel' },
            { valor: 'nov', label: 'Atualizar batismos · novembro' },
          ]}
        />
        <Segmentos
          label="Escala do gráfico"
          valor={modo}
          onChange={setModo}
          opcoes={[
            { valor: 'percentual', label: 'Percentual' },
            { valor: 'valor', label: 'Valores absolutos' },
          ]}
        />
      </div>
      <PainelGrafico
        titulo="Resultados de 2026 × objetivos de 2027"
        descricao={
          modo === 'percentual'
            ? '100% representa a meta de 2027 de cada indicador.'
            : 'Valores em unidades próprias de cada indicador.'
        }
      >
        <Grafico alto>
          <BarChart
            data={base}
            layout="vertical"
            margin={{ top: 16, right: 64, bottom: 15, left: 4 }}
            barGap={5}
          >
            <CartesianGrid horizontal={false} strokeDasharray="4 4" />
            <XAxis
              type="number"
              tick={eixo}
              tickFormatter={(v) => (modo === 'percentual' ? `${v}%` : v)}
              domain={[0, 'auto']}
            />
            <YAxis
              type="category"
              dataKey="nome"
              width={224}
              tick={eixo}
              interval={0}
              axisLine={false}
              tickLine={false}
            />
            {tooltip}
            {legenda}
            {modo === 'percentual' ? (
              <>
                <ReferenceLine
                  x={100}
                  stroke={cores.amber}
                  strokeWidth={3}
                  strokeDasharray="7 5"
                />
                <Bar
                  dataKey="progresso"
                  name="Indicadores 2026 / meta 2027"
                  fill={cores.teal}
                  radius={[0, 5, 5, 0]}
                >
                  <LabelList
                    position="right"
                    formatter={(v) => `${numero(v, 0)}%`}
                    style={{ fontSize: 15, fontWeight: 700 }}
                  />
                </Bar>
              </>
            ) : (
              <>
                <Bar
                  dataKey="real"
                  name="Resultado 2026"
                  fill={cores.teal}
                  radius={[0, 4, 4, 0]}
                >
                  <LabelList
                    position="right"
                    formatter={(v) => `${numero(v, 0)}`}
                    style={{ fontSize: 15, fontWeight: 700 }}
                  />
                </Bar>
                <Bar
                  dataKey="meta"
                  name="Meta 2027"
                  fill={cores.navy}
                  radius={[0, 4, 4, 0]}
                >
                  <LabelList
                    position="right"
                    formatter={(v) => `${numero(v, 0)}`}
                    style={{ fontSize: 15, fontWeight: 700 }}
                  />
                </Bar>
              </>
            )}
          </BarChart>
        </Grafico>
      </PainelGrafico>
      <section className="card table-card">
        <h2>Objetivos e diferença para a meta</h2>
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>Indicador</th>
                <th>Base 2026</th>
                <th>Meta 2027</th>
                <th>Faltam</th>
                <th>Base / meta</th>
              </tr>
            </thead>
            <tbody>
              {base.map((x) => (
                <tr key={x.id}>
                  <th scope="row">{x.nome}</th>
                  <td>{numero(x.real)}</td>
                  <td className="strong">{numero(x.meta)}</td>
                  <td>{x.falta === 0 ? '—' : numero(x.falta)}</td>
                  <td className={x.progresso >= 100 ? 'positive' : ''}>
                    {numero(x.progresso, 1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      <Nota>
        Não se trata de progresso realizado em 2027. Os valores de 2026 servem
        apenas como referência de planejamento; atualizar novembro altera
        somente batismos, cuja métrica é diretamente comparável. A diferença é
        zero quando a base já alcança ou supera a meta.
      </Nota>
    </>
  );
}
