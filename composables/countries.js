
export const useCountries = () => {
    const countries = ref([]);
    const countries_loading = ref(true);
  
    const axios = useApi();
  
    const getCountries = async () => {
        countries_loading.value = true;
      try {
        const res = await axios.get('countries');
        if (res.data.key === 'success') {
            countries.value = res.data.data;
        } else {
          console.log(res.data.msg);
        }
      } catch (err) {
        console.error(err);
      } finally {
        countries_loading.value = false;
      }
    };
  
    return {
        countries,
      countries_loading,
      getCountries
    };
  };
  