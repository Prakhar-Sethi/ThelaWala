import {
  mysqlTable,
  varchar,
  text,
  boolean,
  int,
  timestamp,
} from 'drizzle-orm/mysql-core';

// ─── BetterAuth required tables ───────────────────────────────────────────────
export const user = mysqlTable('user', {
  id: varchar('id', { length: 36 }).primaryKey(),
  name: varchar('name', { length: 255 }).notNull(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  emailVerified: boolean('email_verified').notNull().default(false),
  image: varchar('image', { length: 512 }),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

export const session = mysqlTable('session', {
  id: varchar('id', { length: 36 }).primaryKey(),
  expiresAt: timestamp('expires_at').notNull(),
  token: varchar('token', { length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
  ipAddress: varchar('ip_address', { length: 255 }),
  userAgent: text('user_agent'),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
});

export const account = mysqlTable('account', {
  id: varchar('id', { length: 36 }).primaryKey(),
  accountId: varchar('account_id', { length: 255 }).notNull(),
  providerId: varchar('provider_id', { length: 255 }).notNull(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .references(() => user.id, { onDelete: 'cascade' }),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  idToken: text('id_token'),
  accessTokenExpiresAt: timestamp('access_token_expires_at'),
  refreshTokenExpiresAt: timestamp('refresh_token_expires_at'),
  scope: text('scope'),
  password: text('password'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

export const verification = mysqlTable('verification', {
  id: varchar('id', { length: 36 }).primaryKey(),
  identifier: varchar('identifier', { length: 255 }).notNull(),
  value: varchar('value', { length: 255 }).notNull(),
  expiresAt: timestamp('expires_at').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow().onUpdateNow(),
});

// ─── Vendor profile ────────────────────────────────────────────────────────────
export const vendor = mysqlTable('vendor', {
  id: varchar('id', { length: 36 }).primaryKey(),
  userId: varchar('user_id', { length: 36 })
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: 'cascade' }),
  stallName: varchar('stall_name', { length: 255 }).notNull(),
  ownerName: varchar('owner_name', { length: 255 }).notNull(),
  photoUrl: varchar('photo_url', { length: 512 }),
  coverPhotoUrl: varchar('cover_photo_url', { length: 512 }),
  foodCategory: varchar('food_category', { length: 100 }).notNull(),
  specialityDishes: text('speciality_dishes').notNull(),
  locationArea: varchar('location_area', { length: 255 }).notNull(),
  whatsappNumber: varchar('whatsapp_number', { length: 20 }).notNull(),
  openingTime: varchar('opening_time', { length: 10 }).notNull(),
  closingTime: varchar('closing_time', { length: 10 }).notNull(),
  isOpen: boolean('is_open').notNull().default(false),
  todayMenu: text('today_menu'),
  avgOrderValue: int('avg_order_value').notNull().default(80),
  setupComplete: boolean('setup_complete').notNull().default(false),
  createdAt: timestamp('created_at').notNull().defaultNow(),
  updatedAt: timestamp('updated_at').notNull().defaultNow().onUpdateNow(),
});

// ─── Analytics (daily page views + WhatsApp taps) ─────────────────────────────
export const vendorAnalytics = mysqlTable('vendor_analytics', {
  id: int('id').primaryKey().autoincrement(),
  vendorId: varchar('vendor_id', { length: 36 })
    .notNull()
    .references(() => vendor.id, { onDelete: 'cascade' }),
  date: varchar('date', { length: 10 }).notNull(), // YYYY-MM-DD
  pageViews: int('page_views').notNull().default(0),
  whatsappTaps: int('whatsapp_taps').notNull().default(0),
});

// ─── Orders (WhatsApp inquiry log) ────────────────────────────────────────────
export const vendorOrder = mysqlTable('vendor_order', {
  id: int('id').primaryKey().autoincrement(),
  vendorId: varchar('vendor_id', { length: 36 })
    .notNull()
    .references(() => vendor.id, { onDelete: 'cascade' }),
  customerName: varchar('customer_name', { length: 255 }).notNull().default('Customer'),
  itemOrdered: text('item_ordered').notNull(),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});

// ─── Reviews ──────────────────────────────────────────────────────────────────
export const vendorReview = mysqlTable('vendor_review', {
  id: int('id').primaryKey().autoincrement(),
  vendorId: varchar('vendor_id', { length: 36 })
    .notNull()
    .references(() => vendor.id, { onDelete: 'cascade' }),
  reviewerName: varchar('reviewer_name', { length: 255 }).notNull(),
  rating: int('rating').notNull(), // 1-5
  comment: text('comment'),
  createdAt: timestamp('created_at').notNull().defaultNow(),
});
