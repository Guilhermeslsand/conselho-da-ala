import React, { useState } from 'react';
import { BarChart, Bar, LabelList } from 'recharts';
import dados from '../data';
import { Cabecalho, Card, PainelGrafico, Check, Nota } from '../components/UI';
import {
  Grafico,
  grade,
  eixoX,
  eixoY,
  tooltip,
  legenda,
} from '../components/Charts';
import { ORGANIZACOES, batismosAnuais } from '../domain/indicadores';
const anual = batismosAnuais(dados.batismos);
const anos = [2024, 2025, 2026];
export default function Organizacoes() {
  const [selecionadas, setSelecionadas] = useState(
    ORGANIZACOES.map((o) => o.id)
  );
  const [selecionadosAnos, setAnos] = useState(anos);
  const [geral, setGeral] = useState(true);
  const filtrado = anual.filter((r) =>
    selecionadosAnos.includes(Number(r.ano))
  );
  const visiveis = ORGANIZACOES.filter((o) => selecionadas.includes(o.id));
  return (
    <>
      <Cabecalho
        titulo="Batismos por organização"
        descricao="Comparativo anual de 2024, 2025 e 2026 por organização da ala."
        referencia="2026 · parcial até nov"
      />
      {geral && selecionadosAnos.length > 0 && (
        <div className="summary-grid">
          {anual
            .filter((x) => selecionadosAnos.includes(Number(x.ano)))
            .map((x) => (
              <Card
                key={x.ano}
                titulo={`Total geral · ${x.ano}`}
                valor={x.geral}
                descricao={
                  x.ano === '2026' ? 'Parcial até novembro' : 'Ano completo'
                }
              />
            ))}
        </div>
      )}
      <div className="filters org-filters">
        <div>
          <div className="control-label">Organizações</div>
          <div className="check-row">
            {ORGANIZACOES.map((o) => (
              <Check
                key={o.id}
                label={o.nome}
                cor={o.cor}
                checked={selecionadas.includes(o.id)}
                onChange={(v) =>
                  setSelecionadas((a) =>
                    v ? [...a, o.id] : a.filter((id) => id !== o.id)
                  )
                }
              />
            ))}
          </div>
          <div className="quick-actions">
            <button
              onClick={() => setSelecionadas(ORGANIZACOES.map((o) => o.id))}
            >
              Selecionar todas
            </button>
            <button onClick={() => setSelecionadas([])}>
              Limpar organizações
            </button>
          </div>
        </div>
        <div>
          <div className="control-label">Anos e total</div>
          <div className="check-row">
            {anos.map((a) => (
              <Check
                key={a}
                label={String(a)}
                checked={selecionadosAnos.includes(a)}
                onChange={(v) =>
                  setAnos((prev) =>
                    v ? [...prev, a] : prev.filter((y) => y !== a)
                  )
                }
              />
            ))}
            <Check
              label="Total anual geral"
              checked={geral}
              onChange={setGeral}
              cor="#263f53"
            />
          </div>
        </div>
      </div>
      <PainelGrafico
        titulo="Batismos por ano e organização"
        descricao="Cada barra representa o total anual da organização selecionada."
      >
        {filtrado.length && (visiveis.length || geral) ? (
          <Grafico>
            <BarChart
              data={filtrado}
              margin={{ top: 28, right: 22, left: 0, bottom: 10 }}
              barGap={5}
              barCategoryGap="15%"
            >
              {grade}
              {eixoX('ano')}
              {eixoY()}
              {tooltip}
              {legenda}
              {visiveis.map((o) => (
                <Bar
                  key={o.id}
                  dataKey={o.id}
                  name={o.nome}
                  fill={o.cor}
                  radius={[4, 4, 0, 0]}
                >
                  <LabelList
                    position="top"
                    style={{ fontSize: 24, fontWeight: 700 }}
                  />
                </Bar>
              ))}
              {geral && (
                <Bar
                  dataKey="geral"
                  name="Total geral"
                  fill="#263f53"
                  radius={[4, 4, 0, 0]}
                >
                  <LabelList
                    position="top"
                    style={{ fontSize: 24, fontWeight: 700 }}
                  />
                </Bar>
              )}
            </BarChart>
          </Grafico>
        ) : (
          <div className="empty">
            Selecione pelo menos um ano e uma organização ou o total geral.
          </div>
        )}
      </PainelGrafico>
      <Nota>
        O total geral inclui todas as organizações, independentemente dos
        filtros. Os totais de 2024 e 2025 foram fornecidos de forma consolidada;
        2026 foi calculado com os registros mensais até novembro.
      </Nota>
    </>
  );
}
