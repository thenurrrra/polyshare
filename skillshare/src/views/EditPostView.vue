<script setup>
import { ref, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getDatabase, ref as dbRef, get, update } from "firebase/database";
import { useAuthStore } from "@/store/auth";

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const db = getDatabase();
const postId = route.params.id;
const post = ref(null);
const isAuthor = ref(false);

const fetchPost = async () => {
  try {
    const snap = await get(dbRef(db, `posts/${postId}`));
    if (!snap.exists()) {
      alert("Пост не найден.");
      router.push("/profile");
      return;
    }

    post.value = snap.val();

    if (post.value.authorId === authStore.userInfo.userId) {
      isAuthor.value = true;
    } else {
      alert("У вас нет прав на редактирование этого поста.");
      router.push("/profile");
    }
  } catch (err) {
    alert("Ошибка при загрузке поста");
    console.error(err);
  }
};

const updatePost = async () => {
  try {
    await update(dbRef(db, `posts/${postId}`), {
      description: post.value.description,
      location: post.value.location,
      institution: post.value.institution,
      startDate: post.value.startDate,
      endDate: post.value.endDate,
    });

    alert("Пост обновлён!");
    router.push("/profile");
  } catch (err) {
    alert("Ошибка при обновлении поста");
    console.error(err);
  }
};

onMounted(fetchPost);
</script>

<template>
  <div class="wrapper">
    <div class="col-md-12 text-center main-text">
      <h3 class="animate-charcter">редактирование поста</h3>
    </div>

    <div v-if="post && isAuthor" class="post-form">
      <div class="input-items">
        <p class="mdi mdi-earth" style="color: #b764b7; font-size: 30px"></p>
        <label>Место:</label>
      </div>
      <input v-model="post.location" />
      <div class="input-items">
        <p
          class="mdi mdi-account-school"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <label>Учреждение:</label>
      </div>
      <input v-model="post.institution" />
      <div class="input-items">
        <p
          class="mdi mdi-timer-check"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <label>Дата начала:</label>
      </div>
      <input v-model="post.startDate" type="date" />
      <div class="input-items">
        <p
          class="mdi mdi-timer-cancel"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <label>Дата окончания:</label>
      </div>
      <input v-model="post.endDate" type="date" />
      <div class="input-items">
        <p class="mdi mdi-pen" style="color: #b764b7; font-size: 30px"></p>
        <label>Описание:</label>
      </div>
      <textarea v-model="post.description"></textarea>

      <div class="main-btn">
        <button @click="updatePost" class="btn-grad">Редактировать пост</button>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  max-width: 600px;
  margin: 100px auto;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

label {
  font-weight: bold;
  margin-bottom: 4px;
  display: block;
}

.main-btn {
  text-align: center;
  button {
    border: none;
  }

  .btn-grad {
    background-image: linear-gradient(
      to right,
      #a918a0 0%,
      #9733ee 51%,
      #da22ff 100%
    );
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

.post-form {
  display: flex;
  flex-direction: column;
  gap: 20px;
  border: 1px solid #b764b7;
  padding: 50px;
  border-radius: 50px;
}

.input-items {
  display: flex;
  align-items: center;
  gap: 10px;
}

input,
textarea {
  width: 100%;
  padding: 12px;
  border: 2px solid #b764b7;
  border-radius: 10px;
  font-size: 16px;
}

textarea {
  min-height: 120px;
  resize: vertical;
}

button {
  background-color: #b764b7;
  color: white;
  padding: 12px;
  font-weight: bold;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s;
}

button:hover {
  background-color: #a64ba3;
}

.main-text {
  margin: 50px 0;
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
    font-size: 40px;
  }

  @keyframes textclip {
    to {
      background-position: 200% center;
    }
  }
}
</style>
