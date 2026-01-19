<script setup>
import Header from "@/layouts/Header.vue";
import Footer from "@/layouts/Footer.vue";
import { useAuthStore } from "@/store/auth.js";

const authStore = useAuthStore();

const checkUser = () => {
  const tokens = JSON.parse(localStorage.getItem("userTokens"));

  if (tokens) {
    authStore.userInfo.token = tokens.token;
    authStore.userInfo.refreshToken = tokens.refreshToken;
    authStore.userInfo.expiresIn = tokens.expiresIn;
  }
  console.log(authStore.userInfo);
};

checkUser();
</script>

<template>
  <div class="wrapper">
    <div class="top"><Header /></div>

    <div class="center">
      <Navbar />
      <Transition name="fade" mode="out-in">
        <RouterView />
      </Transition>
    </div>

    <div class="footer"><Footer /></div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.center {
  flex: 1;
  gap: 30px;
  display: flex;
  flex-direction: column;
}

.footer {
  width: 100%;

  margin: 0 auto;
}

/* Анимация переходов */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
