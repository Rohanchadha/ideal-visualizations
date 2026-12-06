/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { istDate } from './src/config/publishDate.js'

// Blog posts dated after this day stay hidden. Override to preview the schedule,
// e.g. VITE_PUBLISH_DATE=2027-01-31 npm run build.
process.env.VITE_PUBLISH_DATE ||= istDate()

// https://vite.dev/config/
export default defineConfig(({ isPreview }) => ({
  plugins: [react(), tailwindcss()],
  appType: isPreview ? 'mpa' : 'spa',
}))
