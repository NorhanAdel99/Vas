<template>
  <div class="container">
    <div class="row">
      <div class="col-md-10">
        <div class="s_space">
          <div class="flex_between mb-4">
            <h5 class="main_title">{{ $t("aside.notifications") }}</h5>

            <span
              class="delete-all"
              @click="deleteAll"
              v-if="notifications.length > 0 && !loading"
              >حذف الكل</span
            >
          </div>
          <div v-if="loading">
            <div
              class="notification-card flex_between mb-3"
              v-for="i in 3"
              :key="i"
            >
              <div class="d-flex align-items-center gap-2">
                <skeleton shape="circle" width="48px" height="48px" />
                <div>
                  <skeleton width="100px" height="16px" class="mb-2" />
                  <skeleton width="100px" height="12px" />
                </div>
              </div>
              <div class="delete-icon">
                <skeleton width="24px" height="24px" />
              </div>
            </div>
          </div>
          <div v-else-if="notifications.length > 0 && !loading">
            <div
              v-for="notification in notifications"
              :key="notification.id"
              class="notification-card flex_between mb-3"
            >
              <div class="d-flex align-items-center gap-2">
                <img
                  src="../assets/imgs/notification_icon.png"
                  class="notification-img"
                  alt="avatar"
                />

                <div
                  @click="handleNotificationClick(notification)"
                  class="cursor-pointer"
                >
                  <div class="notification-text mb-2">
                    {{ notification.body }}
                  </div>
                  <div
                    class="notification-time notification-content d-flex gap-2 align-items-center"
                  >
                    <font-awesome-icon :icon="['fas', 'clock']" />
                    <span>
                      {{ notification.created_at }}
                    </span>
                  </div>
                </div>
              </div>
              <div
                class="delete-icon"
                @click="deleteNotification(notification.id)"
              >
                <font-awesome-icon :icon="['fas', 'trash-can']" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div v-if="notifications.length === 0 && !loading">
      <shared_no_data>
        {{ $t("global.no_notifications") }}
      </shared_no_data>
    </div>
  </div>
</template>

<script setup>
const loading = ref(true);
const notifications = ref([]);
const axios = useApi();
const { errorToast, successToast } = toastMsg();
const store = useAuthStore();
const { token } = storeToRefs(store);
const router = useRouter();
async function getNotifications() {
  loading.value = true;
  try {
    const res = await axios.get(`notifications?page=1&paginate=10`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key === "success") {
      notifications.value = res.data.data.notifications.data;

      const updateNotification = notifications.value.find(
        (notification) => notification.data.type === "updateData"
      );

      if (updateNotification) {
        store.set_profile(updateNotification.data.model_type);
      }
    }
  } catch (error) {
    console.log(error);
  } finally {
    loading.value = false;
  }
}

async function deleteNotification(id) {
  try {
    const res = await axios.delete(`notifications/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key === "success") {
      notifications.value = notifications.value.filter(
        (notification) => notification.id !== id
      );
      // notifications.value = res.data.data.notifications.data;
      successToast(res.data.msg);
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast(error);
  }
}

function deleteAll() {
  axios
    .delete("notifications/delete", {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key === "success") {
        notifications.value = [];
        successToast(res.data.msg);
      } else {
        errorToast(res.data.data);
      }
    });
  // Remove all notifications
}
// handle notification click
const handleNotificationClick = (notification) => {
  if (
    notification.data.type === "newOrder" ||
    notification.data.type === "updateOrder" ||
    notification.data.type === "changeOrderStatus" ||
    notification.data.type.includes("order")
  ) {
    router.push(`/orders/${notification.data.model_id}`);
  } else if (
    notification.data.type === "createDriverData" ||
    notification.data.type.includes("driver")
  ) {
    router.push(`/drivers`);
  } else if (
    notification.data.type === "createCarData" ||
    notification.data.type === "updateCarData"
  ) {
    router.push(`/cars/${notification.data.model_id}`);
  } else if (notification.data.type.includes("Unit")) {
    router.push(`/units`);
  }
};

onMounted(() => {
  getNotifications();
});
</script>

<style lang="scss" scoped>
.delete-all {
  color: #e74c3c;
  cursor: pointer;
  font-weight: bold;
}
.notification-card {
  background: #fff;
  border-radius: 4px;
  box-shadow: 0.5px 0.5px 5px 0.5px rgba(0, 0, 0, 0.05);
  padding: 22px 24px;
  margin-bottom: 1.5rem;
  display: flex;
  align-items: center;
  transition: box-shadow 0.2s;
}
.notification-card:hover {
  box-shadow: 0 2px 12px #ddd;
}
.delete-icon {
  color: #f0516d;
  font-size: 1.3rem;

  cursor: pointer;
  flex-shrink: 0;
}
.notification-content {
  color: #979797;
  font-size: 12px;
  font-style: normal;
  font-weight: 400;
  line-height: 19px; /* 158.333% */
  letter-spacing: -0.5px;
}
.notification-text {
  color: #272727;
  font-size: 16px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
}
.notification-time {
  font-size: 0.9rem;
}
.notification-img {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  background: #f5f5f5;
  flex-shrink: 0;
}
</style>
