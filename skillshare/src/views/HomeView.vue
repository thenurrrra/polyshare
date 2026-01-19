<script setup>
import { useAuthStore } from "@/store/auth.js";
import { computed } from "vue";
const authStore = useAuthStore();
const token = computed(() => authStore.userInfo.token);
</script>
<template>
  <div class="main-page">
    <div class="main">
      <div class="main__inner">
        <div class="main-text">
          <div class="row">
            <div class="col-md-12 text-center">
              <h3 class="animate-charcter">POLYSHARE</h3>
            </div>
          </div>
        </div>
        <div v-if="!token">
          <div class="main-btn">
            <router-link to="/login" class="btn-grad">Войти</router-link>
          </div>
        </div>
      </div>
    </div>
    <div class="main-welcome">
      <div class="main-welcome__inner">
        <div class="mw-pic">
          <img src="@/assets/images/welcomepic-removebg-preview.png" alt="" />
        </div>
        <div class="mw-txt">
          <h1>Добро пожаловать в <span>PolyShare!</span></h1>
          <p>
            PolyShare — это платформа для преподавателей, которые прошли
            стажировку и хотят поделиться своим опытом с другими.
          </p>
        </div>
      </div>
    </div>
    <div class="main-welcome main-welcome02">
      <div class="main-welcome__inner">
        <div class="mw-txt">
          <h1>Тут <span>Вы</span> можете:</h1>
          <div class="item">
            <img src="@/assets/images/chat.png" alt="" />
            <p>
              Рассказать о своей стажировке: где проходила, в какие даты, какие
              впечатления вы получили
            </p>
          </div>
          <div class="item">
            <img src="@/assets/images/insert-picture-icon.png" alt="" />
            <p>Прикрепить фотографии</p>
          </div>
          <div class="item">
            <img src="@/assets/images/school.png" alt="" />
            <p>Найти вдохновение и узнать, где стажируются другие педагоги</p>
          </div>
          <div class="item">
            <img src="@/assets/images/archive.png" alt="" />
            <p>Создать свой собственный архив стажировок</p>
          </div>
          <div class="item">
            <img src="@/assets/images/social.png" alt="" />
            <p>
              Войти через Google и управлять своими постами в личном профиле
            </p>
          </div>
        </div>
        <div class="mw-pic">
          <img src="@/assets/images/Convertation.png" alt="" />
        </div>
      </div>
    </div>
    <div class="main-welcome main-welcome02">
      <div class="main-welcome__inner">
        <div class="mw-pic">
          <img src="@/assets/images/read.png" alt="" />
        </div>
        <div class="mw-txt">
          <h1>
            Объединяем <span>опыт</span>. Развиваем <span>образование</span>.
          </h1>
          <p>
            Мы верим, что делиться опытом — значит развиваться вместе.
            <span>PolyShare</span>
            помогает педагогам поддерживать связь, узнавать новое и расти
            профессионально.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.main {
  margin: 200px 0 100px 0;
  background: #ffffff;
  background: radial-gradient(
    circle,
    rgba(255, 255, 255, 1) 31%,
    rgba(147, 70, 132, 1) 81%,
    rgba(129, 40, 112, 1) 91%,
    rgba(123, 29, 105, 1) 100%,
    rgba(115, 15, 96, 1) 100%
  );
  .main__inner {
    padding: 50px;
    justify-content: space-around;
    align-items: center;
    display: flex;
    flex-direction: column;
    gap: 20px;
    .main-text {
      text-align: center;

      .animate-charcter {
        text-transform: uppercase;
        background-image: linear-gradient(
          -225deg,
          #7f1461 0%,
          #44107a 29%,
          #aa2eb3 67%,
          #ce90c8 100%
        );
        background-size: auto auto;
        background-clip: border-box;
        background-size: 200% auto;
        color: #fff;
        background-clip: text;
        text-fill-color: transparent;
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        animation: textclip 2s linear infinite;
        display: inline-block;
        font-size: 100px;
      }

      @keyframes textclip {
        to {
          background-position: 200% center;
        }
      }
    }
    .main-btn {
      .btn-grad {
        background-image: linear-gradient(
          to right,
          #a918a0 0%,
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
        font-weight: 600;
        box-shadow: 0 0 20px #eee;
        border-radius: 10px;
      }

      .btn-grad:hover {
        background-position: right center;
        color: #fff;
        text-decoration: none;
      }
    }
  }
}
.main-welcome {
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
  margin: -150px auto 50px auto;
  .main-welcome__inner {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 50px;
    padding: 50px 0;
    .mw-pic {
      width: 350px;

      img {
        width: 100%;
        border-radius: 100px;
      }
    }
    .mw-txt {
      max-width: 600px;
      h1 {
        margin: 0 0 40px 0;
      }
      p {
        font-size: 20px;
        color: #333;
        line-height: 1.6;
        span {
          font-weight: 600;
        }
      }
      span {
        color: #a918a0;
        font-weight: 800;
      }
    }
  }
}
.main-welcome02 {
  margin-top: 50px;
  .item {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    img {
      width: 30px;
      height: 30px;
      margin-right: 20px;
    }
  }
}
</style>
