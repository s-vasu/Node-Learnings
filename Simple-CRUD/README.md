# Simple CRUD POC (Node.js + TS + Sequelize + MySQL + MVC + EJS)

## Setup
1. `npm install`
2.  update or add `.env`, update DB creds (MySQL DB: crud_poc).
3. `npm run build`
4. `npm run dev`

## Test
- Browser: http://localhost:3000/users (list, create, edit, delete)
- http://localhost:3000/products

## MVC
- Models: Sequelize User/Product
- Views: EJS HTML forms/tables
- Controllers/Routes: Express

## DB
Sequelize syncs tables on start.
