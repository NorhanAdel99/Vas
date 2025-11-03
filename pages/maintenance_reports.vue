<template>
  <div class="s_space">
    <div class="container">
      <h4 class="main_title mb-4">{{ $t("aside.maintenance_reports") }}</h4>

      <div v-if="loading">
        <div class="flex_end mb-4 gap-3">
          <div class="skeleton-filter-icon"></div>
          <div class="skeleton-notice"></div>
        </div>
        <UiTableSkeleton :columns="7" :rows="5" />
      </div>

      <div v-else-if="table_data.length > 0 && !loading">
        <div class="flex_end mb-4 gap-3">
          <div class="filter" @click="filter_modal = true">
            <img src="../assets/imgs/sort.png" alt="Filter Icon" />
          </div>
          <h6 class="contain_status d-flex align-items-center gap-2">
            <font-awesome-icon :icon="['fas', 'circle-exclamation']" />
            <span>{{ $t("maintenance_reports.pay_notice") }}</span>
          </h6>
        </div>
        <maintenance_reports_table :table_data="table_data" />
      </div>
      <shared_no_data v-if="!loading && table_data.length === 0">
        {{ $t("table.no_reports") }}
      </shared_no_data>
    </div>

    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="filter_modal"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :header="$t('maintenance_reports.filter_header')"
    >
      <form @submit.prevent="filter_reports">
        <!-- Start Date -->
        <div class="mb-4">
          <label class="form-label">{{
            $t("maintenance_reports.start_date")
          }}</label>
          <Calendar
            v-model="start_date"
            showIcon
            iconDisplay="input"
            :placeholder="$t('maintenance_reports.start_date_placeholder')"
          />
        </div>
        <div class="error-message" v-if="start_date_valid">
          {{ $t("validation.start_date_error") }}
        </div>
        <!-- End Date -->
        <div class="mb-4">
          <label class="form-label">{{
            $t("maintenance_reports.end_date")
          }}</label>
          <Calendar
            v-model="end_date"
            showIcon
            iconDisplay="input"
            :placeholder="$t('maintenance_reports.end_date_placeholder')"
          />
        </div>
        <div class="error-message" v-if="end_date_valid">
          {{ $t("validation.end_date_error") }}
        </div>
        <!-- Chassis Number -->
        <input_main
          v-model="chassis_number"
          type="text"
          :placeholder="$t('maintenance_reports.chassis_number_placeholder')"
          icon
        >
          {{ $t("maintenance_reports.chassis_number") }}
          <template #icon>
            <font-awesome-icon :icon="['far', 'hard-drive']" />
          </template>
        </input_main>
        <div class="error-message" v-if="chassis_number_valid">
          {{ $t("validation.chassis_number_error") }}
        </div>

        <div class="flex_center gap-3 mt-4">
          <ui_btn mode="btn main_btn" type="submit">
            {{ $t("btn.confirm") }}
          </ui_btn>
        </div>
      </form>
    </Dialog>
  </div>
</template>

<script setup>
///////////////////////// data
// Refs
const loading = ref(true);
const filter_modal = ref(false);
const start_date = ref();
const end_date = ref();
const chassis_number = ref("");
const table_data = ref([]);

// Validation
const start_date_valid = ref(false);
const end_date_valid = ref(false);
const chassis_number_valid = ref(false);

// API
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);

///////////////////////// Functions
const get_data = async () => {
  try {
    const res = await axios.get("company/reports", {
      headers: { Authorization: `Bearer ${token.value}` },
    });
    if (res.data.key === "success") {
      table_data.value = res.data.data.data;
    }
  } finally {
    loading.value = false;
  }
};

const validateForm = () => {
  start_date_valid.value = !start_date.value;
  end_date_valid.value = !end_date.value;
  chassis_number_valid.value = !chassis_number.value.trim();

  return !(
    start_date_valid.value ||
    end_date_valid.value ||
    chassis_number_valid.value
  );
};

const filter_reports = async () => {
  if (!validateForm()) return;

  const params = new URLSearchParams({
    start_date: start_date.value,
    end_date: end_date.value,
    chassis_number: chassis_number.value,
  });

  try {
    loading.value = true;
    const res = await axios.get(`company/reports?${params}`, {
      headers: { Authorization: `Bearer ${token.value}` },
    });
    if (res.data.key === "success") {
      table_data.value = res.data.data.data;
      filter_modal.value = false;
    }
  } finally {
    loading.value = false;
  }
};

///////////////////////// Lifecycle
onMounted(get_data);
</script>
