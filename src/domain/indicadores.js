export const MESES = [
  'Jan',
  'Fev',
  'Mar',
  'Abr',
  'Mai',
  'Jun',
  'Jul',
  'Ago',
  'Set',
  'Out',
  'Nov',
  'Dez',
];
export const ORGANIZACOES = [
  { id: 'quorum', nome: 'Quórum de Élderes', cor: '#087f8c' },
  { id: 'soc', nome: 'Sociedade de Socorro', cor: '#c17c25' },
  { id: 'rapazes', nome: 'Rapazes', cor: '#4867bc' },
  { id: 'mocas', nome: 'Moças', cor: '#a34f92' },
  { id: 'primaria', nome: 'Primária', cor: '#559247' },
];
export const NOMES = {
  sacramental: 'Frequência sacramental',
  'Membros Participantes': 'Membros participantes',
  'Membros retornando': 'Membros retornando',
  recomendacao_adultos: 'Recomendações de adultos',
  recomendacao_limitada: 'Recomendações limitadas',
  jejum: 'Jejum',
  batismo: 'Batismos',
  missionarios: 'Missionários',
};
export const numero = (v, casas = 0) =>
  v == null
    ? '—'
    : new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: casas,
        maximumFractionDigits: casas,
      }).format(v);
export const media = (valores) => {
  const validos = valores.filter((v) => v != null);
  return validos.length
    ? validos.reduce((s, v) => s + v, 0) / validos.length
    : null;
};
export const percentual = (real, meta) =>
  meta > 0 ? (100 * real) / meta : null;
export const faltam = (real, meta) => Math.max(0, meta - real);
export const metaPorId = (painel, id) => painel.find((x) => x.id === id);
export function batismosMensais(registros, ano = 2026) {
  return MESES.map((mes, i) => {
    const r = registros.find((x) => x.ano === ano && x.mes === i + 1);
    return {
      mes,
      total: r?.total ?? null,
      acumulado: r?.acumulado ?? null,
      meta: r?.meta ?? null,
    };
  });
}
export function batismosAnuais(registros, anos = [2024, 2025, 2026]) {
  return anos.map((ano) => {
    const linhas = registros.filter(
      (x) => x.ano === ano && x.organizacoes != null
    );
    const consolidado = linhas.find((x) => x.mes === null);
    const fontes = consolidado ? [consolidado] : linhas;
    return {
      ano: String(ano),
      ...Object.fromEntries(
        ORGANIZACOES.map((o) => [
          o.id,
          fontes.reduce((s, x) => s + x.organizacoes[o.id], 0),
        ])
      ),
      geral: fontes.reduce((s, x) => s + x.total, 0),
    };
  });
}
export function sacramentalMensal(dias, ano) {
  return MESES.map((mes, i) => {
    const registros = dias.filter((x) => x.ano === ano && x.mes === i + 1);
    return {
      mes,
      media: media(registros.map((x) => x.valor)),
      reunioes: registros.length,
    };
  });
}
export function sacramentalAnual(dias, ano) {
  return media(dias.filter((x) => x.ano === ano).map((x) => x.valor));
}
export function frequenciasJejum(hist, x) {
  return {
    exato: hist[x] ?? 0,
    acumulado: hist.slice(1, x + 1).reduce((s, n) => s + n, 0),
  };
}
