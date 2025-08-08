/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./backend/pages/**/*.html",
    "./backend/controllers/**/*.js",
    "./backend/routes/**/*.js",
    "./backend/models/**/*.js",
    "./backend/middleware/**/*.js"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}