const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const dbFile = process.env.DB_FILE || path.join(__dirname, '../../data/trash_surveillance.db');
const dbDir = path.dirname(dbFile);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

const db = new sqlite3.Database(dbFile, (error) => {
  if (error) {
    console.error('SQLite open error:', error);
    process.exit(1);
  }
  console.log('SQLite database opened at', dbFile);
});

const originalClose = db.close.bind(db);

const query = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    const normalized = sql.trim().split(' ')[0].toUpperCase();
    if (normalized === 'SELECT') {
      db.all(sql, params, (err, rows) => {
        if (err) return reject(err);
        resolve({ rows });
      });
    } else {
      db.run(sql, params, function (err) {
        if (err) return reject(err);
        resolve({ rows: [], lastID: this.lastID, changes: this.changes });
      });
    }
  });
};

const get = (sql, params = []) => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) return reject(err);
      resolve(row);
    });
  });
};

db.query = query;
db.get = get;

db.close = () => {
  return new Promise((resolve, reject) => {
    originalClose((err) => {
      if (err) return reject(err);
      resolve();
    });
  });
};

module.exports = db;
