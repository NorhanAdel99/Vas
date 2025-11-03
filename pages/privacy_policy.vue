<template>
  <div class="s_space">
    <div class="container">
      <h5 class="main_title mb-4">{{ $t("aside.privacy_policy") }}</h5>
      <div class="global_contact_card w-75">
        <template v-if="loading">
          <div class="text-center mb-4">
            <Skeleton
              shape="rect"
              width="300px"
              height="180px"
              class="mb-4 mx-auto"
            />
          </div>
          <div class="mb-3">
            <Skeleton height="32px" width="200px" class="mx-auto mb-4" />
          </div>
          <div>
            <Skeleton
              height="18px"
              class="mb-2 w-100"
              v-for="i in 7"
              :key="i"
            />
          </div>
        </template>
        <template v-else>
          <img
            src="../assets/imgs/OBJECTS.svg"
            alt=""
            class="contact_img mb-4 d-block mx-auto"
          />
          <h5 class="main_title mb-4 text-center">
            {{ $t("aside.privacy_policy") }}
          </h5>
          <p class="main_p">
            {{ desc }}
          </p>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
// /////////////////////// data 
const loading = ref(false);
const axios = useApi();
const title = ref("");
const desc = ref("");

// /////////////////////// Mounted 
onMounted(() => {
  loading.value = true;
  axios.get("privacy?type=company").then((res) => {
    desc.value = res.data.data.content;
    title.value = res.data.data.title;
    loading.value = false;
  });
});
</script>
