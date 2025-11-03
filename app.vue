<template>
  <div>
    <NuxtLayout>
      <div class="body_content">
        <NuxtPage />
      </div>
    </NuxtLayout>
    <Toast />
    <div v-if="alerts.length" class="notification_alert p-3" ref="alert">
      <div v-for="(item, index) in alerts" :key="item" class="item_alert">
        <font-awesome-icon :icon="['fas', 'bell']" />
        <NuxtLink class="defualt-link" to="/">
          <div class="flex flex-column">
            <span>{{ item.title }}</span>
            <span class="text_body">{{ item.body }}</span>
          </div>
        </NuxtLink>
        <div style="cursor: pointer" @click="remove_item($event, index)">
          <font-awesome-icon :icon="['fas', 'xmark']" />
        </div>
      </div>
    </div>
  </div>
</template>
<script setup>
// ============================================================================== imports
// FCM
import { initializeApp } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";
/******************* Plugins *******************/

const toast = useToast();
const authStore = useAuthStore();
const notify_msg = ref({});
const alerts = ref([]);
const alert = ref();

////////////////////////////////////  FCM

// ===================================== remove item from alerts
const remove_item = (e, index) => {
  let notify_item = e.target.parentElement;
  notify_item.classList.add("fade_out_reverse");
  setTimeout(() => {
    notify_item.remove();
    alerts.value.splice(index, 1);
  }, 500);
};

// ================================================================================ lifecycle hooks
onMounted(() => {
  // =============================================================== FCM notification
  const firebaseConfig = {
    apiKey: "AIzaSyB59IujLbQoywTJQ_Sk14wpcQMBzRNALLI",
    authDomain: "vas-project-fba57.firebaseapp.com",
    projectId: "vas-project-fba57",
    storageBucket: "vas-project-fba57.firebasestorage.app",
    messagingSenderId: "1038915016327",
    appId: "1:1038915016327:web:006390e5e14fdec52eca22",
    measurementId: "G-VCZQS91PX1",
  };
  initializeApp(firebaseConfig);
  const messaging = getMessaging();

  onMessage(messaging, (payload) => {
    console.log("Payload notification:", payload.notification);

    // Handle both data and notification payloads
    let notificationData = {};

    if (payload.data) {
      // Custom data payload
      notificationData = {
        title: payload.notification.title || "Notification",
        body: payload.notification.body || "New message received",
      };
    } else if (payload.notification) {
      // // Standard notification payload from Firebase Console
      // notificationData = {
      //   title: payload.notification.title || 'Notification',
      //   body: payload.notification.body || 'New message received',
      //   type: 'general'
      // };
      notificationData = {
        title: payload.notification.title || "Notification",
        body: payload.notification.body || "New message received",
      };
    }

    notify_msg.value = notificationData;

  
    setTimeout(() => {
      alerts.value.unshift(notificationData);
      console.log("Current alerts:", alerts.value);
      // audio_bell.value.play()
    }, 3000);

    setTimeout(() => {
      alerts.value.splice(-1);
    }, 8000);
  });

  getToken(messaging, {
    PublicVapidKey:
      "BIF-3Tadkt4nZHhFJpkUjPyucsNZ7zFqzoGRIkD6FFDQFfuRVDB_vUW2B-ksQN_Uj9DJOS_vV669LZ2CMTOU3lU",
  })
    .then((currentToken) => {
      if (currentToken) {
        // Store the token in auth store
        authStore.updateFCMToken(currentToken);
        console.log("FCM Token stored successfully:", currentToken);
      } else {
        console.log(
          "No registration token available. Request permission to generate one."
        );
      }
    })
    .catch((err) => {
      console.log("An error occurred while retrieving token. ", err);
    });
});
</script>
