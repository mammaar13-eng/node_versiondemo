# node_versiondemo

A simple Node.js and Express site using Handlebars.

## Structure

- views/index.hbs
- index.js
- entries/example.json
- vercel.json
- README.md

## Run

1. Install dependencies:
   npm install
2. Start the server:
   npm start
3. Open:
   http://localhost:3000

## How it works

The app reads every `.json` file in `entries/`, parses each file, and displays the `name` and `message` values on the homepage.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import the project in Vercel.
3. Keep the default build settings (Vercel uses `vercel.json`).

`vercel.json` maps all routes to `index.js`, which exports the Express app for serverless execution.
