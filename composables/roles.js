export const useRoles = () => {
    const roles = ref([]);
    const roles_loading = ref(true);
  const store = useAuthStore();
  const { token } = storeToRefs(store);
    const axios = useApi();
  
    const getRoles = async () => {
      roles_loading.value = true;
      try {
        const res = await axios.get("company/main-roles" , {
          headers: {
            Authorization: `Bearer ${token.value}`,
          }
        });
        if (res.data.key === "success") {
          roles.value = res.data.data;
        } else {
          console.log(res.data.msg);
        }
      } catch (err) {
        console.error(err);
      } finally {
        roles_loading.value = false;
      }
    };
  
    return {
      roles,
      roles_loading,
      getRoles,
    };
  };
  