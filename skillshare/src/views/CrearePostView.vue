<script setup>
import { ref } from "vue";
import { usePostStore } from "@/store/post.js";

const postStore = usePostStore();
const description = ref("");
const institution = ref("");
const location = ref("");
const startDate = ref("");
const endDate = ref("");
const message = ref("");
const selectedFiles = ref([]);

const handleFileChange = (event) => {
  selectedFiles.value = Array.from(event.target.files).slice(0, 3);
};

const handleSubmit = async () => {
  try {
    console.log("Выбранные файлы:", selectedFiles.value);
    await postStore.createPost(
      {
        description: description.value,
        institution: institution.value,
        location: location.value,
        startDate: startDate.value,
        endDate: endDate.value,
      },
      selectedFiles.value
    );
    alert("Пост добавлен!");
    message.value = "Пост добавлен!";
    description.value = "";
    institution.value = "";
    location.value = "";
    startDate.value = "";
    endDate.value = "";
    selectedFiles.value = [];
  } catch (err) {
    message.value = "Ошибка: " + err.message;
    console.log(err);
  }
};
</script>

<template>
  <div class="wrapper">
    <div class="col-md-12 text-center main-text">
      <h3 class="animate-charcter">Создай свой пост</h3>
    </div>
    <div class="post-form">
      <div class="input-items">
        <p class="mdi mdi-pen" style="color: #b764b7; font-size: 30px"></p>
        <input v-model="description" placeholder="Описание" />
      </div>

      <div class="input-items">
        <p
          class="mdi mdi-account-school"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <input v-model="institution" placeholder="Учебное заведение" />
      </div>
      <div class="input-items">
        <p class="mdi mdi-earth" style="color: #b764b7; font-size: 30px"></p>
        <input v-model="location" placeholder="Локация" />
      </div>
      <div class="input-items">
        <p
          class="mdi mdi-timer-check"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <input v-model="startDate" type="date" placeholder="Дата начала" />
      </div>
      <div class="input-items">
        <p
          class="mdi mdi-timer-cancel"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <input v-model="endDate" type="date" placeholder="Дата окончания" />
      </div>
      <div class="input-items">
        <p
          class="mdi mdi-panorama-variant-outline"
          style="color: #b764b7; font-size: 30px"
        ></p>
        <input
          class="file-upload"
          type="file"
          multiple
          accept="image/*"
          @change="handleFileChange"
        />
      </div>

      <div class="main-btn">
        <button @click="handleSubmit" class="btn-grad">Создать пост</button>
        <p>{{ message }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrapper {
  width: 100%;
  max-width: 1000px;
  margin: 150px auto;
  text-align: center;

  .main-text {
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
      font-size: 50px;
    }

    @keyframes textclip {
      to {
        background-position: 200% center;
      }
    }
  }

  .post-form {
    display: flex;
    flex-direction: column;
    gap: 15px;
    padding: 40px;
    border-radius: 30px;
    width: 100%;
    max-width: 800px;
    margin: 50px auto;
    border: 1px solid #b764b7;
    box-shadow: 0 0 20px #b764b7;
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

  .main-btn {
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
}

.input-items {
  display: flex;
  align-items: center;
  gap: 10px;

  p {
    margin: 0;
  }

  input {
    flex: 1;
    padding: 12px;
    border: 1px solid #ccc;
    border-radius: 8px;
    transition: all 0.3s ease;
    font-size: 16px;
  }
}
</style>
