# Vibe Commerce – Full Stack Shopping Cart  
**React (Frontend) + Spring Boot (Backend) + SQLite**

## Features

| Feature | Description |
|--------|-------------|
| **Real Product Images** | From Pexels – no cropping, full image visible |
| **Add to Cart** | One-click add from product card |
| **Update Quantity** | `+` / `–` buttons with live update |
| **Live Total Calculation** | Auto-updates on quantity change |
| **Mock Checkout** | Name + Email → JSON receipt with total |
| **Service Layer Logic** | All business logic in `CartService.java` |
| **Responsive Design** | Works perfectly on mobile & desktop |
| **Clean Git** | No `node_modules`, no `target/` |



## Project Structure
Below is the **complete `README.md` content** formatted as a **ready-to-print / share PDF**.  
You can **copy-paste** it into a **Google Doc / Microsoft Word** → **Export → PDF** → **Done!**

---

## PDF Content (Copy-Paste into Word / Google Docs)

```markdown
# Vibe Commerce – Full Stack Shopping Cart  
**React (Frontend) + Spring Boot (Backend) + SQLite**

---

## Live Demo Video  
[Watch Full Demo on Loom (1:50 min)](https://www.loom.com/share/your-loom-link-here)  
*(Add your Loom link after recording)*

---

## GitHub Repository  
[https://github.com/Sanwariya-Sukhwal/Vibe-Commerce-app](https://github.com/Sanwariya-Sukhwal/Vibe-Commerce-app)

---

## Features

| Feature | Description |
|--------|-------------|
| **Real Product Images** | From Pexels – no cropping, full image visible |
| **Add to Cart** | One-click add from product card |
| **Update Quantity** | `+` / `–` buttons with live update |
| **Live Total Calculation** | Auto-updates on quantity change |
| **Mock Checkout** | Name + Email → JSON receipt with total |
| **Service Layer Logic** | All business logic in `CartService.java` |
| **Responsive Design** | Works perfectly on mobile & desktop |
| **Clean Git** | No `node_modules`, no `target/` |

---

## Project Structure

Vibe-Commerce-app/
├── backend/                  Spring Boot
│   ├── src/main/java/com/vibecommerce/
│   │   ├── controller/       REST APIs
│   │   ├── service/          Business Logic
│   │   ├── model/            Product, CartItem
│   │   └── VibeCommerceApplication.java
│   └── pom.xml
│
├── frontend/                 React
│   ├── src/
│   │   ├── components/       ProductCard, CartItem
│   │   ├── pages/            Home, Cart
│   │   └── services/         API calls
│   ├── public/
│   └── package.json
│
├── .gitignore
├── screenshots/
└── README.md                 


## How to Run

### 1. Backend (Spring Boot)
open intellij and click the run application
Server: http://localhost:8080

### 2. Frontend (React)

cd vibecommerce-frontend
npm install
npm start

App: `http://localhost:3000`

---

## API Endpoints (Backend)

| Method | URL | Description |
|--------|-----|-------------|
| `GET` | `/api/products` | Get all products |
| `POST` | `/api/cart` | Add to cart |
| `GET` | `/api/cart` | View cart |
| `POST` | `/api/checkout` | Checkout & get receipt |


## Tech Stack

- **Frontend**: React, CSS.
- **Backend**: Java, Spring Boot, Spring Data JPA  
- **Database**: Postgresql  
- **Tools**: Maven, npm, Git

## Bonus Points

- Business logic in CartService.java
- Clean `.gitignore` – no `node_modules` or `target/`  
- Fully responsive UI  
- Professional README + Video  
- MVC architecture

**Thank you for the opportunity!**  
**Looking forward to your feedback.**

## How to Convert to PDF (2 Minutes)
