"""Converte CSVs locais em dados de apresentação. Nunca exporta nomes de jejum."""
import argparse
import csv
import json
from collections import Counter
from datetime import datetime
from pathlib import Path

MESES = 'jan fev mar abr mai jun jul ago set out nov dez'.split()
ORGS = ['quorum', 'soc', 'rapazes', 'mocas', 'primaria']

def ler(path):
    with path.open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def inteiro(value):
    return int(value)

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for key in ('painel', 'batismo', 'sacramental', 'jejum'):
        parser.add_argument('--'+key, type=Path, required=True)
    parser.add_argument('--mes-corte', type=int, default=11, choices=range(1,13))
    parser.add_argument('--saida', type=Path, default=Path(__file__).resolve().parents[1]/'src/data/indicadores.json')
    args = parser.parse_args()
    painel = [{'id':r['tipo'], 'meta2026':inteiro(r['meta_2026']), 'realizado':inteiro(r['out_2026']), 'meta2027':inteiro(r['meta_2027'])} for r in ler(args.painel)]
    batismos = []
    for r in ler(args.batismo):
        mes = None if r['mes']=='total' else MESES.index(r['mes'])+1
        ano = inteiro(r['ano'])
        orgs = {k:inteiro(r[k]) for k in ORGS}
        total = inteiro(r['no mes'])
        assert sum(orgs.values()) == total, 'Total de batismos inconsistente'
        realizado = ano != 2026 or mes is None or mes <= args.mes_corte
        batismos.append(dict(ano=ano, mes=mes, organizacoes=orgs if realizado else None, total=total if realizado else None, acumulado=inteiro(r['acumulado']) if realizado else None, meta=int(r['meta']) if r['meta'] else None))
    dias = []
    for r in ler(args.sacramental):
        data = datetime.strptime(r['data'], '%m/%d/%Y').date()
        assert data.month == int(r['id_mes']) and data.year == int(r['ano']), 'Data inconsistente'
        if data.year == 2026 and data.month > args.mes_corte:
            continue
        dias.append({'data':data.isoformat(), 'ano':data.year, 'mes':data.month, 'valor':int(r['valor'])})
    dias.sort(key=lambda x:x['data'])
    with args.jejum.open(encoding='utf-8-sig', newline='') as f:
        linhas=list(csv.reader(f))
    assert len(linhas[0]) == 16 and linhas[0][1]=='Jan/26', 'Cabeçalho inesperado'
    # A linha agregada é identificada pelo campo de frequência vazio.
    pessoas=[r for r in linhas[1:] if r and r[0].strip() and r[15].strip()!='']
    totais=[r for r in linhas[1:] if r and r[15].strip()=='']
    matriz=[]
    for r in pessoas:
        valores=[int(v) for v in r[1:13]]
        assert all(v in (0,1) for v in valores), 'Registro mensal não binário'
        assert sum(valores)==int(r[15]), 'Frequência individual inconsistente'
        matriz.append(valores)
    mensal=[sum(r[i] for r in matriz) for i in range(12)]
    if len(totais)==1:
        assert mensal==[int(v) for v in totais[0][1:13]], 'Totais mensais inconsistentes'
    hist=Counter(sum(r[:args.mes_corte]) for r in matriz)
    jejum={'mensal':[v if i<args.mes_corte else None for i,v in enumerate(mensal)], 'frequencias':[hist[i] for i in range(13)], 'totalRegistros':len(matriz), 'mesCorte':args.mes_corte}
    resultado={'meta':{'mesCorte':args.mes_corte,'referenciaPainel':'Outubro de 2026'},'painel':painel,'batismos':batismos,'sacramental':dias,'jejum':jejum}
    args.saida.parent.mkdir(parents=True,exist_ok=True)
    args.saida.write_text(json.dumps(resultado, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    print('Dados agregados e validados:',args.saida)

if __name__=='__main__':
    main()
