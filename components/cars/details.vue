<template>
  <div class="s_space">
    <!-- Error Message -->
    <div v-if="error" class="container mb-4">
      <div class="alert alert-danger" role="alert">
        {{ error }}
      </div>
    </div>

    <div class="container">
      <!-- No Data State -->
      <div
        v-if="!data || Object.keys(data).length === 0"
        class="text-center py-5"
      >
        <div class="no-data-state">
          <img
            src="@/assets/imgs/no_cars.svg"
            alt="No Data"
            class="no-data-image mb-3"
          />
          <h5 class="text-muted">لا توجد بيانات متاحة</h5>
          <p class="text-muted">لم يتم العثور على بيانات السيارة</p>
        </div>
      </div>

      <!-- Car Details Content -->
      <div v-else>
        <h5 class="main_title mb-4"> {{ $t("cars.car_details") }} </h5>
        <div class="row g-4">
          <!-- Car Image -->
          <div class="col-md-6 d-flex flex-column align-items-center">
            <img
              v-if="data?.image || data.car.image"
              :src="data?.image || data.car.image"
              alt="car"
              class="car_img_details m-1 mb-4"
            />
            <div
              v-else
              class="car_img_details m-1 mb-4 d-flex align-items-center justify-content-center bg-light"
            >
              <span class="text-muted">لا توجد صورة</span>
            </div>
          </div>
          <!-- Car Info-->
          <div class="col-md-6">
            <div class="box m-1 bg-white mb-4">
              <div class="p-3 flex_between gap-2">
                <h5 class="font-bold">بيانات السيارة</h5>
                <div
                  class="circle_btn"
                  @click="$emit('editCar', data)"
                  v-if="edit"
                >
                  <font-awesome-icon :icon="['fas', 'pen']" />
                </div>
              </div>
              <hr class="m-0 p-0" />
              <div class="p-3">
                <div class="flex_between mb-3">
                  <div class="text-muted">
                    {{ $t("cars.chassis_number") }} :
                  </div>
                  <div>
                    {{ data.chassis_number || data.car.chassis_number }}
                  </div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.car_color") }} :</div>
                  <div>{{ data.color || data.car.color }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">
                    {{ $t("cars.car_type_label") }} :
                  </div>
                  <div>{{ data?.type?.name || data.car.type.name }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.car_model") }} :</div>
                  <div>{{ data?.model?.name || data.car.model.name }}</div>
                </div>

                <div class="flex_between mb-3">
                  <div class="text-muted">
                    {{ $t("cars.production_year") }} :
                  </div>
                  <div>
                    {{ data?.production_date || data.car.production_date }}
                  </div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.plate_number") }} :</div>
                  <div>{{ data?.plate_number || data.car.plate_number }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.car_size") }} :</div>
                  <div>{{ data?.size?.name || data.car.size.name }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.driving_license") }}</div>
                  <div>
                    <img
                      :src="data?.licence || data.car.licence"
                      alt="car license"
                      class="driver_car_details lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Visits Table -->

          <div
            class="col-md-6"
            v-if="!showVisitDetails && showAll && data?.last_visits.length > 0"
          >
            <div class="overflow-hidden">
              <div
                class="box m-1 bg-white mb-4 animate__animated animate__fadeInDown"
              >
                <div class="p-3">
                  <h5 class="font-bold">{{ $t("cars.previous_visits") }}</h5>
                </div>
                <hr class="p-0 m-0" />
                <div class="p-3">
                  <div
                    class="flex_between mb-3"
                    v-for="visit in displayedVisits"
                    :key="visit.id"
                  >
                    <div class="text-muted">
                      <span>{{ $t("cars.visit_date") }} : </span
                      ><span class="text-dark">{{ visit.created_at }} </span>
                    </div>
                    <div
                      class="main_color cursor-pointer"
                      @click="visit_details(visit.id)"
                    >
                      {{ $t("cars.show_details") }}
                    </div>
                  </div>
                  <div class="visit-more text-center mt-3" v-if="last_visits.length > 7">
                    <div class="visit-more-link main_color cursor-pointer">
                      <div v-if="showAllVisits" @click="show_less">
                        {{ $t("cars.show_less") }}
                      </div>
                      <div v-else @click="show_more">
                        {{ $t("cars.show_more") }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Visit Details Block -->

          <div
            class="col-md-6 overflow-hidden"
            v-if="showVisitDetails && showAll && data?.last_visits.length > 0"
          >
            <div>
              <div
                class="box m-1 bg-white mb-4 animate__animated animate__fadeInDown"
              >
                <div class="flex_between p-3">
                  <h5 class="font-bold">{{ $t("cars.visit_data") }}</h5>
                  <div
                    class="btn main_btn xsm cursor-pointer"
                    @click="showVisitDetails = false"
                  >
                    {{ $t("btn.go_back") }}
                  </div>
                </div>
                <hr class="p-0 m-0" />
                <div class="visit-details-flex p-3 pb-0">
                  <div class="visit-details-col border_end">
                    <h5 class="border-0 mb-4">
                      {{ $t("cars.service_details") }} :
                    </h5>
                    <div
                      v-for="s in visit_details_data.services"
                      :key="s"
                      class="mb-3"
                    >
                      <span> {{ $t("cars.service_name") }} : </span>
                      <span> {{ s }} </span>
                    </div>
                  </div>
                  <div class="visit-details-col border_end">
                    <h5 class="border-0 mb-4">
                      {{ $t("cars.spare_parts") }} :
                    </h5>
                    <div
                      v-for="product in visit_details_data.products"
                      :key="product"
                      class="mb-3"
                    >
                      <span> {{ $t("cars.part_name") }} : </span>
                      <span> {{ product }} </span>
                    </div>
                  </div>

                  <div class="visit-details-col">
                    <h5 class="border-0 mb-4">
                      {{ $t("cars.visit_details") }} :
                    </h5>
                    <div>
                      <div class="mb-3">
                        {{ $t("cars.visit_date") }} :
                        {{ visit_details_data.created_at }}
                      </div>
                      <div class="mb-3">
                        {{ $t("cars.odometer") }} :
                        <span style="color: #1783b0; font-weight: 500">{{
                          visit_details_data.num_of_kms
                        }}</span>
                        {{ $t("cars.meter") }}
                      </div>
                      <div class="mb-3">
                        <span>
                          {{ $t("cars.total") }} :
                          <span style="color: #1783b0; font-weight: 700">
                            {{ visit_details_data.total }}
                            {{ visit_details_data.currency }}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="p-3 pt-0" v-if="data?.note">
                  <b class="mb-2">{{ $t("cars.notes") }} :</b>
                  <div class="text-muted" style="font-size: 15px">
                    {{ data?.note }}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Driver Info -->
          <div class="col-md-6" v-if="data.driver !== null">
            <div class="box m-1 bg-white mb-4">
              <div class="p-3 flex_between gap-2">
                <div class="flex_start gap-2">
                  <img
                    :src="data.driver.image"
                    alt="driver license"
                    class="driver_car_details"
                  />
                  <h5 class="font-bold">{{ data.driver.name }}</h5>
                </div>
                <h6
                  v-if="
                    page_name !== 'maintenance_reports' &&
                    page_name !== 'settelments'
                  "
                  class="text-danger text-underline cursor-pointer"
                  @click="unselect_driver = true"
                >
                  {{ $t("cars.unassign_driver") }}
                </h6>
              </div>
              <hr class="m-0 p-0" />
              <div class="p-3">
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.mobile_number") }} :</div>
                  <div>{{ data.driver.phone }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.id_number") }} :</div>
                  <div>{{ data.driver.identifier_number }}</div>
                </div>
                <div class="flex_between mb-3">
                  <div class="text-muted">{{ $t("cars.driver_license") }}</div>
                  <div>
                    <img
                      :src="data.driver.driving_license"
                      alt="car license"
                      class="driver_car_details lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- previous drivers -->
          <div
            class="col-md-6"
            v-if="
              page_name !== 'maintenance_reports' && page_name !== 'settelments'
            "
          >
            <div class="box m-1 bg-white mb-4">
              <div class="p-3 flex_between gap-2">
                <h5 class="font-bold">{{ $t("cars.previous_drivers") }}</h5>
              </div>
              <hr class="m-0 p-0" />
              <div class="p-3" v-if="data?.last_drivers?.length > 0">
                <div
                  class="flex_between mb-3"
                  v-for="i in data?.last_drivers"
                  :key="i"
                >
                  <div class="text-muted">
                    {{ $t("cars.previous_driver_name") }} :
                  </div>
                  <div>{{ i?.driver_name }}</div>
                </div>
              </div>
              <div v-else>
                <div class="text-muted p-4 text-center font-bolder">
                  {{ $t("cars.no_previous_drivers") }}
                </div>
              </div>
            </div>
          </div>

          <!-- assign driver -->
          <div v-if="data.driver === null">
            <ui_btn mode="btn main_btn  mt-4 gap-2 " @click="assign_driver">
              <span> {{ $t("cars.assign_driver") }}</span>
              <span>
                <font-awesome-icon :icon="['fas', 'square-plus']" />
              </span>
            </ui_btn>
          </div>
        </div>
      </div>
    </div>
    <!-- dialog for unassign driver -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="unselect_driver"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/warn.svg" alt="" class="pay_img mb-4" />
      <h5 class="mb-2">{{ $t("cars.unassign_driver_title") }}</h5>
      <p class="text-muted mb-4">
        {{ $t("cars.unassign_driver_confirm") }}
      </p>
      <div class="flex_center gap-3">
        <ui_btn
          mode="btn main_btn  "
          type="button "
          @click="confirm_unselectDriver"
        >
          {{ $t("btn.confirm") }}
        </ui_btn>
        <ui_btn mode="btn main_btn transparent   " type="button" @click="unselect_driver = false">
          {{ $t("btn.back") }}
        </ui_btn>
      </div>
    </Dialog>
    <!-- unassign driver done -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="done"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-4" />
      <h5 class="mb-4">{{ message }}</h5>
      <!-- <p class="text-muted mb-4">
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Enim, fuga!
      </p> -->
      <div class="flex_center gap-3">
        <ui_btn mode="btn main_btn  " type="button " @click="assign_driver">
          {{ $t("btn.assign_driver") }}
        </ui_btn>
        <ui_btn
          mode="btn main_btn transparent   "
          type="button"
          @click="done = false"
        >
          {{ $t("btn.back") }}
        </ui_btn>
      </div>
    </Dialog>
  </div>
</template>

<script setup>
// !************************* props and emits
const emit = defineEmits(["editCar", "unassignDriver"]);
const props = defineProps({
  data: {
    type: Object,
    default: () => ({}),
  },
  page_title: {
    type: String,
    default: "cars",
  },
  loading: {
    type: Boolean,
    default: false,
  },
  error: {
    type: String,
    default: "",
  },
  previous_drivers: {
    type: Boolean,
    default: false,
  },
});
// !************************* data and refs
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const gstore = useGlobalStore();
const showVisitDetails = ref(false);
const showAll = ref(false);
const previous_drivers = ref(false);
const delete_driver = ref(false);
const driver_id = ref(null);
const done = ref(false);
const car_modal = ref(false);
const image = ref();
const license_image = ref();
const unselect_driver = ref(false);
const message = ref("");
const edit = ref(true);
const { page_name } = storeToRefs(gstore);
const visit_details_data = ref("");

const last_visits = ref([]); // Store all visits fetched from API
const showAllVisits = ref(false); // Controls whether to show all or just a few

const displayedVisits = computed(() => {
  return showAllVisits.value ? last_visits.value : last_visits.value.slice(0, 7);
});

watch(
  () => props.data.last_visits,
  (newVal) => {
    if (newVal && (page_name.value === "maintenance_reports" || page_name.value === "settelments")) {
      last_visits.value = newVal; // Store the full array, don't slice here
    }
  },
  { immediate: true, deep: true }
);

const carForm = ref({
  image: null,
  chassis: "4598 8756 8977",
  model: "كامري",
  type: "big",
  color: "black",
  year: 2012,
  plate: "125469765498",
  size: "big",
  license: "",
});
const { errorToast, successToast } = toastMsg();

const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handlelicenseImageUpdate = (newImageUrl) => {
  license_image.value = newImageUrl;
};

const assign_driver = () => {
  done.value = false;
  // set page name to  assign_driver to check for it in drivers to assign driver
  gstore.set_page_name("assign_driver");
  gstore.set_carId(props.data.id);
  navigateTo("/drivers");
};
// unselect driver
// unassign driver
const confirm_unselectDriver = async () => {
  try {
    const res = await axios.post(
      `company/cars/unassign-driver`,
      {
        car_id: useRoute().params.id,
        driver_id: props.data.driver.id,
      },
      {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      }
    );
    if (res.data.key === "success") {
      successToast(res.data.msg);
      props.data.driver = null;
      unselect_driver.value = false;
      message.value = res.data.msg;
      done.value = true;
    } else {
      unselect_driver.value = false;

      errorToast(res.data.msg);
    }
  } catch (e) {
    unselect_driver.value = false;
    errorToast(e);
  }
};

const show_more = () => {
  showAllVisits.value = true;
};
const show_less = () => {
  showAllVisits.value = false;
};
const visit_details = async (id) => {
  showVisitDetails.value = true;
  let url = `company/reports/show-last-visit/${id}`;

 
  try {
    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key === "success") {
      visit_details_data.value = res.data.data;
      console.log(res.data.data);
    } else {
      console.log(res.data.msg);
    }
  } catch (e) {
    console.log(e);
  }
};
// handle submit (fake)
function submitCarForm() {}
onMounted(async () => {
  // Fetch car data for dropdowns

  // Set page-specific states
  if (
    page_name.value === "maintenance_reports" ||
    page_name.value === "settelments"
  ) {
    showAll.value = true;
    showVisitDetails.value = false;
    edit.value = false;
  }
  if (page_name.value === "cars") {
    previous_drivers.value = true;
    showAll.value = false;
  }
});
</script>
