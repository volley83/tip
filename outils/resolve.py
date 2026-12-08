import openpyxl, re, sys, json, os
from openpyxl.utils import column_index_from_string, get_column_letter
WB = openpyxl.load_workbook(os.environ.get('TIP_XLSX','/home/claude/work/TIP2026.xlsx'))
NAMES = {
 ('m','t1'): ["Ervean N'Gapeth",'Benjamin Toniutti','Timothée Carle','Barthélémy Chinenyeze','Trévor Clévenot','Antoine Brizard','Jenia Grebennikov','Joris Seddik','Jean Patry','Kevin Tillie'],
 ('m','t2'): ['Tomasz Fornal','Alessandro Michieletto','Yuki Ishikawa','Taylor Averill','Wilfredo Leon','Toncek Stern','Wallace De Souza','Nimir Abdel-Aziz','Pawel Zatorski','Simone Gianelli','Ricardo Lucarelli','Jakub Kochanowski'],
 ('f','t1'): ['Amandine Giardino','Amandha Sylves','Amélie Rotar','Juliette Gelin','Emilie Respaut','Maeva Schalk','Lucille Gicquel','Héléna Cazaute','Iman Ndiaye','Nina Stojilijkovic'],
 ('f','t2'): ['Gaby Guimaraes','Zhu Ting','Paola Egonu','Kathryn Plummer','Melissa Vargas','Joanna Wolosz','Monica De Gennaro','Sarina Koga','Isabelle Haak','Agnieszka Korneluk','Tijana Boskovic','Alessia Orro'],
}
POOLSHEET = {}
for (g,t),l in NAMES.items():
    for i,n in enumerate(l): POOLSHEET[n]=(g,t,i)
REF = re.compile(r"^=\s*(?:'((?:[^']|'')+)'|([A-Za-z0-9_+\-]+))?!?\$?([A-Z]{1,3})\$?(\d+)(?::\$?[A-Z]{1,3}\$?\d+)?$")
def parse_ref(v, cursheet):
    if not isinstance(v,str): return None
    v=v.strip()
    m = re.match(r"^=\s*'((?:[^']|'')+)'!\$?([A-Z]{1,3})\$?(\d+)(?::\$?[A-Z]{1,3}\$?\d+)?$", v)
    if m: return (m.group(1).replace("''","'"), m.group(2), int(m.group(3)))
    m = re.match(r"^=\s*([A-Za-z][A-Za-z0-9_]*)!\$?([A-Z]{1,3})\$?(\d+)$", v)
    if m: return (m.group(1), m.group(2), int(m.group(3)))
    m = re.match(r"^=\s*\$?([A-Z]{1,3})\$?(\d+)(?::\$?[A-Z]{1,3}\$?\d+)?$", v)
    if m: return (cursheet, m.group(1), int(m.group(2)))
    return None

def poules_pos(sheet, col, row):
    g = 'm' if sheet=='Poules M' else 'f'
    if col=='J' and 12<=row<=21: return ('best3',g,row-11)
    if col not in 'CDEFG': return None
    c = column_index_from_string(col)-3  # C=0
    if 14<=row<=17 and g=='m' or (g=='f' and 14<=row<=17): return ('pos',g,'t1',c,row-14)
    if 20<=row<=23: return ('pos',g,'t1',5+c,row-20)
    if 31<=row<=33: return ('pos',g,'t2',c,row-31)
    if 36<=row<=38: return ('pos',g,'t2',4+c,row-36)
    if 43<=row<=46: return ('pos',g,'t2',8+c,row-43)
    if 12<=row<=21 and col=='J': return ('best3',g,row-11)
    return None

def resolve(sheet, col, row, depth=0):
    """Return a source descriptor for a cell"""
    if depth>30: return ('?',sheet,col,row)
    ws = WB[sheet]; v = ws[f'{col}{row}'].value
    # Poules sheets
    if sheet in ('Poules M','Poules F'):
        p = poules_pos(sheet,col,row)
        if p and p[0]=='best3': return p
        r = parse_ref(v, sheet)
        if p and p[2]=='t1' and not r: return p  # T1 entry: a team name
        if r: 
            sub = resolve(*r, depth+1)
            return sub if not p else (p if sub[0]=='?' else sub)
        return p or ('val',v)
    if sheet in POOLSHEET:
        g,t,i = POOLSHEET[sheet]
        size = 4 if (t=='t1' or i>=8) else 3
        if col=='C':
            if size==4 and 38<=row<=41: return ('rank',g,t,i,row-37)
            if size==3 and 32<=row<=34: return ('rank',g,t,i,row-31)
        r = parse_ref(v, sheet)
        if r: return resolve(*r, depth+1)
        return ('val',v)
    r = parse_ref(v, sheet)
    if r: return resolve(*r, depth+1)
    return ('val', v)

def resolve_pos(sheet, col, row, depth=0):
    """Follow refs until a cell of the Poules sheets; return its position (pool slot)"""
    if depth>30: return ('?',)
    if sheet in ('Poules M','Poules F'):
        p = poules_pos(sheet,col,row)
        if p and p[0]=='pos': return p
    r = parse_ref(WB[sheet][f'{col}{row}'].value, sheet)
    if r: return resolve_pos(*r, depth+1)
    return ('val',)
