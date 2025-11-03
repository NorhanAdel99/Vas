<template>
  <div class="s_space">
    <div class="container">
      <h4 class="main_title mb-4">
          {{ $t("home.cuurent_orders") }}
        </h4>
      <UiTableSkeleton v-if="loading" :columns="7" :rows="7" />
      <shared_no_data
        v-else-if="!loading && (!table_data || table_data.length === 0)"
      >
        {{ $t("global.no_data_found") }}
      </shared_no_data>
      <div v-else>
       
        <orders_table :table_data="table_data" />
      </div>
    </div>
  </div>
</template>
<script setup>
/////////////////////// data
// Api
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const loading = ref(true);

//  Refs
const table_data = ref([]);

/////////////////////// Functions
const get_data = () => {
  axios
    .get("company/orders?status=current", {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key === "success") {
        table_data.value = res.data.data.data;
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      console.error(err);
    })
    .finally(() => {
      loading.value = false;
    });
};
/////////////////////// lifecycle hooks
onMounted(get_data);
</script>
