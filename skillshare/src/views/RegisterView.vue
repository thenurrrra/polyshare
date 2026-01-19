<script setup>
import { ref } from "vue";
import { useAuthStore } from "@/store/auth.js";
import { storeToRefs } from "pinia";
import { useRouter } from "vue-router";

const email = ref("");
const password = ref("");
const authStore = useAuthStore();
const { error } = storeToRefs(authStore);
const router = useRouter();

const signUp = async () => {
  await authStore.auth(
    {
      email: email.value,
      password: password.value,
    },
    "signup"
  );
  router.push("/posts");
};
</script>

<template>
  <div class="center-wrapper">
    <div class="form-box">
      <h2>Регистрация</h2>
      <p v-if="authStore.error" class="error-message">
        {{ authStore.error }}
      </p>
      <input v-model="email" type="email" placeholder="Email" />
      <input v-model="password" type="password" placeholder="Пароль" />
      <button @click="signUp">Зарегистрироваться</button>
      <p>
        Уже зарегистрированы?
        <router-link to="/login">Войти</router-link>
      </p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.center-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100vh;
}

.form-box {
  display: flex;
  border: 1px solid #b764b7;
  flex-direction: column;
  gap: 15px;
  padding: 40px;
  border-radius: 30px;
  width: 100%;
  max-width: 360px;
}

.form-box {
  opacity: 0;
  animation: fadeIn 0.6s ease forwards;
  animation-delay: 0.2s;
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

h2 {
  margin-bottom: 10px;
  text-align: center;
}

input {
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 8px;
  transition: all 0.3s ease;
  font-size: 16px;
}

input:hover {
  border: 1px solid #650565;
}

input:focus {
  outline: none;
  border-color: #650565;
  box-shadow: 0 0 0 20px rgba(255, 11, 255, 0.1);
  transform: scale(1.02);
}

button {
  background-color: #650565;
  color: white;
  border: none;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  font-weight: bold;
  font-size: 16px;
  transition: background-color 0.3s ease;
}

button:hover {
  background-color: #850085;
}

a {
  color: #650565;
  cursor: pointer;
  text-decoration: underline;
  font-weight: 500;
}

.error-message {
  color: red;
  font-weight: bold;
  text-align: center;
}
</style>
