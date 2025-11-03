<template>
  <div class="s_space">
    <div class="container">
      <div>
        <h4 class="main_title mb-4">
          {{ $t("table.title") }}
        </h4>
      </div>

      <div v-if="loading">
        <div class="flex_end mb-4 gap-3">
          <div class="skeleton-filter-icon"></div>
          <div class="skeleton-notice"></div>
        </div>
        <UiTableSkeleton :columns="7" :rows="5" />
      </div>
      <div v-else-if="table_data.length > 0 && !loading">
        <div class="flex_end mb-4" e>
          <h6 class="contain_status">
            <font-awesome-icon :icon="['fas', 'circle-exclamation']" />
            <div>
              {{ $t("maintenance_reports.pay_notice") }}
            </div>
          </h6>
        </div>
        <settelments_table :table_data="table_data" />
        <div class="under_table">
          <h5 class="text-muted">{{ $t("table.total") }} :</h5>
          <h5>
            <span> 123456</span> <span> {{ $t("global.currency") }}</span>
          </h5>
          <ui_btn mode="btn main_btn" @click="pay_modal = true">{{
            $t("table.pay_total")
          }}</ui_btn>
          <Dialog
            class="custom_modal_class text-center"
            v-model:visible="pay_modal"
            modal
            :style="{ width: '30rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          >
            <h5 class="mb-4">
              {{ $t("table.pay_title") }}
            </h5>
            <img src="@/assets/imgs/pay.png" alt="" class="pay_img mb-4" />

            <form @submit.prevent="pay" ref="form">
              <input_main
                type="number"
                v-model="bank_account"
                :placeholder="$t('table.bank_account_placeholder')"
                disabled
              >
                {{ $t("table.bank_account_label") }}
              </input_main>

              <input_upload_img
                :modelValue="image"
                @removeImage="removeImage"
                @update:modelValue="handleMyImgsUpdate"
                name="image"
                commercial_register_copy
              >
                {{ $t("table.transfer_image_label") }}
              </input_upload_img>

              <div v-if="imageValid" class="error-message">
                {{ $t("validation.pay_img_error") }}
              </div>

              <ui_btn class="btn main_btn dxlg mx-auto" type="submit">
                {{ $t("btn.confirm") }}
              </ui_btn>
            </form>
          </Dialog>
          <!-- pay sent to admin success -->
          <Dialog
            class="custom_modal_class text-center"
            v-model:visible="done"
            modal
            :style="{ width: '30rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          >
            <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-4" />
            <h5 class="mb-4">
              {{ $t("table.pay_success_title") }}
            </h5>
            <p class="text-muted mb-4">
              {{ $t("table.pay_success_message") }}
            </p>
            <ui_btn class="btn main_btn w-100" type="button">
              {{ $t("btn.follow") }}
            </ui_btn>
          </Dialog>
        </div>
      </div>
      <shared_no_data v-if="!loading && table_data.length === 0">
       {{ $t("table.no_settelments") }}
      </shared_no_data>
    </div>
  </div>
</template>
<script setup>
// !**************************** data
// api
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);

// refs
const form = ref(null);
const table_data = ref([]);
const image = ref();
const loading = ref(true);
const pay_modal = ref(false);
const done = ref(false);
const { errorToast } = toastMsg();

// validation
const imageValid = ref(false);
const allValid = ref(true);

// !**************************** functions
const validation = () => {
  imageValid.value = !image.value;
  allValid.value = !imageValid.value;
  return allValid.value;
};

const pay = () => {
  if (!validation()) {
    return;
  }
  const fd = new FormData(form.value);
  axios
    .post("company/settlements/store", fd, {
      headers: { Authorization: `Bearer ${token.value}` },
    })
    .then((res) => {
      if (res.data.key === "success") {
        pay_modal.value = false;
        done.value = true;
        setTimeout(() => {
          done.value = false;
        }, 5000);
      } else {
        pay_modal.value = false;

        errorToast(res.data.msg);
      }
    });
};
const get_data = async () => {
  try {
    const res = await axios.get("company/settlements", {
      headers: { Authorization: `Bearer ${token.value}` },
    });
    if (res.data.key === "success") {
      table_data.value = res.data.data.data;
    }
  } finally {
    loading.value = false;
  }
};
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
///////////////////////// Lifecycle
onMounted(get_data);
</script>
