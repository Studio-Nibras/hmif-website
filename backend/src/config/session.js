require("dotenv").config();

const mysql = require("mysql2/promise");
const session = require("express-session");
const MySQLStore = require("express-mysql-session")(session);

// Pool khusus session dengan koneksi TLS ke TiDB
const sessionConnection = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined,
  waitForConnections: true,
  connectionLimit: 1,
  queueLimit: 0,
});

const sessionStore = new MySQLStore(
  {
    createDatabaseTable: true,
    clearExpired: true,
    checkExpirationInterval: 15 * 60 * 1000,
  },
  sessionConnection,
);

sessionStore
  .onReady()
  .then(() => {
    console.log("MySQL session store ready");
  })
  .catch((error) => {
    console.error("MySQL session store failed:", error);
  });

const sessionMiddleware = session({
  name: "hmif.sid",
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 1000 * 60 * 60 * 8,
  },
});

module.exports = {
  sessionMiddleware,
  sessionStore,
};
