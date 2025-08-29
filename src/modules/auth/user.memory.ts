import bcrypt from "bcryptjs";

type User = { id: string; email: string; passwordHash: string; name: string };


const passwordHash = bcrypt.hashSync("123456", 10);

export const usersMemory: User[] = [
  { id: "1", email: "admin@condominio.com", passwordHash, name: "Admin" },
];

export const findUserByEmail = (email: string) => usersMemory.find(u => u.email === email);