import { Client, Account, TablesDB, Storage, ID, Query, Permission, Role } from "appwrite";

const env = import.meta.env;
const client = new Client()
  .setEndpoint(env.VITE_APPWRITE_ENDPOINT)
  .setProject(env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const db = new TablesDB(client);
export const storage = new Storage(client);
export const DB = env.VITE_APPWRITE_DB_ID;
export const BUCKET = env.VITE_APPWRITE_BUCKET_ID;
export const fileUrl = (fileId) => storage.getFileView({ bucketId: BUCKET, fileId });
export { ID, Query, Permission, Role };