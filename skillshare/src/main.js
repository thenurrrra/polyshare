import "./assets/main.scss";

import { createApp } from "vue";
import App from "./App.vue";
import router from "./router";
import { createPinia } from "pinia";
import { initializeApp } from "firebase/app";

// Firebase конфигурация
const firebaseConfig = {
  apiKey: "AIzaSyB3nWLkY0vrx6neHfDr6T0kxgxo8nQsMN4",
  authDomain: "polyshare-b94cc.firebaseapp.com",
  projectId: "polyshare-b94cc",
  storageBucket: "polyshare-b94cc.firebasestorage.app",
  messagingSenderId: "157902285757",
  appId: "1:157902285757:web:3541eb358f45629440c0d4",
  measurementId: "G-L89365P5S6",
  databaseURL:
    "https://polyshare-b94cc-default-rtdb.asia-southeast1.firebasedatabase.app", // ✅ обязательный параметр
};

// Инициализируем Firebase
initializeApp(firebaseConfig);

// Создаем Vue-приложение
const app = createApp(App);

// Инициализируем и подключаем Pinia
const pinia = createPinia();
app.use(pinia);

// Подключаем маршруты
app.use(router);

// Монтируем приложение
app.mount("#app");
