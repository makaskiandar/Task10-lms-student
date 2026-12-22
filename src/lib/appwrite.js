import { Client, Account, TablesDB, Storage, ID, Query, Permission, Role } from "appwrite";

const env = import.meta.env;
const client = new Client()
  .setEndpoint(env.VITE_APPWRITE_ENDPOINT)
  .setProject(env.VITE_APPWRITE_PROJECT_ID);

// paste your real Table IDs between the quotes
const TABLE_IDS = {
  students: "6b2a7aab001655f42878",
  courses: "6b2a7b8a00242e55bfd6",
  enrollments: "6b2a7bef001d0dcb5dbd",
  videos: "6b2a7c2e000e2a6401a2",
  slides: "6b2a7cdb0017412f9a0f",
  assignments: "6b2a7d1a000406e8a20d",
  comments: "6b2a7d750023f42666d9",
};

const tables = new TablesDB(client);
const call = (method) => (params) =>
  tables[method]({ ...params, tableId: TABLE_IDS[params.tableId] || params.tableId });

export const db = {
  listRows: call("listRows"),
  getRow: call("getRow"),
  createRow: call("createRow"),
  updateRow: call("updateRow"),
  deleteRow: call("deleteRow"),
};

export const account = new Account(client);
export const storage = new Storage(client);
export const DB = env.VITE_APPWRITE_DB_ID;
export const BUCKET = env.VITE_APPWRITE_BUCKET_ID;
export const fileUrl = (fileId) => storage.getFileView({ bucketId: BUCKET, fileId });
export { ID, Query, Permission, Role };