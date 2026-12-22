import { account, db, storage, DB, BUCKET, ID, Permission, Role } from "./appwrite";

export async function login(email, password) {
  await account.deleteSession({ sessionId: "current" }).catch(() => {});
  return account.createEmailPasswordSession({ email, password });
}
export const logout = () => account.deleteSession({ sessionId: "current" });

export async function register({ email, password, photo, ...profile }) {
  await account.create({ userId: ID.unique(), email, password, name: profile.name });
  await login(email, password);
  const user = await account.get();
  const photoId = photo
    ? (await storage.createFile({ bucketId: BUCKET, fileId: ID.unique(), file: photo })).$id
    : "";
  await db.createRow({
    databaseId: DB, tableId: "students", rowId: user.$id,
    data: { ...profile, email, photoId },
    permissions: [Permission.read(Role.user(user.$id)), Permission.update(Role.user(user.$id))],
  });
}

export async function getStudent() {
  const user = await account.get();
  return db.getRow({ databaseId: DB, tableId: "students", rowId: user.$id });
}