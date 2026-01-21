import sqlite3 from 'sqlite3';
import { open } from 'sqlite';
import { Database } from "sqlite";
import fs from 'fs';
import path from 'path';

const migrations: string[] = [
    'CREATE TABLE provider (id int, name varchar(255), isOnboarded boolean, portalLocation varchar(255), PRIMARY KEY (id));',
    'INSERT INTO provider (id, name, isOnboarded, portalLocation) VALUES (1, "Strayer University", true, "https://www.strayer.edu/");',
    'INSERT INTO provider (id, name, isOnboarded, portalLocation) VALUES (2, "Capella University", false, null);',
    'INSERT INTO provider (id, name, isOnboarded, portalLocation) VALUES (3, "Torrens University Australia", false, null);',

    `CREATE TABLE contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name VARCHAR(255),
        email VARCHAR(255),
        phone VARCHAR(50),
        state VARCHAR(50),
        company VARCHAR(255)
      );`
];

export const runDBMigrations = async (db: Database): Promise<Boolean> => {
    for (const stmt of migrations ) {
        await db.run(stmt);
    }

    return true;
}

export let db: Database<sqlite3.Database, sqlite3.Statement>;

(async () => {
    const runMigrations = !fs.existsSync('./db/assessment.db');

    // open the database
    db = await open({
      filename: './db/assessment.db',
      driver: sqlite3.Database
    })
  
    if (runMigrations) {
        await runDBMigrations(db);
    }
  })()
