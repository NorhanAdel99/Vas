<template>
  <div>
    <div class="s_space">
      <div class="container">
        <h5 class="main_title mb-4">{{ $t("aside.fqs") }}</h5>
        <div v-if="loading" class="w-75">
          <div class="global_contact_card mb-4">
            <Skeleton
              shape="rect"
              width="180px"
              height="120px"
              class="mb-4 mx-auto"
            />
          </div>
          <div v-for="i in 3" :key="i" class="box m-1 bg-white mb-4 p-3 rad_8">
            <Skeleton height="32px" width="60%" />
          </div>
        </div>
        <div class="w-75" v-else>
          <div class="global_contact_card mb-4">
            <img
              src="../assets/imgs/OBJECTS.svg"
              alt=""
              class="contact_img mb-4 d-block mx-auto"
            />
          </div>

          <!-- FAQ content  -->
          <div
            class="box m-1 bg-white mb-4 rad_8"
            v-for="(content, index) in data"
            :key="index"
          >
            <div
              :class="[
                'services-header service_white d-flex align-items-center justify-content-between px-3 py-2 cursor-pointer',
                showBoxes[index] ? 'active' : '',
              ]"
              @click="toggleBox(index)"
            >
              <span class="font-bold"> {{ content.question }}</span>
              <span :class="[showBoxes[index] ? 'arrow rotate_up' : 'arrow']">
                <font-awesome-icon :icon="['fas', 'angle-down']" />
              </span>
            </div>
            <div class="overflow-hidden">
              <div
                :class="[
                  'services-grid p-3 animate__animated',
                  showBoxes[index]
                    ? 'animate__fadeInDown'
                    : 'animate__fadeOutUp',
                ]"
                v-if="showBoxes[index]"
              >
                <p>
                  {{ content.answer }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// /////////////////////// data
const loading = ref(true);
const axios = useApi();
const title = ref("");
const desc = ref("");
const showBoxes = ref([true, false, false]);
const data = ref([]);

////////////////////////// Methods
function toggleBox(index) {
  showBoxes.value[index] = !showBoxes.value[index];
}

// /////////////////////// Mounted
onMounted(() => {
  loading.value = true;
  axios
    .get("fqs?type=company")
    .then((res) => {
      if (res.data.key === "success") {
        data.value = res.data.data;
      }
    })
    .finally(() => {
      loading.value = false;
    });
});
</script>
<style lang="scss">
@use "../assets/css/helpers/_variables.scss" as *;
.services-header.service_white {
  background: #f5f5f5;
  font-size: 18px;
  font-style: normal;
  font-weight: 500;
  line-height: normal;
  border-top-right-radius: 8px;
  border-top-left-radius: 8px;
  border-bottom-right-radius: 8px;
  border-bottom-left-radius: 8px;
  .arrow {
    color: black !important;
  }
  &.active {
    border-bottom-right-radius: unset;
    border-bottom-left-radius: unset;
    .arrow {
      color: #fff !important;
    }
    background: $main;
    color: #fff !important;
  }
}
.box.rad_8 {
  border-radius: 8px;
}
</style>
