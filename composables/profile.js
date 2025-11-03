export const useProfile = () => {
  const profile = ref([]);
  const data_loading = ref(true);

  const axios = useApi();
  const store = useAuthStore();
  const { token } = storeToRefs(store);
  const getProfile = async () => {
    data_loading.value = true;
    try {
      const res = await axios.get("company/profile/show", {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      });
      if (res.data.key === "success") {
        profile.value = res.data.data.user;
      } else {
        console.log(res.data.msg);
      }
    } catch (err) {
      console.error(err);
    } finally {
      data_loading.value = false;
    }
  };

  return {
    profile,
    data_loading,
    getProfile,
  };
};
