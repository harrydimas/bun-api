import type { BunRequest } from 'bun'
import { addUser, deleteUser, getUser, getUsers, updateUser } from './users.service'
import type { UserRequest } from './users.entity';

export const usersRouter = {
  '/api/users': {
    GET: async () => Response.json({ status: 200, data: await getUsers() }),
    POST: async (req: BunRequest) => {
      const userRequest = (await req.json()) as UserRequest
      return Response.json({ status: 200, data: await addUser(userRequest) })
    },
  },
  '/api/users/:id': {
    GET: async (req: BunRequest) => {
      const id = req.params.id || 0
      return Response.json({ status: 200, data: await getUser(id as number) })
    },
    PUT: async (req: BunRequest) => {
      const id = req.params.id || 0
      const userRequest = (await req.json()) as UserRequest
      return Response.json({ status: 200, data: await updateUser(id as number, userRequest) })
    },
    DELETE: async (req: BunRequest) => {
      const id = req.params.id || 0
      await deleteUser(id as number)
      return Response.json({ status: 200 })
    },
  },
}
