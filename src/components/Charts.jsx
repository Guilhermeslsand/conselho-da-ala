import React from 'react';
import {
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
  Legend,
  ReferenceLine,
} from 'recharts';
import { numero } from '../domain/indicadores';
export const cores = {
  teal: '#087f8c',
  navy: '#244f78',
  amber: '#bb7626',
  green: '#16805c',
  purple: '#8c5ca9',
  muted: '#64748b',
};
export const eixo = { fontSize: 17, fill: '#334b5a', fontWeight: 600 };
export const grade = (
  <CartesianGrid strokeDasharray="4 5" vertical={false} stroke="#dfe7ea" />
);
export const eixoX = (dataKey = 'mes') => (
  <XAxis
    dataKey={dataKey}
    tick={eixo}
    tickLine={false}
    axisLine={{ stroke: '#cbd9de' }}
    interval={0}
    tickMargin={12}
  />
);
export const eixoY = (props = {}) => (
  <YAxis
    tick={eixo}
    tickLine={false}
    axisLine={false}
    tickMargin={9}
    allowDecimals={false}
    width={56}
    {...props}
  />
);
export const tooltip = (
  <Tooltip
    cursor={{ fill: '#e8f2f3', stroke: '#b8cdd1' }}
    contentStyle={{
      borderRadius: 12,
      border: '1px solid #cedbdf',
      fontSize: 19,
    }}
    formatter={(v, n) => [numero(v, Number.isInteger(v) ? 0 : 1), n]}
  />
);
export const legenda = (
  <Legend
    wrapperStyle={{ fontSize: 17, paddingTop: 18, lineHeight: '1.6' }}
    iconSize={15}
  />
);
export function referencia(valor, cor, rotulo) {
  return valor != null ? (
    <ReferenceLine
      y={valor}
      stroke={cor}
      strokeWidth={3}
      strokeDasharray="9 6"
      ifOverflow="extendDomain"
      label={{
        value: rotulo,
        position: 'insideTopRight',
        fill: cor,
        fontSize: 16,
        fontWeight: 700,
      }}
    />
  ) : null;
}
export function Grafico({ children, alto = false }) {
  return (
    <div className={'chart-wrap' + (alto ? ' chart-tall' : '')}>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}
