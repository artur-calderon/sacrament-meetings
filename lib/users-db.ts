import { databaseConnection } from "./neon";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
}

export async function getUserByEmail(email: string): Promise<User | null> {
  const users = await databaseConnection`
    SELECT id, name, email, password
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `;

  return (users[0] as User) ?? null;
}
