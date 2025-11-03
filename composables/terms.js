export const useTerms = () => {
  const terms = ref([]);
  const terms_loading = ref(true);

  const axios = useApi();

  const getTerms = async () => {
    terms_loading.value = true;
    try {
      const res = await axios.get("terms");
      if (res.data.key === "success") {
        terms.value = res.data.data.terms;
      } else {
        console.log(res.data.msg);
      }
    } catch (err) {
      console.error(err);
    } finally {
      terms_loading.value = false;
    }
  };

  return {
    terms,
    terms_loading,
    getTerms,
  };
};
