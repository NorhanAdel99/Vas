<template>
  <div class="login">
    <div class="position-relative p-sm-5 p-3">
      <div class="text-center"></div>
      <div class="title text-center">
        <h4 class="mb-4 font-bolder">
          {{ $t("auth.login") }}
        </h4>
        <p class="login_desc mb-4">
          {{ $t("auth.login_desc") }}
        </p>
      </div>
      <form @submit.prevent="login">
        <input_main
          type="number"
          v-model="phone"
          :placeholder="$t('auth.enter_phone')"
        >
          {{ $t("auth.phone") }}
        </input_main>
        <ui_btn
          class="btn main_btn dxlg mx-auto"
          type="submit"
          :disabled="loading || disabled_login"
        >
          <template v-if="loading">
            <font-awesome-icon icon="spinner" spin />
          </template>
          <template v-else>
            {{ $t("auth.login") }}
          </template>
        </ui_btn>
        <auth />
      </form>
    </div>
    <div class="containloginImg p-sm-5 p-3">
      <img src="@/assets/imgs/login.svg" alt="" class="loginImg mdHeight" />
      <img src="@/assets/imgs/circle_upper.png" alt="" class="upper_circle" />
      <img src="@/assets/imgs/circle_under.png" alt="" class="under_circle" />
    </div>
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="otp_dialog"
      modal
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/otp.png" alt="" class="loginImg mb-3" />
      <h5 class="mb-4">
        {{ $t("auth.otp") }}
      </h5>
      <p class="login_desc mb-4">
        {{ $t("auth.otp_desc") }}
      </p>
      <form @submit.prevent="activation">
        <div class="flex_center mb-3">
          <v-otp-input
            dir="ltr"
            class="otp-inputs"
            ref="otpInput"
            input-classes="otp-input"
            separator="   "
            :num-inputs="4"
            :should-auto-focus="true"
            input-type="letter-numeric"
            :conditionalClass="['one', 'two', 'three', 'four']"
            @on-complete="handleOnComplete"
            @on-change="handleOnChange"
          />
        </div>
        <div class="w-75 mx-auto">
          <div class="flex_between mb-3 gap-2 px-3 w-100">
            <button
              type="button"
              class="resendCodeBtn purple_color"
              :disabled="disabledBtn"
              @click="resendCode"
            >
              <span :class="{ 'spin-animation': isSpinning }">
                <font-awesome-icon :icon="['fas', 'repeat']" />
              </span>
              {{ $t("auth.resend") }}
            </button>

            <div class="text-center" v-if="timerRunning && timer >= 10">
              {{ timer }} : 00
            </div>
            <div v-if="timerRunning && timer < 10">0{{ timer }} : 00</div>
            <div class="text-center" v-if="!timerRunning">00 : 00</div>
          </div>
          <div class="flex_center gap-3">
            <ui_btn mode="btn main_btn  mb-4 " type="submit">
              {{ $t("btn.continue") }}
            </ui_btn>
            <ui_btn
              mode="btn main_btn transparent  mb-4 "
              type="button"
              @click="otp_dialog = false"
            >
              {{ $t("btn.back") }}
            </ui_btn>
          </div>
        </div>
      </form>
    </Dialog>
  </div>
</template>
<script setup>
definePageMeta({
  layout: false,
});
// !*********************** imports
import VOtpInput from "vue3-otp-input";
import Dialog from "primevue/dialog";
import { all } from "axios";

// !*********************** data
const loading = ref(false);
const disabled_login = ref(false);
const axios = useApi();
const otp_dialog = ref(false);
const phone = ref("");
const store = useAuthStore();
const timer = ref(60);
const timerRunning = ref(false);
const disabledBtn = ref(false);
const activ_code = ref("");
const isSpinning = ref(false);
const otpInput = ref(null);
const { token } = storeToRefs(store);
const { successToast, errorToast } = toastMsg();
let config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};

// !*********************** functions
const login = async () => {
  if (disabled_login.value) return;

  loading.value = true;
  disabled_login.value = true;

  const fd = new FormData();
  fd.append("phone", phone.value);
  fd.append("device_id", store.notificationToken);

  fd.append("device_type", "web");
  fd.append("mac_address", "123456");

  const res = await store.handellogin(fd);

  if (res.status === "success") {
    successToast(res.msg);
    loading.value = false;
    disabled_login.value = false;
  } else if (res.status === "needVerification") {
    successToast(res.msg);
    otp_dialog.value = true; // keep button disabled while dialog is open
    startCounter();
  } else {
    errorToast(res.msg);
    loading.value = false;
    disabled_login.value = false;
  }

  loading.value = false;
};

// !**** activation ****!
const handleOnChange = (value) => {
  activ_code.value = value;
};

const handleOnComplete = (value) => {
  if (value.length === 4) {
    activ_code.value = value;
  } else {
    activ_code.value = "";
  }
};
const spinner = () => {
  isSpinning.value = true;
  setTimeout(() => {
    isSpinning.value = false;
  }, 5000);
};

let interval = null;

const startCounter = () => {
  timer.value = 60;
  timerRunning.value = true;
  disabledBtn.value = true;
  interval = setInterval(() => {
    timer.value--;
    if (timer.value === 0) {
      clearInterval(interval);
      interval = null;
      timerRunning.value = false;
      disabledBtn.value = false;
    }
  }, 1000);
};

const resendCode = () => {
  disabledBtn.value = false;
  spinner();
  axios
    .post(
      "/company/resend-code",
      {
        phone: phone.value,
        country_code: "966",
      },
      config
    )
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        timer.value = 60;
        startCounter();
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      errorToast(err);
    });
};

const activation = async () => {
  const fd = new FormData();
  fd.append("code", activ_code.value);
  fd.append("phone", phone.value);
  fd.append("device_id", store.notificationToken);
  fd.append("device_type", "web");
  fd.append("mac_address", "123456");

  const res = await store.handelVerification(fd);
  if (res.status == "success") {
    successToast(res.msg);
    useRouter().push({ path: "/" });
  } else {
    errorToast(res.msg);
  }
};
//////////////////////////////////// watchers

watch(otp_dialog, (val) => {
  if (!val) {
    disabled_login.value = false;
    phone.value = "";

    if (interval) {
      clearInterval(interval);
      interval = null;
    }

    timerRunning.value = false;
    disabledBtn.value = false;
    timer.value = 60;
  }
});
</script>
