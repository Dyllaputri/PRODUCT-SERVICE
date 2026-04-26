# Microservices Product System

Project ini adalah implementasi sistem microservices sederhana yang terdiri dari API Gateway, Product Service, User Service, dan Media Service.

## Features
- CRUD Product
- CRUD User
- Upload Media
- API Gateway routing

## Architecture
API Gateway digunakan sebagai pintu masuk semua request dan akan meneruskan ke masing-masing service.

## Tech Stack
- Node.js
- Express.js
- Sequelize
- MySQL

## API Product
- GET /product
- GET /product/:id
- POST /product
- PUT /product/:id
- DELETE /product/:id
