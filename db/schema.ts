import { mysqlTable, varchar,text, int, timestamp } from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const users = mysqlTable("user", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`(UUID())`),
  name: varchar("name", { length: 255 }).notNull(),
  role: varchar("role", { length: 50 }).notNull().default("staff"),
  email: varchar("email", { length: 255 }).unique().notNull(),
  foto_profile: text("foto_profile"),
  username: varchar("username", { length: 255 }).unique().notNull(),
  password: varchar("password", { length: 255 }).notNull(),
  createdAt: timestamp("create_at").defaultNow(),
});
export const categories = mysqlTable("categories", {
  // Database akan otomatis mengisi UUID jika tidak kita kirimkan
  id: varchar("id", { length: 36 }).primaryKey().default(sql`(UUID())`),
  name: varchar("name", { length: 255 }).notNull(),
  code: varchar("code", { length: 50 }),
  createdAt: timestamp("create_at").defaultNow(),
});

export const history_stok = mysqlTable("history_stok", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`(UUID())`),
  user_id: varchar("user_id", { length: 36 }),
  stok_id: varchar("stok_id", { length: 36 }).references(() => stok.id),
});

export const gondolas = mysqlTable("gondolas", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`(UUID())`),
  code: varchar("code", { length: 50 }).notNull(), // Contoh: "A-01"
  desc: text("desc"), // Deskripsi lokasi rak
  createdAt: timestamp("create_at").defaultNow(),
});

export const stok = mysqlTable("stok", {
  id: varchar("id", { length: 36 }).primaryKey().default(sql`(UUID())`),
  category_id: varchar("catagory_id", { length: 36 }).references(() => categories.id),
  gondola_id: varchar("gondola_id", { length: 36 }).references(() => gondolas.id),
  name: varchar("name", { length: 255 }).notNull(),
  countIn: int("count_in").default(0),
  countOut: int("count_out").default(0),
  status: varchar("status", { length: 50 }),
  expiredAt: timestamp("expired_at"),
  image: varchar("image", { length: 500 }), 
  createdAt: timestamp("create_at").defaultNow(),
});