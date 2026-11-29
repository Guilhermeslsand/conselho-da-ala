import React, { useState } from 'react';
import { LineChart, Line, LabelList, XAxis } from 'recharts';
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
  referencia,
  eixo,
} from '../components/Charts';
import {
  sacramentalMensal,
  sacramentalAnual,
  metaPorId,
  numero,
} from '../domain/indicadores';
const metas = metaPorId(dados.painel, 'sacramental');
export default function Sacramental() {
  const [ano, setAno] = useState(2026);
  const [modo, setModo] = useState('mensal');
  const [anual, setAnual] = useState(true);
  const [m26, setM26] = useState(true);
  const [m27, setM27] = useState(false);
  const mensal = sacramentalMensal(dados.sacramental, ano);
  const dias = dados.sacramental
    .filter((x) => x.ano === ano)
    .map((x) => ({
      ...x,
      mes: x.data.slice(8, 10) + '/' + x.data.slice(5, 7),
    }));
  const avg = sacramentalAnual(dados.sacramental, ano);
  const ultimo = mensal.filter((x) => x.media != null).at(-1);
  const refs = [
    anual ? avg : null,
    m26 ? metas.meta2026 : null,
    m27 ? metas.meta2027 : null,
  ];
  return (
    <>
      <Cabecalho
        titulo="Frequência sacramental"
        descricao="Evolução das reuniões sacramentais e comparação com as metas."
        referencia={ano === 2026 ? 'Até 22/11/2026' : 'Ano de 2025'}
      />
      <div className="summary-grid">
        <Card
          titulo={`Média anual · ${ano}`}
          valor={numero(avg, 0)}
          descricao={`${dias.length} reuniões registradas`}
        />
        <Card
          titulo={`Média de ${ultimo.mes}`}
          valor={numero(ultimo.media, 0)}
          descricao={`${ultimo.reunioes} reuniões`}
        />
        <Card
          titulo="Meta de 2027"
          valor={metas.meta2027}
          descricao={`Meta 2026: ${metas.meta2026}`}
          cor="amber"
        />
      </div>
      <div className="filters">
        <Segmentos
          label="Ano"
          valor={ano}
          onChange={setAno}
          opcoes={[
            { valor: 2025, label: '2025' },
            { valor: 2026, label: '2026' },
          ]}
        />
        <Segmentos
          label="Detalhamento"
          valor={modo}
          onChange={setModo}
          opcoes={[
            { valor: 'mensal', label: 'Média mensal' },
            { valor: 'diario', label: 'Por reunião' },
          ]}
        />
        <div className="check-row">
          <Check
            label="Média anual"
            checked={anual}
            onChange={setAnual}
            cor={cores.navy}
          />
          <Check
            label="Meta 2026"
            checked={m26}
            onChange={setM26}
            cor={cores.amber}
          />
          <Check
            label="Meta 2027"
            checked={m27}
            onChange={setM27}
            cor={cores.purple}
          />
        </div>
      </div>
      <PainelGrafico
        titulo={
          modo === 'mensal'
            ? 'Média de presença por mês'
            : 'Presença por data de reunião'
        }
        descricao="Linhas tracejadas opcionais representam a média anual e as metas."
      >
        <Grafico>
          <LineChart
            data={modo === 'mensal' ? mensal : dias}
            margin={{ top: 36, right: 30, left: 0, bottom: 10 }}
          >
            {grade}
            {modo === 'mensal' ? (
              eixoX()
            ) : (
              <XAxis
                dataKey="mes"
                tick={eixo}
                interval="preserveStartEnd"
                minTickGap={20}
                tickMargin={10}
              />
            )}
            {eixoY({
              domain: [
                80,
                Math.ceil(
                  Math.max(
                    ...dias.map((x) => x.valor),
                    ...refs.filter((x) => x != null)
                  ) / 10
                ) *
                  10 +
                  10,
              ],
            })}
            {tooltip}
            {legenda}
            {anual && referencia(avg, cores.navy, `Média ${numero(avg, 0)}`)}
            {m26 &&
              referencia(
                metas.meta2026,
                cores.amber,
                `Meta 2026 · ${metas.meta2026}`,
              )}
            {m27 &&
              referencia(
                metas.meta2027,
                cores.purple,
                `Meta 2027 · ${metas.meta2027}`,
              )}
            <Line
              dataKey={modo === 'mensal' ? 'media' : 'valor'}
              name={modo === 'mensal' ? 'Média mensal' : 'Presença por reunião'}
              stroke={cores.teal}
              strokeWidth={4}
              dot={{ r: modo === 'mensal' ? 5 : 3 }}
              connectNulls={false}
            >
              {modo === 'mensal' && (
                <LabelList
                  position="top"
                  formatter={(v) => (v == null ? '' : numero(v, 0))}
                  style={{ fontSize: 20, fontWeight: 700, fill: cores.teal }}
                />
              )}
            </Line>
          </LineChart>
        </Grafico>
      </PainelGrafico>
      <Nota>
        A média anual é calculada por reunião registrada (não pela média simples
        das médias mensais). Datas sem registro não são consideradas como
        frequência zero.
      </Nota>
    </>
  );
}
