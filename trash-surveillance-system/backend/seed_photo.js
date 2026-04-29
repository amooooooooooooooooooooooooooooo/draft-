const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// 指向你的資料庫檔案
const dbPath = path.resolve(__dirname, './data/trash_surveillance.db');
const db = new sqlite3.Database(dbPath);

// 假資料設定
// image_url 必須對應到你 uploads 資料夾裡真實存在的檔名
// 假設你手動放了一張 123.jpg 進去 backend/uploads/
const imageUrl = '/uploads/123.jpg'; 
const photoDate = new Date().toISOString();

db.serialize(() => {
  const stmt = db.prepare("INSERT INTO photos (image_url, photo_date, created_at) VALUES (?, ?, ?)");
  stmt.run(imageUrl, photoDate, photoDate, function(err) {
    if (err) {
      console.error("❌ 插入失敗:", err.message);
    } else {
      console.log(`✅ 成功！已手動在資料庫新增照片記錄，ID: ${this.lastID}`);
    }
  });
  stmt.finalize();
});

db.close();