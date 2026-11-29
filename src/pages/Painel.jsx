import React, { useState } from 'react';
import dados from '../data';
import { Cabecalho, Card, MetaCard, Segmentos, Nota } from '../components/UI';
import { NOMES, numero, batismosAnuais } from '../domain/indicadores';
export default function Painel() {
  const [modo, setModo] = useState('percentual');
  const atingidas = dados.painel.filter(
    (x) => x.realizado >= x.meta2026
  ).length;
  const batismos = batismosAnuais(dados.batismos).at(-1).geral;
  return (
    <>
      <Cabecalho
        titulo="Metas de 2026"
        descricao="Acompanhamento dos indicadores e do progresso da ala."
        referencia="Painel · out/2026"
      />
      <div className="summary-grid">
        <Card
          titulo="Metas alcançadas"
          valor={`${atingidas} de ${dados.painel.length}`}
          descricao="No painel de outubro"
          cor="green"
        />
        <Card
          titulo="Metas em andamento"
          valor={dados.painel.length - atingidas}
          descricao="Abaixo da meta anual"
          cor="amber"
        />
        <Card
          titulo="Batismos atualizados"
          valor={numero(batismos)}
          descricao="Total até novembro de 2026"
        />
      </div>
      <section className="section-head">
        <h2>Desempenho por indicador</h2>
        <Segmentos
          label="Exibir medidores em"
          valor={modo}
          onChange={setModo}
          opcoes={[
            { valor: 'percentual', label: 'Porcentagem' },
            { valor: 'valor', label: 'Valor total' },
          ]}
        />
      </section>
      <div className="goals-grid">
        {dados.painel.map((x) => (
          <MetaCard
            key={x.id}
            nome={NOMES[x.id]}
            realizado={x.realizado}
            meta={x.meta2026}
            modo={modo}
          />
        ))}
      </div>
      <Nota>
        Os medidores reproduzem a referência de outubro do CSV do painel. As
        páginas de batismos, sacramental e jejum usam as séries detalhadas até
        novembro. A escala gráfica termina em 100%, mas o valor real pode
        superar a meta.
      </Nota>
    </>
  );
}
