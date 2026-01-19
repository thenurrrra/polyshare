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

const googleSignIn = async () => {
  await authStore.signInWithGoogle();
  router.push("/posts");
};

const signIn = async () => {
  await authStore.auth(
    {
      email: email.value,
      password: password.value,
    },
    "signInWithPassword"
  );
  router.push("/posts");
};
</script>

<template>
  <div class="center-wrapper">
    <div class="form-box">
      <img src="@/assets/images/google-logo.png" alt="Logo" />
      <button @click="googleSignIn" class="btn-grad">Войти через Google</button>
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

.btn-grad {
  background-image: linear-gradient(
    to right,
    #da22ff 0%,
    #9733ee 51%,
    #da22ff 100%
  );
}
.btn-grad {
  margin: 10px;
  padding: 15px 45px;
  text-align: center;
  text-transform: uppercase;
  transition: 0.5s;
  background-size: 200% auto;
  color: white;
  box-shadow: 0 0 20px #eee;
  border-radius: 10px;
  display: block;
  border: none;
}

.btn-grad:hover {
  background-position: right center; /* change the direction of the change here */
  color: #fff;
  text-decoration: none;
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
