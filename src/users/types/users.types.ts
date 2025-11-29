/* eslint-disable prettier/prettier */
import { InferInsertModel, InferSelectModel } from "drizzle-orm";
import { userTable } from "../users.schema";



export type User = InferSelectModel<typeof userTable>
export type CreateUser = InferInsertModel<typeof userTable>