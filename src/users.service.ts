// import { sql } from 'bun'
import { db } from './db'
import { users, type UserRequest } from './users.entity'
import { and, eq, isNull } from 'drizzle-orm'

async function getUsers() {
  // return sql`SELECT id, name, email, created_at, updated_at FROM users WHERE deleted_at IS NULL`.then((datas) => datas || null);
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(isNull(users.deletedAt))
}

async function getUser(id: number) {
  // return sql`SELECT id, name, email, created_at, updated_at FROM users WHERE id = ${id} AND deleted_at IS NULL`.then((datas) => datas[0] || null);
  return db
    .select({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .from(users)
    .where(and(eq(users.id, id), isNull(users.deletedAt)))
    .then((datas) => datas[0] || null)
}

async function addUser(userRequest: UserRequest) {
  const { name, email } = userRequest
  // return sql`INSERT INTO users (name, email, created_at, updated_at) VALUES (${name}, ${email}, NOW(), NOW()) RETURNING id, name, email, created_at, updated_at`.then((datas) => datas[0] || null);
  return db
    .insert(users)
    .values({
      name,
      email,
    })
    .returning({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .then((datas) => datas[0] || null)
}

async function updateUser(id: number, userRequest: UserRequest) {
  const { name, email } = userRequest
  // return sql`UPDATE users SET name = ${name}, email = ${email}, updated_at = NOW() WHERE id = ${id} RETURNING id, name, email, created_at, updated_at`.then((datas) => datas[0] || null);
  const user = await getUser(id)
  if (!user) {
    return null
  }
  return db
    .update(users)
    .set({
      name,
      email,
      updatedAt: new Date(),
    })
    .where(eq(users.id, id))
    .returning({
      id: users.id,
      name: users.name,
      email: users.email,
      createdAt: users.createdAt,
      updatedAt: users.updatedAt,
    })
    .then((datas) => datas[0] || null)
}

async function deleteUser(id: number) {
  // sql`UPDATE users SET deleted_at = NOW() WHERE id = ${id}`;
  await db.update(users).set({ deletedAt: new Date() }).where(eq(users.id, id))
  return id
}

export { getUsers, getUser, addUser, updateUser, deleteUser }
