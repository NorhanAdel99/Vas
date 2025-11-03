// composables/useHome.js
import { ref } from "vue";
import { useApi } from "@/composables/useApi";
import { useAuthStore } from "@/stores/auth";
import { useGlobalStore } from "@/stores/global";

const home = ref([]);
const home_loading = ref(true);
let hasFetched = false;
export const useHome = () => {
  const axios = useApi();
  const token = useAuthStore().token;
  
  const getHome = async () => {
    // if (hasFetched || home.value.length > 0) return;
    home_loading.value = true;
    try {
      const res = await axios.get(`company/home`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.data.key === "success") {
        home.value = res.data.data;
        hasFetched = true;
      } else {
        console.error("Failed to fetch home data");
      }
    } catch (err) {
      console.error(err);
    } finally {
      home_loading.value = false;
    }
  };

  return {
    home,
    home_loading,
    getHome,
  };
};
