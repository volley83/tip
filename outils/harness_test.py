# Playwright harness: serves the TIP site and replays Supabase calls on the local Postgres as role anon
import json, subprocess, re, sys, threading, http.server, socketserver, functools, os
def sql(q):
    r = subprocess.run(['su','postgres','-c',"psql -h /var/lib/postgresql -p 54329 -At -v ON_ERROR_STOP=1 -q"], input='set role anon;\n'+q, capture_output=True, text=True)
    if r.returncode: raise RuntimeError(r.stderr.strip().split('ERROR:')[-1].strip())
    return r.stdout.strip()
def lit(v):
    if isinstance(v,(dict,list)): v=json.dumps(v)
    if isinstance(v,bool): v='true' if v else 'false'
    return "'"+str(v).replace("'","''")+"'"
def handle(route, request):
    url = request.url
    path = url.split('/rest/v1/',1)[1]
    try:
        if path.startswith('rpc/'):
            fn = path[4:].split('?')[0]
            args = json.loads(request.post_data or '{}')
            a = ', '.join(f'{k} => {lit(json.dumps(v) if (k=="v" and isinstance(v,str)) else v)}' for k,v in args.items())
            out = sql(f"select coalesce(json_agg(t),'[]') from {fn}({a}) t;")
            data = json.loads(out)
            if sql(f"select bool_or(proretset) from pg_proc where proname='{fn}';") != 't':
                data = data[0] if data else None
            route.fulfill(status=200, content_type='application/json', body=json.dumps(data))
        elif path.startswith('site_settings'):
            out = sql("select coalesce(json_agg(t),'[]') from (select key,value from site_settings) t;")
            route.fulfill(status=200, content_type='application/json', body=out)
        elif path.startswith('tip_terrain_etat'):
            out = sql("select coalesce(json_agg(t),'[]') from (select cle,etat from tip_terrain_etat) t;")
            route.fulfill(status=200, content_type='application/json', body=out)
        elif path.startswith('scores'):
            if request.method=='GET':
                out = sql("select coalesce(json_agg(t),'[]') from scores t;") if HAS_SCORES else '[]'
                route.fulfill(status=200, content_type='application/json', body=out)
            else:
                route.fulfill(status=201, body='')
        else:
            route.fulfill(status=200, content_type='application/json', body='[]')
    except Exception as e:
        route.fulfill(status=400, content_type='application/json', body=json.dumps({'message':str(e)}))
HAS_SCORES = False
def serve(dirpath, port=8765):
    h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=dirpath)
    h.log_message = lambda *a: None
    socketserver.TCPServer.allow_reuse_address = True
    srv = socketserver.TCPServer(('127.0.0.1', port), h)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv
