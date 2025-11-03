<template>
  <header class="dashboard_topper bg-wh py-3">
    <div class="container">
      <div class="flex_between">
        <img
          src="../../assets/imgs/toggle_Side.png"
          alt="toggleSide"
          class="toggle_side_menu"
          loading="lazy"
          @click="toggleSideMenu"
        />
        <div class="d-flex gap-3 align-items-center" v-if="profile">
          <NuxtLink to="/notifications" class="contain_notification_icon">
            <img
              src="../../assets/imgs/notification-bing.png"
              alt=""
              class="notificationIcon"
            />
            <div v-if="Count > 0">
              <Badge :value="Count" severity="danger" class="icon_count">
              </Badge>
            </div>
          </NuxtLink>
          <div class="d-flex align-items-center gap-2">
            <div  class="contain_notification_icon p-0">
              <img :src="profile.image" alt="" class="profile_img_icon" />
            </div>
            <span> {{ profile.name }} </span>
          </div>
          <lang />
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
import { inject } from "vue";

const store = useAuthStore();
const toggleSideMenu = inject("toggleSideMenu");
const { profile } = storeToRefs(store);
const route = useRoute();
const Count = computed(() => {
  if (process.client) {
    return store.isCount;
  }
});
const { status } = storeToRefs(store);
const { errorToast } = toastMsg();
watch(
  () => route.path,
  (newPath, oldPath) => {
    store.GetCount();

    // if (newPath) {
    //   if (status.value === "block") {
    //     errorToast("تم حظرك من قبل الادارة");
    //     setTimeout(() => {
    //       store.resetUser();
    //     }, 1000);
    //   } else if (status.value === "active") {
    //     return;
    //   } else if (status.value === "") {
    //     errorToast("تم حذف حسابك من قبل الادارة");
    //     store.resetUser();
    //   }
    // }
  }
);
onMounted(() => {
  store.GetCount();
});
</script>
<style scoped>
.icon_count {
  position: absolute;
  top: -5px;
  right: -5px;
}
.p-badge {
  color: #ffffff;
  font-size: 0.75rem;
  font-weight: 700;
  min-width: unset !important;
  line-height: unset !important;
  height: 15px;
  width: 14px;
  text-align: center;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
}
.profile_img_icon {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
