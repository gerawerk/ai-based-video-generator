import { boolean, json, pgTable, serial, text, varchar } from "drizzle-orm/pg-core";

export const Users = pgTable('users', {
  id: serial('id').primaryKey(),
  name: varchar('name', { notNull: true }),
  email: varchar('email', { notNull: true }),
  imageUrl: varchar('imageUrl'),
  subscription: boolean('subscription').default(false)
});
export const VideoData = pgTable('videoData', {
  id: serial('id').primaryKey(),
  script: text('script').notNull(),
  audioFileUrl: varchar('audioFileUrl').notNull(),
  captions: json('captions').notNull(),
  imageList: varchar('imageList').array().notNull(),
  createdBy: varchar('createdBy').notNull()
});
