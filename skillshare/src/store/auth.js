import { defineStore } from "pinia";
import { ref } from "vue";
import {
  getAuth,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";

export const useAuthStore = defineStore("auth", () => {
  const userInfo = ref({
    token: "",
    email: "",
    userId: "",
    name: "",
    photoURL: "",
    refreshToken: "",
    expiresIn: "",
  });

  const error = ref("");

  const storedUser = localStorage.getItem("userTokens");
  if (storedUser) {
    userInfo.value = JSON.parse(storedUser);
  }

  const signInWithGoogle = async () => {
    const auth = getAuth();
    const provider = new GoogleAuthProvider();

    provider.setCustomParameters({
      prompt: "select_account",
    });

    try {
      const result = await signInWithPopup(auth, provider);
      const credential = GoogleAuthProvider.credentialFromResult(result);
      const token = credential.accessToken;
      const user = result.user;

      userInfo.value = {
        token,
        email: user.email,
        userId: user.uid,
        name: user.displayName || "",
        photoURL: user.photoURL || "",
        refreshToken: user.refreshToken,
        expiresIn: "",
      };

      localStorage.setItem("userTokens", JSON.stringify(userInfo.value));
      error.value = "";
    } catch (err) {
      console.error("Google Auth Error:", err);
      error.value = "Ошибка при входе через Google";
      throw error.value;
    }
  };

  // Логаут
  const logout = async () => {
    const auth = getAuth();
    await signOut(auth);
    userInfo.value = {
      token: "",
      email: "",
      userId: "",
      name: "",
      photoURL: "",
      refreshToken: "",
      expiresIn: "",
    };
    localStorage.removeItem("userTokens");
  };

  return { signInWithGoogle, userInfo, error, logout };
});
