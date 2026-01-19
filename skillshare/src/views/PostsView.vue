<script setup>
import { ref, onMounted, computed } from "vue";
import { useAuthStore } from "@/store/auth.js";
import axios from "axios";

const authStore = useAuthStore();
const posts = ref([]);

const filterLocation = ref("");
const filterInstitution = ref("");
const sortOrder = ref("newest");

const getAllPosts = async () => {
  try {
    const response = await axios.get(
      `https://polyshare-b94cc-default-rtdb.asia-southeast1.firebasedatabase.app/posts.json?auth=${authStore.userInfo.token}`
    );

    const data = response.data;

    if (data) {
      const postsArray = Object.entries(data).map(([id, post]) => ({
        id,
        ...post,
      }));

      posts.value.splice(0);
      posts.value.push(...postsArray);
    } else {
      posts.value = [];
    }
  } catch (err) {
    console.error("Ошибка при получении постов:", err.response || err);
  }
};

const resetFilters = () => {
  filterLocation.value = "";
  filterInstitution.value = "";
  sortOrder.value = "newest";
};

const filteredPosts = computed(() => {
  let result = posts.value.filter((post) => {
    const matchLocation = filterLocation.value
      ? post.location
          ?.toLowerCase()
          .includes(filterLocation.value.toLowerCase())
      : true;
    const matchInstitution = filterInstitution.value
      ? post.institution
          ?.toLowerCase()
          .includes(filterInstitution.value.toLowerCase())
      : true;
    return matchLocation && matchInstitution;
  });

  result.sort((a, b) => {
    const aTime = a.createdAt || 0;
    const bTime = b.createdAt || 0;
    return sortOrder.value === "newest" ? bTime - aTime : aTime - bTime;
  });

  return result;
});

onMounted(getAllPosts);
</script>

<template>
  <div class="posts wrapper">
    <div class="posts__main-text">
      <div class="col-md-12 text-center">
        <h3 class="animate-charcter">Все стажировки</h3>
      </div>
    </div>

    <div class="filters">
      <input
        type="text"
        v-model="filterLocation"
        placeholder="Фильтр по локации"
        class="filter-input"
      />
      <input
        type="text"
        v-model="filterInstitution"
        placeholder="Фильтр по учебному заведению"
        class="filter-input"
      />
      <select v-model="sortOrder" class="filter-select">
        <option value="newest">Сначала новые</option>
        <option value="oldest">Сначала старые</option>
      </select>
      <button @click="resetFilters" class="reset-button">Сбросить</button>
    </div>

    <div class="posts__inner">
      <div v-if="filteredPosts.length === 0">Постов не найдено.</div>
      <div v-for="post in filteredPosts" :key="post.id" class="post-item">
        <div style="display: flex; justify-content: space-between">
          <div class="post-item__avtr-name">
            <div class="post-item__avtr">
              <img :src="post.authorPhoto" alt="Avatar" />
            </div>
            <div class="post-item__author">
              <h3>{{ post.authorName }}</h3>
              <br />
              <p class="post-item__created-at">
                {{ new Date(post.createdAt).toLocaleString("ru-RU") }}
              </p>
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

        <h3 class="img-title">Фотографии со стажировки</h3>
        <div class="post-item__images">
          <div
            class="post-item__image"
            v-for="(image, imgIndex) in post.images || []"
            :key="imgIndex"
          >
            <img :src="image" alt="Post image" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  width: 100%;
  max-width: 1000px;
  margin: 200px auto;
}

.post-item__author {
  h3 {
    margin-bottom: 10px;
  }
}

.filters {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
  margin-bottom: 30px;

  .filter-input,
  .filter-select {
    padding: 10px 15px;
    border: 2px solid #b764b7;
    border-radius: 20px;
    font-size: 16px;
    outline: none;
    width: 220px;
    transition: 0.3s;

    &:focus {
      box-shadow: 0 0 10px #b764b7;
    }
  }

  .reset-button {
    padding: 10px 20px;
    background-color: #b764b7;
    color: white;
    font-weight: bold;
    border: none;
    border-radius: 20px;
    cursor: pointer;
    transition: 0.3s;

    &:hover {
      background-color: #a053a3;
    }
  }
}

.post-item {
  border: 1px solid #b764b7;
  border-radius: 100px;
  padding: 50px;
  box-shadow: 0 0 20px #b764b7;
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-bottom: 50px;
}

.post-item__images {
  display: flex;
  flex-wrap: wrap;
  gap: 40px;
  justify-content: center;

  .post-item__image img {
    width: 200px;
    height: auto;
    border-radius: 20px;
    box-shadow: 0 0 30px #b764b7;
    padding: 10px;
  }
}

.post-item__places {
  display: flex;
  justify-content: space-around;

  .post-item__places-count h3,
  .post-item__places-institution h3 {
    font-size: 15px;
  }
}

.img-title {
  font-size: 20px;
  margin-bottom: 20px;
  color: #b764b7;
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

.posts__main-text {
  text-align: center;
  margin-bottom: 40px;

  .animate-charcter {
    text-transform: uppercase;
    background-image: linear-gradient(
      -225deg,
      #7f1461 0%,
      #44107a 29%,
      #aa2eb3 67%,
      #ce90c8 100%
    );
    background-size: 200% auto;
    color: #fff;
    background-clip: text;
    text-fill-color: transparent;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: textclip 2s linear infinite;
    display: inline-block;
    font-size: 45px;
  }

  @keyframes textclip {
    to {
      background-position: 200% center;
    }
  }
}

.posts__inner {
  display: flex;
  flex-direction: column;
}

.post-item__avtr img {
  border-radius: 50%;
  width: 50px;
  height: 50px;
  margin-right: 15px;
}

.post-item__avtr-name {
  display: flex;
  align-items: center;
}

.post-item__created-at {
  font-size: 15px;
  font-weight: 800;
  color: #8f8f8f;
  margin-top: -20px;
}

.post-item__start-end-date p {
  font-weight: 400;
  span {
    color: #b764b7;
    font-weight: 800;
  }
}
</style>
