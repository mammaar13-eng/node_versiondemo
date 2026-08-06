# node_versiondemo

A simple Node.js and Express site using Handlebars.

## Structure

- views/index.hbs
- app.js
- entries/example.json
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
