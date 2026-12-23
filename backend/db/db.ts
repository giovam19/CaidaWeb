import { neon } from '@neondatabase/serverless';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
    throw new Error("Falta configurar DATABASE_URL para conectar con Neon.");
}

const sql = neon(databaseUrl);

async function query(text: string, params: any[] = []) {
    return sql.query(text, params);
}

export = {
    query
};