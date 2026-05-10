import xmlrpc.client
import os
from dotenv import load_dotenv

# Cargar variables de entorno desde el archivo .env
load_dotenv()

# Configuración de Dipromas.com.ar
url = os.getenv('DIPROMAS_URL', 'https://dipromas.com.ar')
db = os.getenv('DIPROMAS_DB')
username = os.getenv('DIPROMAS_USER')
password = os.getenv('DIPROMAS_PASSWORD')

def test_connection():
    if not all([db, username, password]):
        print("Error: Faltan variables de entorno en el archivo .env (DIPROMAS_DB, DIPROMAS_USER, DIPROMAS_PASSWORD)")
        return

    try:
        print(f"Intentando conectar a {url}...")
        common = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/common')
        uid = common.authenticate(db, username, password, {})
        
        if uid:
            print(f"Conexión exitosa. UID del usuario: {uid}")
            models = xmlrpc.client.ServerProxy(f'{url}/xmlrpc/2/object')
            company = models.execute_kw(db, uid, password, 'res.company', 'read', [[1]], {'fields': ['name']})
            print(f"Compañía en Dipromas: {company[0]['name']}")
        else:
            print("Error: No se pudo autenticar. Verifica las credenciales en tu .env.")
            
    except Exception as e:
        print(f"Error de conexión: {e}")

if __name__ == "__main__":
    test_connection()
