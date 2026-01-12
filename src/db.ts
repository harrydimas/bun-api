import { SQL } from 'bun'
import { drizzle } from 'drizzle-orm/bun-sql'

const client = new SQL(Bun.env.DATABASE_URL || 'postgres://postgres@localhost:5432/postgres')
export const db = drizzle(client)
