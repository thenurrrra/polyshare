<script setup>
import { useAuthStore } from "@/store/auth.js";
import { computed } from "vue";
const authStore = useAuthStore();
const token = computed(() => authStore.userInfo.token);
</script>
<template>
  <div class="header">
    <div class="header__inner">
      <div class="header__logo">
        <img src="@/assets/images/logo2.png" alt="" width="150" />
      </div>
      <div class="nav">
        <div class="nav__items">
          <router-link to="/" class="nav-item mdi mdi-home">
            Главная</router-link
          >
          <router-link to="/posts" class="nav-item mdi mdi-briefcase-outline">
            Стажировки</router-link
          >
          <router-link
            to="/create"
            class="nav-item mdi mdi-note-edit-outline"
            v-if="token"
          >
            Опубликовать пост</router-link
          >
          <router-link to="/login" class="nav-item mdi mdi-login" v-if="!token">
            Войти</router-link
          >
          <router-link
            to="/profile"
            class="nav-item mdi mdi-account"
            v-if="token"
          >
            Профиль</router-link
          >
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.header {
  padding: 50px;
  text-align: center;
  margin-top: 0;
  position: fixed;
  top: 0;
  width: 100%;
  height: 60px;
  z-index: 1000;

  .header__inner {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
    gap: 200px;
  }
}

.header__logo {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(183, 100, 183, 0.3);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.15);
  padding: 25px 40px;
  border-radius: 30px;
  width: fit-content;
  height: auto;
  border: 1px solid #b764b7;
}

.nav {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(183, 100, 183, 0.3);
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1), 0 8px 24px rgba(0, 0, 0, 0.15);
  padding: 25px 40px;
  border-radius: 30px;
  width: fit-content;
  height: auto;
  border: 1px solid #b764b7;

  .nav__items {
    display: flex;
    gap: 20px;
    height: auto;
    .nav-item {
      color: #000;

      font-weight: 600;

      padding: 10px 20px;
      border-radius: 10px;
      transition: all 0.3s ease;
      border: 1px solid #8e418e;
    }

    .nav-item:hover,
    .router-link-active {
      background-color: #b764b7;
      color: #fff;
      transform: scale(1.05);
      box-shadow: 0 0 20px rgb(101, 5, 101);
    }
  }
}
</style>
