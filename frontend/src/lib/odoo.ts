/**
 * Odoo JSON-RPC Client
 * Conector minimalista para arquitectura Headless
 */

interface OdooResponse<T> {
  jsonrpc: string;
  id: number;
  result?: T;
  error?: {
    code: number;
    message: string;
    data: any;
  };
}

export async function odooCall<T>(model: string, method: string, args: any[] = [], kwargs: any = {}): Promise<T> {
  const url = process.env.ODOO_URL || 'http://localhost:8069';
  const db = process.env.ODOO_DB || process.env.DATABASE_NAME;
  const username = process.env.ODOO_USERNAME || process.env.DIPROMAS_USER;
  const password = process.env.ODOO_PASSWORD || process.env.DIPROMAS_PASSWORD;

  if (!url || !db || !username || !password) {
    throw new Error('Faltan credenciales de Odoo en el archivo .env');
  }

  // 1. Obtener UID (Autenticación)
  const authBody = {
    jsonrpc: "2.0",
    method: "call",
    params: {
      service: "common",
      method: "authenticate",
      args: [db, username, password, {}]
    },
    id: Date.now()
  };

  const authRes = await fetch(`${url}/jsonrpc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(authBody)
  });

  const authJson: OdooResponse<number> = await authRes.json();
  const uid = authJson.result;

  if (!uid) {
    throw new Error('Fallo de autenticación en Odoo: ' + JSON.stringify(authJson.error));
  }

  // 2. Ejecutar comando
  const executeBody = {
    jsonrpc: "2.0",
    method: "call",
    params: {
      service: "object",
      method: "execute_kw",
      args: [db, uid, password, model, method, args, kwargs]
    },
    id: Date.now() + 1
  };

  const executeRes = await fetch(`${url}/jsonrpc`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(executeBody)
  });

  const executeJson: OdooResponse<T> = await executeRes.json();

  if (executeJson.error) {
    throw new Error(`Error en Odoo (${model}.${method}): ` + executeJson.error.message);
  }

  return executeJson.result as T;
}

/**
 * Helpers específicos para Ingeniería y Arte
 */

export const getEngineeringProjects = () => 
  odooCall<any[]>('project.project', 'search_read', [[]], { fields: ['name', 'display_name', 'description'] });

export const getArtProducts = () => 
  odooCall<any[]>('product.template', 'search_read', [[['sale_ok', '=', true]]], { fields: ['name', 'list_price', 'image_1920'] });
