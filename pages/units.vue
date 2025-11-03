<template>
  <div class="s_space">
    <div class="container">
      <div class="row">
        <div class="main_title mb-4">{{ $t("units.title") }}</div>

        <!-- no_data -->
        <shared-no-data v-if="!units.length && !loading">
          {{ $t("units.no") }}
        </shared-no-data>
        <!-- loading -->
        <div class="row" v-if="loading">
          <div class="col-lg-4 col-md-6 mb-4" v-for="i in 6" :key="i">
            <div class="unit_card">
              <div class="flex_between p-3">
                <Skeleton width="100px" height="20px" class="font-bolder" />

                <div class="d-flex gap-2">
                  <Skeleton shape="circle" size="30px" />

                  <Skeleton shape="circle" size="30px" />
                </div>
              </div>

              <hr class="p-0 m-0" />

              <div class="p-3">
                <div class="flex_between mb-3">
                  <Skeleton width="80px" height="16px" class="text-muted" />

                  <Skeleton width="80px" height="16px" />
                </div>

                <div class="flex_between">
                  <Skeleton width="80px" height="16px" class="text-muted" />
                  <div class="d-flex gap-2 align-items-center">
                    <Skeleton shape="circle" size="20px" />

                    <Skeleton width="60px" height="16px" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- not loading && data exist -->
        <div v-else>
          <div class="row">
            <div
              class="col-lg-4 col-md-6 mb-4"
              v-for="unit in units"
              :key="unit.id"
            >
              <div class="unit_card">
                <div class="flex_between p-3">
                  <h6 class="font-bolder">{{ $t("units.unit_info") }}</h6>

                  <div class="d-flex gap-2">
                    <div
                      class="circle_btn"
                      @click="open_unit_modal(unit.id, 'edit')"
                    >
                      <font-awesome-icon :icon="['fas', 'pen']" />
                    </div>

                    <div
                      class="circle_btn bg-danger"
                      @click="deleteUnit(unit.id, 'delete')"
                    >
                      <font-awesome-icon :icon="['fas', 'trash-can']" />
                    </div>
                  </div>
                </div>

                <hr class="p-0 m-0" />

                <div class="p-3">
                  <div class="flex_between mb-3">
                    <div class="text-muted">{{ $t("units.unit_name") }}</div>

                    <div>
                      {{ unit.name }}
                    </div>
                  </div>

                  <div class="flex_between">
                    <div class="text-muted">
                      {{ $t("units.unit_location") }}
                    </div>

                    <div class="d-flex gap-2 align-items-center">
                      <font-awesome-icon
                        class="main_color"
                        :icon="['fas', 'location-dot']"
                      />

                      <span>{{ unit.map_desc }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="flex_between flex-wrap">
          <ui_btn
            mode="btn main_btn  mb-4 gap-1 "
            type="submit"
            @click="open_unit_modal(null, 'add')"
            v-if="!loading"
          >
            <span> {{ $t("units.add_unit") }}</span>
            <span>
              <font-awesome-icon :icon="['fas', 'square-plus']" />
            </span>
          </ui_btn>
          <div v-if="showPaginate && !loading">
            <Paginator
              :rows="pagination?.per_page"
              @page="onPaginated"
              :totalRecords="pagination?.total_items"
              :first="(currentPage - 1) * pagination?.per_page"
              dir="ltr"
            >
            </Paginator>
          </div>
        </div>
      </div>
    </div>

    <!------------ all dialog  ---------------->
    <!-- dialog for units edit or add  -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="unit_modal"
      modal
      :style="{ width: '40rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      :header="
        type === 'add' ? $t('units.unit_info') : $t('units.edit_unit_data')
      "
    >
      <form @submit.prevent="finish_edit">
        <input_main
          v-model="unit_name"
          type="text"
          :placeholder="$t('units.unit_name')"
          icon
        >
          {{ $t("units.unit") }}
          <template #icon>
            <font-awesome-icon :icon="['far', 'hard-drive']" />
          </template>
        </input_main>
        <div v-if="nameValid" class="error-message">
          {{ $t("validation.unit_name") }}
        </div>

        <input_main
          @focus="(location_modal = true), (unit_modal = false)"
          v-model="location"
          type="text"
          :placeholder="$t('units.unit_location')"
          icon
        >
          {{ $t("units.unit_location") }}
          <template #icon>
            <font-awesome-icon :icon="['fas', 'location-dot']" />
          </template>
        </input_main>
        <div v-if="location_valid" class="error-message">
          {{ $t("validation.location_valid") }}
        </div>

        <div class="flex_center gap-3">
          <ui_btn mode="btn main_btn" type="button" @click="finish_modal">
            {{
              type === "add"
                ? $t("units.confirm_add_unit")
                : $t("units.confirm_edit_unit")
            }}
          </ui_btn>
        </div>
      </form>
    </Dialog>
    <!-- dialog for location -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="location_modal"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <h5 class="mb-2">{{ $t("units.select_location_title") }}</h5>
      <p class="text-muted mb-4">{{ $t("units.select_location_desc") }}</p>
      <GoogleMap
        v-if="isEditing"
        apiKey="AIzaSyDiRLD1b58BeIn0vh-Y8gFT0jCM2YIXGMQ"
        language="ar"
        :autocomplete="true"
        @change-address="changeAddress"
        height="360px"
        :location="getLocation"
      />
      <GoogleMap
        v-else
        apiKey="AIzaSyDiRLD1b58BeIn0vh-Y8gFT0jCM2YIXGMQ"
        language="ar"
        :autocomplete="true"
        @change-address="changeAddress"
        height="360px"
      />
      <div class="flex_center gap-3">
        <ui_btn
          mode="btn main_btn"
          type="button"
          @click="(location_modal = false), (unit_modal = true)"
        >
          {{ $t("btn.confirm") }}
        </ui_btn>
        <ui_btn
          mode="btn main_btn transparent"
          type="button"
          @click="location_modal = false"
        >
          {{ $t("btn.back") }}
        </ui_btn>
      </div>
    </Dialog>
    <!-- del -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="delete_unit_modal"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/warn.svg" alt="" class="pay_img mb-4" />
      <h5 class="mb-2">{{ $t("units.delete_unit_title") }}</h5>
      <p class="text-muted mb-4">{{ $t("units.delete_unit_confirm") }}</p>
      <div class="flex_center gap-3">
        <ui_btn
          mode="btn main_btn  "
          type="button "
          @click="confirm_deleteUnit"
        >
          {{ $t("btn.confirm") }}
        </ui_btn>
        <ui_btn
          mode="btn main_btn transparent   "
          type="submit"
          @click="delete_unit_modal = false"
        >
          {{ $t("btn.back") }}
        </ui_btn>
      </div>
    </Dialog>
    <!-- done del or edit or add -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="done"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-3" />
      <div>
        <h5 class="mb-3">
          {{ title }}
        </h5>
        <p class="text-muted mb-3">
          {{ msg }}
        </p>
      </div>

      <ui_btn class="btn main_btn w-100" type="button" @click="done = false">
        {{ $t("btn.follow") }}
      </ui_btn>
    </Dialog>
  </div>
</template>

<script setup>
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  ssr: "false",
});
// ////////////////////////// data
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const loading = ref(true);
const location = ref("");
const unit_name = ref("");
const unitId = ref(null);
const type = ref("");
const delete_unit_modal = ref(false);
const unit_modal = ref(false);
const done = ref(false);
const location_modal = ref(false);
const units = ref([]);
const msg = ref("");
const title = ref("");
// ** map
const Lat = ref("24.7136");
const Lng = ref("46.6753");
const formatted_address = ref("");
const isEditing = ref(false);
const getLocation = ref({});
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const { errorToast, successToast } = toastMsg();
// **  validation
const nameValid = ref(false);
const location_valid = ref(false);
const allValid = ref();
///////////////// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);
const { t } = useI18n({ useScope: "global" });
// ////////////////////////// funstions
/// pagination
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_units();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > 1;
});
/// get unit
const get_units = async () => {
  try {
    loading.value = true;
    const res = await axios.get(
      `company/units?page=${currentPage.value}`,
      config
    );
    units.value = res.data.data.data;
    pagination.value = res.data.data.pagination;
    totalPage.value = pagination.value.total_pages;
    pageLimit.value = pagination.value.per_page;
    loading.value = false;
  } catch (error) {
    loading.value = false;
  }
};

const open_unit_modal = (id, Type) => {
  unitId.value = id;
  type.value = Type;
  unit_modal.value = true;
  if (Type == "edit") {
    location.value = units.value.find((item) => item.id == id).map_desc;
    unit_name.value = units.value.find((item) => item.id == id).name;
    Lat.value = units.value.find((item) => item.id == id).lat;
    Lng.value = units.value.find((item) => item.id == id).lng;
    // formatted_address.value = address.address;
    isEditing.value = true;

    getLocation.value = { lat: Number(Lat.value), lng: Number(Lng.value) };
  } else {
    location.value = "";
    unit_name.value = "";
    isEditing.value = false;
  }
};
/////
const validateForm = () => {
  nameValid.value = !unit_name.value.trim();
  location_valid.value = !location.value.trim();

  allValid.value = !(nameValid.value || location_valid.value);

  return allValid.value;
};
const finish_modal = () => {
  if (!validateForm()) return;
  unit_modal.value = false;
  const fd = new FormData();
  fd.append("name", unit_name.value);
  fd.append("lat", Lat.value);
  fd.append("lng", Lng.value);
  fd.append("map_desc", location.value.split(" ").slice(0, 3).join(" ") || "");

  if (type.value == "edit") {
    fd.append("_method", "PUT");
    fd.append("unit_id", unitId.value);

    axios.post("company/units/update", fd, config).then((res) => {
      if (res.data.key == "success") {
        done.value = true;
        msg.value = t("units.edit_sent");
        title.value = t("units.edit_sent_title");

        setTimeout(() => {
          done.value = false;
        }, 5000);
      } else {
        errorToast(res.data.msg);
      }
    });
  } else {
    axios.post("company/units/store", fd, config).then((res) => {
      if (res.data.key == "success") {
        msg.value = t("units.added_unit");
        title.value = t("units.added_unit_title");

        done.value = true;

        setTimeout(() => {
          done.value = false;
        }, 5000);
        unit_name.value = "";
        location.value = "";
      } else {
        errorToast(res.data.msg);
      }
    });
  }
};

const deleteUnit = (id, Type) => {
  delete_unit_modal.value = true;
  unitId.value = id;
  type.value = Type;
};

const confirm_deleteUnit = () => {
  delete_unit_modal.value = false;
  axios
    .delete(`company/units/${unitId.value}/delete`, config)
    .then((res) => {
      if (res.data.key == "success") {
        done.value = true;

        msg.value = t("units.delete_sent");
        title.value = t("units.delete_sent_title");

        setTimeout(() => {
          done.value = false;
        }, 5000);
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      console.log(err);
    });
};
//// address
const changeAddress = (evt) => {
  location.value = evt.address;
  Lat.value = evt.info.geometry.location.lat();
  Lng.value = evt.info.geometry.location.lng();
  formatted_address.value = evt.info.formatted_address;
  // title.value = evt.info.address_components[2].short_name;
};
// ////////////////////////////// Mounted
onMounted(() => {
  get_units();
});
</script>
<style>
.GoogleMap {
  background: white !important;
  margin-bottom: 1.5rem;
}
.SearchArea {
  margin-bottom: 1.5rem;
}
</style>
