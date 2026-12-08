import sys, json, re, xlrd
sys.path.insert(0,'/home/claude/scripts')
import resolve as R
from openpyxl.utils import column_index_from_string, get_column_letter
WB=R.WB
XL = xlrd.open_workbook(sys.argv[2] if len(sys.argv)>2 else '/home/claude/work/TIP2026.xls', formatting_info=True)
ORDER4 = [(0,3),(1,2),(1,3),(2,0),(3,2),(0,1)]
ORDER3 = [(0,2),(1,0),(2,1)]
def order(t,p): return ORDER4 if (t=='t1' or p>=8) else ORDER3
def match_idx(t,p,a,b):
    for i,(x,y) in enumerate(order(t,p)):
        if {x,y}=={a,b}: return i, (x==a)
    raise Exception(f'no match {t} {p} {a} {b}')
def val(sheet, cell):
    ws=WB[sheet]; return ws[cell].value
def xv(sheet, col, row):
    s=XL.sheet_by_name(sheet); return s.cell_value(row-1, column_index_from_string(col)-1)

S={}
for g,sh in (('m','Poules M'),('f','Poules F')):
    t1=[]
    for i,name in enumerate(R.NAMES[(g,'t1')]):
        col = get_column_letter(3+(i%5)); r0 = 14 if i<5 else 20
        t1.append({'name':name,'teams':[str(xv(sh,col,r0+k)).strip() for k in range(4)]})
    t2=[]
    for i,name in enumerate(R.NAMES[(g,'t2')]):
        col = get_column_letter(3+(i%4)); r0 = [31,36,43][i//4]; n = 3 if i<8 else 4
        src=[]
        for k in range(n):
            x = R.resolve(sh,col,r0+k)
            if x[0]=='rank': src.append({'p':x[3],'r':x[4]})
            elif x[0]=='best3': src.append({'b3':x[2]})
            else: raise Exception(('t2src',g,i,k,x))
        t2.append({'name':name,'src':src})
    S[g]={'t1':t1,'t2':t2,'fin':{}}

# ---- feuilles AFF : match number -> (gender, src1, src2)
def aff_row_info(sheet, row, depth=0):
    """gender of an AFF row + sources"""
    out=[]
    for col in ('D','H'):
        v = val(sheet, f'{col}{row}')
        out.append(aff_src(sheet, v, depth))
    gs = {o.get('g') for o in out if o and o.get('g')}
    return out, (gs.pop() if len(gs)==1 else None)
def aff_src(sheet, v, depth=0):
    r = R.parse_ref(v, sheet)
    if not r: return {'txt': v}
    sh,col,row = r
    if sh in R.POOLSHEET:
        x = R.resolve(sh,col,row)
        if x[0]=='rank': return {'g':x[1],'t':x[2],'p':x[3],'r':x[4]}
    if sh.startswith('AFF') or sh.startswith('Tableau'):
        num = val(sh, f'C{row}')
        _, g = aff_row_info(sh,row,depth+1) if depth<6 else (None,None)
        return {'g':g, ('w' if col=='K' else 'l' if col=='L' else '?'): num}
    return {'ref':r}
AFF = {}
for sh in WB.sheetnames:
    if not sh.startswith('AFF'): continue
    ws=WB[sh]
    for row in range(1, ws.max_row+1):
        num = ws[f'C{row}'].value
        if isinstance(num,(int,float)) and ws[f'F{row}'].value=='/':
            srcs, g = aff_row_info(sh,row)
            AFF.setdefault(sh,[]).append({'row':row,'n':int(num),'g':g,'src':srcs})
            if g and all(s.get('t')=='t2' for s in srcs if s):
                S[g]['fin'][int(num)] = [{'p':s['p'],'r':s['r']} for s in srcs]

# ---- feuilles terrain
def sheet_meta(sh):
    s = XL.sheet_by_name(sh)
    salle=None; heads=[]
    for r in range(min(12,s.nrows)):
        for c in range(s.ncols):
            v=str(s.cell_value(r,c)).strip()
            if re.match(r'(GOLF|Costebelle)', v, re.I) and not salle: salle=v
            m=re.match(r'TERRAIN\s+(\d+)', v)
            if m: heads.append((r,c,int(m.group(1))))
    return s, salle, heads
SESS = {'t1':[], 't2':[], 'fin':[]}
SHEETS = [n for n in XL.sheet_names() if re.match(r'^T[123][MF]', n)]
for sh in SHEETS:
    tour = {'1':'t1','2':'t2','3':'fin'}[sh[1]]
    s, salle, heads = sheet_meta(sh)
    hr = heads[0][0]
    aff = {'T3M-GH1':'AFF T3M-GH1','T3F+M-GH2':'AFF T3F+M GH2'}.get(sh, 'AFF T3F-Cost' if sh.startswith('T3F-Cost') else None)
    terrains=[]
    for (r,c,num) in heads:
        rows=[]
        for rr in range(hr+2, s.nrows):
            first = str(s.cell_value(rr,0)).strip() + str(s.cell_value(rr,2)).strip() if s.ncols>2 else ''
            a = str(s.cell_value(rr,c)).strip(); slash=str(s.cell_value(rr,c+1)).strip(); b=str(s.cell_value(rr,c+2)).strip(); x=s.cell_value(rr,c+3)
            rowtxt=' '.join(str(s.cell_value(rr,k)).strip() for k in range(s.ncols)).strip()
            if slash!='/':
                if re.search(r'REPRISE', rowtxt, re.I): rows.append({'label': re.sub(r'\s+',' ',rowtxt)})
                elif not a and not b:
                    continue
                continue
            cellA = f'{get_column_letter(c+1)}{rr+1}'; cellB=f'{get_column_letter(c+3)}{rr+1}'; cellX=f'{get_column_letter(c+4)}{rr+1}'
            if tour!='fin':
                ra = R.resolve_pos(sh, get_column_letter(c+1), rr+1); rb = R.resolve_pos(sh, get_column_letter(c+3), rr+1)
                if ra[0]!='pos' or rb[0]!='pos': raise Exception((sh,cellA,ra,rb))
                g,t,p = ra[1],ra[2],ra[3]
                mi, same = match_idx(t,p,ra[4],rb[4])
                slot={'g':g,'t':t,'p':p,'m':mi}
                rx = R.resolve_pos(sh, get_column_letter(c+4), rr+1)
                if rx[0]=='pos': slot['arb']=rx[4]
                rows.append(slot)
            else:
                n=int(x)
                v = WB[sh][cellA].value
                ref = R.parse_ref(v, sh)
                g=None
                if ref and ref[0].startswith('AFF'):
                    hit=[e for e in AFF[ref[0]] if e['row']==ref[2]]
                    g = hit[0]['g'] if hit else None
                if g is None:
                    hits=[e for e in AFF.get(aff,[]) if e['n']==n]
                    gs={e['g'] for e in hits}
                    if len(gs)==1: g=gs.pop()
                    elif 'F' in sh.split('-')[0] and 'M' not in sh.split('-')[0]: g='f'
                if g is None: raise Exception(('fin gender',sh,cellA,n))
                rows.append({'g':g,'n':n})
        terrains.append({'num':num,'rows':rows})
    SESS[tour].append({'salle':salle,'sheet':sh,'terrains':terrains})
for k in SESS: SESS[k].sort(key=lambda x: x['terrains'][0]['num'])
S['sessions']=SESS
json.dump(S, open(sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/struct2026.json','w'), ensure_ascii=False)
print('fin m', sorted(S['m']['fin'])); print('fin f', sorted(S['f']['fin']))
for k,v in SESS.items():
    for se in v: print(k, se['salle'], se['sheet'], [(t['num'], len(t['rows'])) for t in se['terrains']])

# ---- feuilles « AFF Finale » (après-midi du dimanche) : numéros de match sans le genre
SESS['fin2']=[]
seen={}
for sh in [n for n in XL.sheet_names() if n.startswith('AFF Finale')]:
    s, salle, heads = sheet_meta(sh)
    terrains=[]
    for (r,c,num) in heads:
        rows=[]
        for rr in range(r+1, s.nrows):
            v=str(s.cell_value(rr,c)).strip()
            m=re.match(r'Ma\w*\s+(\d+)', v)
            n = int(m.group(1)) if m else (60 if v.upper()=='FINALE' else None)
            if not n: continue
            k=seen.get(n,0); seen[n]=k+1
            # couleur de la case : rose = filles, bleu = garçons (sinon : 1re occurrence = garçons)
            xf=XL.xf_list[s.cell_xf_index(rr,c)]; rgb=XL.colour_map.get(xf.background.pattern_colour_index) or (255,255,255)
            if rgb[0]>rgb[2] and rgb[1]<200: g='f'
            elif rgb[2]>rgb[0] or (rgb[2]==255 and rgb[0]<255): g='m'
            else: g='m' if k==0 else 'f'
            rows.append({'g':g,'n':n})
        terrains.append({'num':num,'rows':rows})
    SESS['fin2'].append({'salle':salle,'sheet':sh,'terrains':terrains})
print('fin2', {n:k for n,k in sorted(seen.items())})
json.dump(S, open(sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/struct2026.json','w'), ensure_ascii=False)
# ordre (fait à la main dans l'Excel) des meilleurs 3es : sert à départager une égalité parfaite
for g,sh in (('m','Poules M'),('f','Poules F')):
    s=XL.sheet_by_name(sh)
    S[g]['b3_ordre']=[str(s.cell_value(r,9)).strip() for r in range(11,21)]
json.dump(S, open(sys.argv[1] if len(sys.argv)>1 else '/home/claude/work/struct2026.json','w'), ensure_ascii=False)
