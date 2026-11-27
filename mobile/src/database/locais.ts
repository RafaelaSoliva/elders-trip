import type { SQLiteDatabase } from 'expo-sqlite';

export type NovoLocal = {
    nome: string,
    endereco: string,
    latitude: number,
    longitude: number,
    image_uri?: string | null;
};

export async function adicionarLocal(db: SQLiteDatabase, local: NovoLocal) {
    await db.runAsync(
        'INSERT INTO locais (nome, endereco, latitude, longitude, image_uri) VALUES (?, ?, ?, ?, ?)',
        local.nome,
        local.endereco,
        local.latitude,
        local.longitude,
        local.image_uri ?? null
    );
}

export async function removerLocal(db: SQLiteDatabase, id: number) {
    await db.runAsync(
        'DELETE FROM LOCAIS WHERE id = ?', id
    );
}