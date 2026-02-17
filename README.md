# E-commerce Web Application

A server-rendered full-stack e-commerce application built with Node.js, Express, MySQL, and EJS.  
This project was developed as part of my Web Application Development module and focuses on building a server-rendered e-commerce platform with database integration and authentication flow.


---

## 🚀 Features

- User authentication (login system)
- Product listing page
- Shopping cart functionality
- Order summary page
- Server-side rendering with EJS
- MySQL relational database integration
- MVC-inspired folder structure

---

## 🛠 Tech Stack

- Node.js
- Express.js
- MySQL
- EJS (Embedded JavaScript Templates)
- Vanilla JavaScript
- CSS
- AWS EC2 (deployment)

---

## 📁 Project Structure

```
app.js                → Main server entry point  
db/                   → Database connection logic  
views/                → EJS templates  
public/               → Static files (CSS, JS, images)  
database.sql          → Database schema  
```

---

## ⚙️ Installation

Clone the repository:

```
git clone git@github.com:AMPuig/ecommerce-web-app.git
```

Install dependencies:

```
npm install
```

Create a `.env` file and configure:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=ecommerce
```

Start the application:

```
node app.js
```

---

## 🎓 What I Learned

- Structuring a Node.js application using separation of concerns
- Connecting Express with a MySQL relational database
- Implementing server-side rendering using EJS
- Managing authentication flow
- Deploying a Node.js application on AWS EC2
- Using Git and SSH for professional version control workflow

---

## 📌 Future Improvements

- Add JWT-based authentication
- Improve UI responsiveness
- Add product filtering & search
- Integrate payment gateway
