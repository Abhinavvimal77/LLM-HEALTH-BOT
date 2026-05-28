import http.server
import json
import urllib.request
import urllib.error
import os
from dotenv import load_dotenv

load_dotenv()

GROQ_API_KEY = os.getenv('GROQ_API_KEY')

class Handler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            body = self.rfile.read(content_length)
            
            try:
                data = json.loads(body)
                
                # Call Groq API
                groq_request = urllib.request.Request(
                    'https://api.groq.com/openai/v1/chat/completions',
                    data=json.dumps(data).encode(),
                    headers={
                        'Authorization': f'Bearer {GROQ_API_KEY}',
                        'Content-Type': 'application/json'
                    }
                )
                
                with urllib.request.urlopen(groq_request) as response:
                    response_data = response.read()
                    self.send_response(200)
                    self.send_header('Content-type', 'application/json')
                    self.send_header('Access-Control-Allow-Origin', '*')
                    self.end_headers()
                    self.wfile.write(response_data)
                    
            except urllib.error.HTTPError as e:
                error_body = e.read().decode()
                print(f"Groq API Error: {error_body}")
                self.send_response(e.code)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(error_body.encode())
                
            except Exception as e:
                print(f"Server Error: {str(e)}")
                self.send_response(500)
                self.send_header('Content-type', 'application/json')
                self.end_headers()
                self.wfile.write(json.dumps({'error': str(e)}).encode())
        else:
            super().do_GET()
    
    def do_GET(self):
        if self.path == '/':
            self.path = '/index.html'
        return super().do_GET()

if __name__ == '__main__':
    print("""
╔════════════════════════════════════════╗
║     🏥 HealthBot Server Running 🏥     ║
╚════════════════════════════════════════╝

📍 Local: http://localhost:8000

✨ Features:
  ✅ Frontend served from localhost
  ✅ Backend API proxy (/api/chat)
  ✅ Groq API key hidden in .env file

💡 Make sure:
  1. .env file has GROQ_API_KEY
  2. Python 3 installed
  3. Don't commit .env to git

Press CTRL+C to stop the server
════════════════════════════════════════
    """)
    
    server = http.server.HTTPServer(('localhost', 8000), Handler)
    server.serve_forever()
