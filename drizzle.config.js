/** @type {import('drizzle-kit').Config} */
export default {
  schema: './configs/schema.js',
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_YdqD0KlhSky4@ep-aged-night-a15f7r88-pooler.ap-southeast-1.aws.neon.tech/Ai-short-video-generator?sslmode=require&channel_binding=require',
  },
};