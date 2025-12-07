🍽️ Cloud Kitchen – Food Ordering Frontend (React.js)

A fully functional, modern food ordering web app built using React, featuring:

🔐 Login / Signup

👤 Profile editing + address saving

🍔 Menu with categories

🔍 Search bar

🛒 Cart management

🧾 Order placement

🚚 Order status tracking (Placed → Preparing → Out for Delivery → Delivered)

🌙 Dark mode toggle

🔔 Toast notifications

LocalStorage-based persistence

This project mimics real-world apps like Swiggy / Zomato and is perfect for learning frontend architecture.


🚀 Features
🔐 Authentication

Signup

Login

Logout

Protected routes

Auto-session save

🍽️ Food Menu

Dynamic dish display

Category filters

Live search

Item descriptions

Images

🛒 Cart

Add items

Remove items

Cart total calculation

Place order

🚚 Order Tracking

Each order moves through:

Placed

Preparing

Out for Delivery

Delivered

👤 Profile System

Name

Phone

Address

Pincode

Saves permanently in LocalStorage

🌙 Dark Mode

Persistent theme

Smooth transitions

Full UI support

🔔 Toast Notifications

Add to cart

Order placed

Item removed

Status updated


📁 Project Structure

cloud-kitchen/
│
├── src/
│   ├── components/
│   │   ├── Layout.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Home.jsx
│   │   ├── ItemCard.jsx
│   │   ├── Cart.jsx
│   │   ├── Orders.jsx
│   │   ├── Profile.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   ├── CartContext.jsx
│   │   ├── ToastContext.jsx
│   │   ├── ThemeContext.jsx
│   │
│   ├── data/
│   │   └── menuData.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│
├── package.json
├── .gitignore
└── README.md

🛠️ Tech Stack

Frontend: React.js, React Router
State Management: Context API
Styling: CSS
Storage: LocalStorage
Build Tool: Vite

✨ Contributing

This project is fully open-source. Suggestions and improvements are welcome.

⭐ Author

Rahul Yadha

🤝 Support

If this project helped you, consider giving the repo a star ⭐.