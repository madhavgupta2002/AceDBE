import http.server,functools,time
class H(http.server.SimpleHTTPRequestHandler):
    def end_headers(s):
        s.send_header('Access-Control-Allow-Origin',s.headers.get('Origin') if s.headers.get('Origin') in ('https://studio.youtube.com','https://www.youtube.com') else 'null');s.send_header('Access-Control-Allow-Private-Network','true');super().end_headers()
    def log_message(s,*a): pass
    def do_GET(s):
        if s.path.startswith('/tick'):
            time.sleep(.15);s.send_response(204);s.end_headers()
        else: super().do_GET()
    def do_OPTIONS(s): s.send_response(204);s.end_headers()
http.server.ThreadingHTTPServer(('127.0.0.1',8791),functools.partial(H,directory='/tmp/srtsrv/files')).serve_forever()
