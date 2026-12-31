import pg from 'pg';
const { Pool } = pg;
if (!process.env.DATABASE_URL) throw new Error('缺少 DATABASE_URL。請先在 Render 設定 PostgreSQL 連線字串。');
export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_SSL === 'disable' ? false : { rejectUnauthorized: false },
  max: 5, idleTimeoutMillis: 30000, connectionTimeoutMillis: 10000,
});
export async function initDatabase() {
  await pool.query(`CREATE TABLE IF NOT EXISTS user_memories (
    id BIGSERIAL PRIMARY KEY,
    guild_id TEXT NOT NULL DEFAULT 'dm',
    user_id TEXT NOT NULL,
    content TEXT NOT NULL CHECK (char_length(content) <= 1000),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`);
  await pool.query('CREATE INDEX IF NOT EXISTS user_memories_owner_idx ON user_memories (guild_id, user_id, created_at DESC)');
}
export async function getUserMemories(guildId,userId,limit=20) {
  const r=await pool.query('SELECT id,content,created_at FROM user_memories WHERE guild_id=$1 AND user_id=$2 ORDER BY created_at DESC LIMIT $3',[guildId??'dm',userId,limit]);
  return r.rows;
}
export async function saveUserMemory(guildId,userId,content) {
  const r=await pool.query('INSERT INTO user_memories (guild_id,user_id,content) VALUES ($1,$2,$3) RETURNING id,content,created_at',[guildId??'dm',userId,content]);
  return r.rows[0];
}
export async function deleteUserMemory(guildId,userId,memoryId) {
  const r=await pool.query('DELETE FROM user_memories WHERE id=$1 AND guild_id=$2 AND user_id=$3 RETURNING id',[memoryId,guildId??'dm',userId]);
  return r.rowCount>0;
}
