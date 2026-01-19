<script setup>
import { useRouter } from "vue-router";
import { useAuthStore } from "@/store/auth.js";
import { storeToRefs } from "pinia";
import { ref, onMounted } from "vue";
import axios from "axios";
import { usePostStore } from "@/store/post.js";

const router = useRouter();
const authStore = useAuthStore();
const postStore = usePostStore();

const { userInfo } = storeToRefs(authStore);

const myPosts = ref([]);

const logOut = () => {
  authStore.logout();
  localStorage.removeItem("userTokens");
  router.push("/login");
};

const fetchMyPosts = async () => {
  try {
    const { data } = await axios.get(
      `https://polyshare-b94cc-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json`
    );

    const postsArray = [];

    for (const id in data) {
      if (data[id].authorId === userInfo.value.userId) {
        postsArray.push({ id, ...data[id] });
      }
    }

    myPosts.value = postsArray;
  } catch (err) {
    console.error("Ошибка при загрузке постов:", err);
  }
};

const removePost = async (postId) => {
  console.log("Удаление поста:", postId); // <-- обязательно

  if (!confirm("Вы действительно хотите удалить этот пост?")) return;
  try {
    await postStore.deletePost(postId);
    await fetchMyPosts();
  } catch (err) {
    alert("Не удалось удалить пост");
  }
};

onMounted(() => {
  fetchMyPosts();
});
</script>

<template>
  <div class="profile wrapper">
    <div class="profile__main-text">
      <img
        v-if="userInfo.photoURL"
        :src="userInfo.photoURL"
        alt="Фото профиля"
        class="profile-photo"
      />
      <div class="col-md-12 text-center">
        <p v-if="userInfo.name" class="animate-charcter">
          <span>Привет, </span> {{ userInfo.name }}
        </p>
      </div>
    </div>

    <div class="profile__inner">
      <div class="my-posts">
        <h4 class="text-title">Мои посты</h4>

        <div v-if="myPosts.length === 0">У вас пока нет постов.</div>
        <div v-else>
          <div v-for="post in myPosts" :key="post.id" class="post-item">
            <div
              style="
                display: flex;
                justify-content: space-between;
                align-items: center;
              "
            >
              <div class="post-item__avtr-name">
                <div class="post-item__avtr">
                  <img :src="post.authorPhoto" alt="Avatar" />
                </div>
                <div class="post-item__author">
                  <h3>{{ post.authorName }}</h3>
                </div>
              </div>
              <div class="post-item__start-end-date">
                <p>
                  <i>с</i> <span>{{ post.startDate }}</span>
                </p>
                <p>
                  <i>до</i> <span>{{ post.endDate }}</span>
                </p>
              </div>
              <button @click="removePost(post.id)" class="btn-delete">
                Удалить
              </button>
              <router-link :to="`/edit-post/${post.id}`" class="btn-edit"
                >Редактировать</router-link
              >
            </div>
            <div class="post-item__places">
              <div class="post-item__places-count">
                <h3 style="display: flex; align-items: center; gap: 10px">
                  <i
                    class="mdi mdi-earth"
                    style="color: #b764b7; font-size: 30px"
                  ></i>
                  {{ post.location }}
                </h3>
              </div>
              <div class="post-item__places-institution">
                <h3 style="display: flex; align-items: center; gap: 10px">
                  <i
                    class="mdi mdi-account-school"
                    style="color: #b764b7; font-size: 30px"
                  ></i>
                  {{ post.institution }}
                </h3>
              </div>
            </div>
            <div class="post-item__desc">
              <h3 class="desc-title">Описание стажировки</h3>
              <p>{{ post.description }}</p>
            </div>
          </div>
        </div>
        <div class="logout-btn">
          <router-link to="/login" class="btn-grad" @click.prevent="logOut"
            >Выйти</router-link
          >
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
/* добавим стиль для кнопки удаления */
.btn-delete {
  background-color: #d9534f;
  border: none;
  color: white;
  padding: 8px 15px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-left: 20px;
}
.btn-delete:hover {
  background-color: #c9302c;
}

/* остальной твой CSS без изменений... */
.wrapper {
  width: 100%;
  max-width: 1000px;
  margin: 200px auto;
}

.post-item {
  border: 1px solid #b764b7;
  border-radius: 50px;
  padding: 50px;
  box-shadow: 0 0 20px #b764b7;
  margin-bottom: 50px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.post-item__places {
  display: flex;
  justify-content: space-around;
  .post-item__places-count {
    h3 {
      font-size: 15px;
    }
  }
  .post-item__places-institution {
    h3 {
      font-size: 15px;
    }
  }
}

.post-item__desc {
  .desc-title {
    font-size: 20px;
    margin-bottom: 20px;
    color: #b764b7;
  }
  p {
    padding: 20px;
    border-radius: 20px;
    box-shadow: 0 0 20px #b764b7;
    font-size: 15px;
    color: #000;
    font-weight: 700;
    line-height: 1.7;
  }
}

.post-item__avtr-name {
  display: flex;
  align-items: center;
  .post-item__avtr img {
    border-radius: 50%;
    width: 50px;
    height: 50px;
    margin-right: 15px;
  }
}

.profile__main-text {
  text-align: center;
  margin-bottom: 80px;
  .animate-charcter {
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
    font-size: 45px;
    font-weight: 800;
    span {
      font-weight: 400;
    }
  }

  @keyframes textclip {
    to {
      background-position: 200% center;
    }
  }

  p {
    margin-top: 10px;
    font-size: 20px;
    color: #650565;
  }

  .profile-photo {
    margin-top: 15px;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
    border: 3px solid #9733ee;
    display: inline-block;
  }
}

.post-item__start-end-date {
  span {
    color: #b764b7;
  }
}

.profile__inner {
  .logout-btn {
    text-align: center;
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

  .my-posts {
    margin-top: 30px;
    display: flex;
    flex-direction: column;
    gap: 50px;
    .text-title {
      font-size: 24px;
      font-weight: bold;
      margin-bottom: 20px;
      color: #5d0572;
    }
  }
}
.btn-edit {
  background-color: #f0ad4e;
  border: none;
  color: white;
  padding: 8px 15px;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s ease;
  margin-left: 10px;
}
.btn-edit:hover {
  background-color: #ec971f;
}
</style>
