import { db, DB, ID, Query, Permission, Role } from "./appwrite";

const list = async (tableId, queries) =>
  (await db.listRows({ databaseId: DB, tableId, queries: [...queries, Query.limit(100)] })).rows;

export async function getMyCourses(studentId) {
  const enrolled = await list("enrollments", [Query.equal("studentId", studentId)]);
  if (!enrolled.length) return [];
  return list("courses", [Query.equal("$id", enrolled.map((e) => e.courseId))]);
}

export async function getCourse(courseId, studentId) {
  const mine = await getMyCourses(studentId);
  const course = mine.find((c) => c.$id === courseId);
  if (!course) return null;
  const q = [Query.equal("courseId", courseId), Query.orderAsc("week")];
  const [videos, slides, assignments] = await Promise.all(
    ["videos", "slides", "assignments"].map((t) => list(t, q))
  );
  return { course, videos, slides, assignments };
}

export const getComments = (videoId) =>
  list("comments", [Query.equal("videoId", videoId), Query.orderDesc("$createdAt")]);

export const addComment = (data) =>
  db.createRow({
    databaseId: DB, tableId: "comments", rowId: ID.unique(), data,
    permissions: [Permission.delete(Role.user(data.userId))],
  });
  export const getCounts = (courseId) =>
  Promise.all(["videos", "slides", "assignments"].map(async (t) =>
    (await list(t, [Query.equal("courseId", courseId)])).length
  ));