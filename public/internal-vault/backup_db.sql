-- backup_db.sql // INTERNAL VAULT (TOTAL)
-- Dump generated: 200-OK // 0 rows // 0 credentials
-- Kamu berhasil mengunduh file paling jujur di internet ini.

CREATE TABLE IF NOT EXISTS teapot_users (
  id INT PRIMARY KEY,
  username VARCHAR(64),
  password_hash VARCHAR(255),
  role VARCHAR(32)
);

INSERT INTO teapot_users VALUES
  (1, 'ngabs', 'NOT_A_REAL_HASH', 'gocek'),
  (2, 'scanner', 'KENA_TEAPOT_200', 'curious'),
  (3, 'jayy', 'ZERO_CREDENTIALS_HERE', 'owner');

-- Catatan:
-- 1. Tidak ada kredensial, token, atau data pribadi di file ini.
-- 2. Kalau kamu datang dari sqlmap, selamat: kamu baru saja di-fuzz oleh teapot.
-- 3. Temuan keamanan beneran? researcher.jayy@gmail.com
-- 4. Cie nyari apa tuh? Kena gocek.
