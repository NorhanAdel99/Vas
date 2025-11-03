<template>
  <div class="s_space">
    <div class="container">
      <!-- Skeleton Loader -->
      <div v-if="loading" class="global_contact_card contract_card w-75">
        <div class="text-center mb-3">
          <Skeleton width="200px" height="200px" class="mb-2 mx-auto" />
        </div>
        <Skeleton height="2rem" class="mb-3 mx-auto w-50" />
        <Skeleton height="2.5rem" class="mb-3 w-100" />
        <div class="text-center">
          <Skeleton width="200px" height="40px" class="mb-2 mx-auto" />
          <Skeleton width="200px" height="40px" class="mx-auto" />
        </div>
      </div>

      <div class="global_contact_card contract_card w-75" v-else>
        <div class="text-center mb-3">
          <img
            src="../assets/imgs/login.svg"
            alt="VAS Logo"
            class="contract_logo mb-2"
          />
        </div>
        <h2 class="main_title text-center mb-4">
          {{ $t("partnership.title") }}
        </h2>

        <div class="mb-2 form-label">
          <span class="contract_label">{{
            $t("partnership.expiry_label")
          }}</span>
        </div>

        <div class="contract_bar mb-4">
          <font-awesome-icon :icon="['fas', 'clock']" class="text-muted" />
          <span class="contract_date text-muted">
            {{ data?.end_date }}
          </span>
        </div>
        <div class="text-center">
          <button
            class="btn main_btn mb-3 mx-auto dxxlg"
            :disabled="data?.can_renew == false"
            @click="showRenewDialog = true"
          >
            {{ $t("partnership.renew") }}
          </button>
          <a
            :href="data?.file"
            :download="data?.file"
            target="_blank"
            class="btn main_btn transparent mx-auto dxxlg"
          >
            {{ $t("partnership.download_pdf") }}
          </a>
        </div>
      </div>
      <!-- Renew Contract Dialog -->
      <Dialog
        v-model:visible="showRenewDialog"
        modal
        class="renew_contract_dialog text-center"
        :style="{ width: '370px' }"
      >
        <img
          src="../assets/imgs/renew.svg"
          alt=""
          class="mb-3"
          style="width: 160px; height: 140px; object-fit: contain"
        />
        <div class="fw-bold mb-2" style="font-size: 18px">
          {{ $t("partnership.renew_dialog_title") }}
        </div>
        <div class="mb-4 text-muted" style="font-size: 15px">
          {{ $t("partnership.renew_dialog_desc") }}
        </div>
        <div class="flex_center gap-3">
          <ui_btn mode="btn main_btn" type="button" @click="confirmRenew">
            {{ $t("btn.confirm") }}
          </ui_btn>
          <ui_btn
            mode="btn main_btn transparent"
            type="button"
            @click="showRenewDialog = false"
          >
            {{ $t("btn.back") }}
          </ui_btn>
        </div>
      </Dialog>
      <!-- Success Dialog -->
      <Dialog
        v-model:visible="showSuccessDialog"
        modal
        class="renew_contract_dialog text-center"
        :style="{ width: '370px' }"
      >
        <img
          src="../assets/imgs/ok.svg"
          alt=""
          class="mb-3"
          style="width: 160px; height: 140px; object-fit: contain"
        />
        <div class="fw-bold mb-4" style="font-size: 18px">
          {{ msg }}
        </div>
        <ui_btn
          mode="btn main_btn w-100"
          type="button"
          @click="showSuccessDialog = false"
        >
          {{ $t("partnership.success_btn") }}
        </ui_btn>
      </Dialog>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
const showRenewDialog = ref(false);
const showSuccessDialog = ref(false);
const axios = useApi();
const store = useAuthStore();
const token = storeToRefs(store).token;
const data = ref();
const loading = ref(true);
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const msg = ref("");
const { successToast, errorToast } = toastMsg();
function confirmRenew() {
  showRenewDialog.value = false;
  axios.post("company/contracts/renew", {}, config).then((res) => {
    if (res.data.key === "success") {
      msg.value = res.data.msg;
      showSuccessDialog.value = true;
      get_contract();
    } else {
      errorToast(res.data.msg);
    }
  });
}
const get_contract = () => {
  loading.value = true;

  axios
    .get("company/contracts", config)
    .then((res) => {
      if (res.data.key === "success") {
        data.value = res.data.data;
      }
    })
    .catch((err) => {
      console.log(err);
    });
  loading.value = false;
};
onMounted(() => {
  get_contract();
});
</script>

<style scoped l>
.contract_card {
  padding: 2.5rem 2rem;
}
.contract_logo {
  width: 180px;
  height: 200px;
  object-fit: contain;
  display: block;
  margin: 0 auto 10px auto;
}
.contract_label {
  font-size: 1rem;
  color: #444;
}
.contract_date {
  font-size: 0.95rem;
  color: #888;
}
.contract_bar {
  background: #e5e5e5;
  height: 40px;
  border-radius: 7px;
  margin-bottom: 2rem;
  display: flex;
  align-items: center;
  gap: 5px;
  padding: 10px;
}
.contract_btn {
  min-width: 240px;
  font-weight: 500;
  font-size: 1.1rem;
}
.contract_pdf_btn {
  background: #fff;
  color: #1976d2;
  border: 1px solid #1976d2;
  border-radius: 7px;
  font-weight: 500;
  font-size: 1.05rem;
  margin-top: 10px;
  transition: background 0.2s, color 0.2s;
  width: 230px;
  height: 48px;
}
.contract_pdf_btn:hover {
  background: #1676a9;
  color: #fff;
}
.renew_contract_dialog .p-dialog-content {
  padding: 2rem 1.5rem 1.5rem 1.5rem !important;
}
.dialog_btn_cancel {
  background: #fff;
  color: #1976d2;
  border: 1px solid #1976d2;
  border-radius: 7px;
  font-weight: 500;
  font-size: 1.05rem;
  height: 48px;
  transition: background 0.2s, color 0.2s;
  margin-left: 5px;
}
.dialog_btn_cancel:hover {
  background: #f5f5f5;
  color: #1976d2;
}
.w-75 {
  @media (max-width: 991px) {
    width: 100% !important;
  }
}
</style>
