import React, { useState } from 'react';
import { BarChart, Bar, LineChart, Line, LabelList } from 'recharts';
import dados from '../data';
import {
  Cabecalho,
  Card,
  Segmentos,
  PainelGrafico,
  Check,
  Nota,
} from '../components/UI';
import {
  Grafico,
  cores,
  grade,
  eixoX,
  eixoY,
  tooltip,
  legenda,
} from '../components/Charts';
import { batismosMensais, metaPorId, numero } from '../domain/indicadores';
const meses = batismosMensais(dados.batismos);
const total = meses.filter((x) => x.total !== null).at(-1).acumulado;
const meta = metaPorId(dados.painel, 'batismo').meta2026;
export default function Batismos() {
  const [modo, setModo] = useState('total');
  const [mostrarMeta, setMostrarMeta] = useState(true);
  const serie = meses.map((r, i) => ({
    ...r,
    metaMensal: r.meta === null ? null : r.meta - (meses[i - 1]?.meta ?? 0),
  }));
  return (
    <>
      <Cabecalho
        titulo="Evolução dos batismos"
        descricao="Acompanhamento mês a mês dos batismos em 2026."
        referencia="Jan–nov/2026"
      />
      <div className="summary-grid">
        <Card titulo="Batismos no ano" valor={total} />
        <Card
          titulo="Meta de 2026"
          valor={meta}
          descricao={`${numero((total / meta) * 100, 1)}% alcançados`}
        />
        <Card
          titulo="Faltam para a meta"
          valor={Math.max(0, meta - total)}
          cor="amber"
        />
      </div>
      <div className="filters">
        <Segmentos
          label="Visualização"
          valor={modo}
          onChange={setModo}
          opcoes={[
            { valor: 'total', label: 'Por mês' },
            { valor: 'acumulado', label: 'Acumulado no ano' },
          ]}
        />
        <Check
          label="Estimativa de quantos batismos por mês para alcançar a meta"
          checked={mostrarMeta}
          onChange={setMostrarMeta}
        />
      </div>
      <PainelGrafico
        titulo={
          modo === 'total'
            ? 'Batismos realizados por mês'
            : 'Total acumulado de batismos'
        }
        descricao="Dezembro possui somente meta planejada, sem realização registrada."
      >
        <Grafico>
          {modo === 'total' ? (
            <BarChart
              data={serie}
              margin={{ top: 28, right: 25, left: 0, bottom: 10 }}
            >
              {grade}
              {eixoX()}
              {eixoY()}
              {tooltip}
              {legenda}
              <Bar
                dataKey="total"
                name="Batismos"
                fill={cores.teal}
                radius={[5, 5, 0, 0]}
              >
                <LabelList
                  dataKey="total"
                  position="top"
                  style={{ fontSize: 17, fontWeight: 700, fill: cores.teal }}
                />
              </Bar>
              {mostrarMeta && (
                <Bar
                  dataKey="metaMensal"
                  name="Meta mensal planejada"
                  fill={cores.amber}
                  radius={[5, 5, 0, 0]}
                >
                  <LabelList
                    dataKey="metaMensal"
                    position="top"
                    style={{ fontSize: 17, fontWeight: 700, fill: cores.amber }}
                  />
                </Bar>
              )}
            </BarChart>
          ) : (
            <LineChart
              data={serie}
              margin={{ top: 28, right: 25, left: 0, bottom: 10 }}
            >
              {grade}
              {eixoX()}
              {eixoY()}
              {tooltip}
              {legenda}
              <Line
                dataKey="acumulado"
                name="Batismos acumulados"
                stroke={cores.teal}
                strokeWidth={4}
                dot={{ r: 2 }}
                connectNulls={false}
              >
                <LabelList
                  position="bottom"
                  style={{ fontSize: 22, fontWeight: 700, fill: cores.teal }}
                />
              </Line>
              {mostrarMeta && (
                <Line
                  dataKey="meta"
                  name="Meta acumulada"
                  stroke={cores.amber}
                  strokeWidth={3}
                  strokeDasharray="8 5"
                  dot={{ r: 2 }}
                >
                  <LabelList
                    position="top"
                    style={{ fontSize: 22, fontWeight: 700, fill: cores.amber }}
                  />
                </Line>
              )}
            </LineChart>
          )}
        </Grafico>
      </PainelGrafico>
      <Nota>
        O acumulado mantém o valor dos meses anteriores quando não há novos
        batismos. Fevereiro e outubro registram zero; dezembro é um período
        ainda não consolidado.
      </Nota>
    </>
  );
}
