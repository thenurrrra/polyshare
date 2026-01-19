import { defineStore } from "pinia";
import {
  getDatabase,
  ref as dbRef,
  push,
  set,
  remove,
  get,
} from "firebase/database";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { getApp } from "firebase/app";
import {
  getStorage,
  ref as storageRef,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";

const waitForUser = (auth) => {
  return new Promise((resolve, reject) => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      unsubscribe();
      if (user) {
        resolve(user);
      } else {
        reject(new Error("Пользователь не авторизован"));
      }
    });
  });
};

export const usePostStore = defineStore("post", () => {
  const createPost = async (postData, files = []) => {
    const app = getApp();
    const db = getDatabase(
      app,
      "https://polyshare-b94cc-default-rtdb.asia-southeast1.firebasedatabase.app"
    );
    const auth = getAuth(app);
    const user = await waitForUser(auth);

    const storage = getStorage(app);
    const imageUrls = [];

    for (const file of files) {
      const imageRef = storageRef(
        storage,
        `postImages/${user.uid}/${Date.now()}_${file.name}`
      );
      const snapshot = await uploadBytes(imageRef, file);
      const url = await getDownloadURL(snapshot.ref);
      imageUrls.push(url);
    }

    const post = {
      authorId: user.uid,
      authorName: user.displayName || "",
      authorPhoto: user.photoURL || "",
      description: postData.description,
      institution: postData.institution,
      location: postData.location,
      startDate: postData.startDate,
      endDate: postData.endDate,
      images: imageUrls,
      createdAt: Date.now(),
    };

    const newPostRef = push(dbRef(db, "posts"));
    await set(newPostRef, post);
  };

  const deletePost = async (postId) => {
    console.log("🔴 deletePost вызван с ID:", postId);

    const app = getApp();
    const db = getDatabase(
      app,
      "https://polyshare-b94cc-default-rtdb.asia-southeast1.firebasedatabase.app"
    );
    const auth = getAuth(app);
    const user = await waitForUser(auth); // <-- здесь fix

    const postRef = dbRef(db, `posts/${postId}`);
    const snapshot = await get(postRef);
    const post = snapshot.val();

    if (!post) {
      console.error("❌ Пост не найден");
      throw new Error("Пост не найден");
    }

    console.log("✅ Данные поста:", post);
    console.log("✅ authorId поста:", post.authorId);
    console.log("✅ uid текущего пользователя:", user.uid);

    if (post.authorId !== user.uid) {
      console.error(
        "❌ Нет прав на удаление: авторId не совпадает с uid пользователя"
      );
      throw new Error("Нет прав на удаление этого поста");
    }

    try {
      await remove(postRef);
      console.log("✅ Пост успешно удалён");
    } catch (error) {
      console.error("❌ Ошибка при удалении поста:", error);
      throw error;
    }
  };

  return {
    createPost,
    deletePost,
  };
});
