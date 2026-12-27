import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

//where the files are on my system.
const dbPath = fileURLToPath(new URL("../../db/pokemon.db", import.meta.url));
const schemaPath = fileURLToPath(new URL("../../db/schema.sql", import.meta.url));

//open or create the database
export const db = new DatabaseSync(dbPath);
db.exec("PRAGMA foreign_keys = ON;");

//run schema to create table
db.exec(readFileSync(schemaPath, "utf-8"));
