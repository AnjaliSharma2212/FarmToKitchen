# 🥬 Farm-to-Kitchen 🌾

A farm-to-consumer web app connecting farmers directly with local buyers, promoting sustainable food sourcing, real-time weather alerts, and seamless ordering. Built with **React**, **Firebase**, **Redux**, and **Tailwind CSS**.

---

## Deployed App

# Link

[Link of project deploy FrontEnd](https://farmtokitchen-app.netlify.app/)

## 🚀 Features

### 👨‍🌾 Farmer Features

- Add/Edit/Delete **Products** and **Seasonal Crops**
- Create **Categories**
- Receive **Real-Time Weather Alerts** based on farm location
- View **Order Notifications** from consumers
- Monitor weather conditions affecting crops

### 🛒 Consumer Features

- Browse products by **category or location**
- Add items to **cart** and **wishlist**
- Place orders and **track order status**
- View **nearby farm products** based on their location

### 🛰️ System Features

- 🌦️ Weather API integration with alerts (`OpenWeatherMap`)
- 📦 Real-time data sync via Firebase Realtime Database
- 🔒 Role-based access (Farmer vs Consumer)
- 📷 Image uploads via **Cloudinary**
- 🎉 Toast notifications and modern UI (Lucide + Tailwind CSS)

---

## 🧱 Tech Stack

| Tech           | Use                     |
| -------------- | ----------------------- |
| React.js       | Frontend                |
| Firebase Auth  | User authentication     |
| Firebase DB    | Real-time data storage  |
| Cloudinary     | Image hosting           |
| Redux Toolkit  | State management        |
| Tailwind CSS   | Styling                 |
| OpenWeatherMap | Weather data + warnings |
| Lucide Icons   | UI Icons                |

---

## 📸 Screenshots

### 🌾 Farmer Dashboard

![Farmer Dashboard](./assets/farmer-dashboard.png)

### ⛅ Weather Alert

![Weather Alert UI](./assets/weather-alert-ui.png)

### 🛍️ Consumer Order Flow

![Consumer Order](./assets/consumer-order.png)

---

Firebase Setup

Create a Firebase project

Enable:

Authentication (Email/Password)

Realtime Database

Replace Firebase config in src/services/firebase.js

Cloudinary Setup

Sign up at cloudinary.com

Add your CLOUDINARY_UPLOAD_PRESET and CLOUD_NAME in .env

OpenWeatherMap Setup

Get an API key from openweathermap.org

Add to .env:

env
Copy
Edit
VITE_WEATHER_API_KEY=your_key_here
Start the App

bash
Copy
Edit
npm run dev
🔐 Role-Based Access
Role Route Access
Farmer /farmer/dashboard Add crops, products, view weather
Consumer /consumer/dashboard Browse, order, track

🌤️ Weather Alert Logic
Location (lat, lng) is stored in farmer profile

Fetched from Firebase on login

Weather API checks for:

🌧️ Rain

⚡ Thunderstorm

💨 Wind speed > 40 km/h

Alerts shown in dashboard and notifications

🙋 FAQ
📷 How to Add Images in Markdown?
md
Copy
Edit
![Alt text](./assets/your-image.png)
Place your images inside /public/assets/ or /src/assets/.

📬 Contact
Made by Anjali Sharma
📧 anjalisharmavce19@gmail.com
🌍 Project inspired by farm sustainability and local economy empowerment.
