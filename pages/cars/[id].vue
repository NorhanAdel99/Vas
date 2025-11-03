<template>
  <div>
    <!-- Show skeleton when loading -->
    <carsDetailsSkeleton v-if="loading" />

    <!-- Show car details when data is loaded -->
    <cars_details
      v-else
      :data="data"
      :error="error"
      :page-name="page_name"
      @editCar="editCar"
    />

    <!-- Show composable errors -->
    <div
      v-if="carTypesError || carModelsError || carSizesError"
      class="container mb-4"
    >
      <div class="alert alert-warning" role="alert">
        <div v-if="carTypesError">
          خطأ في تحميل أنواع السيارات: {{ carTypesError }}
        </div>
        <div v-if="carModelsError">
          خطأ في تحميل موديلات السيارات: {{ carModelsError }}
        </div>
        <div v-if="carSizesError">
          خطأ في تحميل أحجام السيارات: {{ carSizesError }}
        </div>
      </div>
    </div>
    <!-- all dialogs -->

    <Dialog
      class="custom_modal_class text-center p-0"
      v-model:visible="car_modal"
      modal
      :style="{ width: '35rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '95vw' }"
      :header="$t('cars.edit_car_data')"
    >
      <form ref="formData" @submit.prevent="submitCarForm">
        <div class="d-flex flex-column align-items-center mb-4">
          <input_upload_img
            :modelValue="image"
            @removeImage="removeImage"
            name="image"
            @updateMyImgs="handleMyImgsUpdate"
            id="image"
            @update:modelValue="handleMyImgsUpdate"
          >
          </input_upload_img>
        </div>
        <div
          v-if="data.errors && data.errors.image"
          class="error-message text-center"
        >
          {{ data.errors.image }}
        </div>

        <div class="row">
          <div class="col-md-6">
            <input_main
              v-model="data.chassis_number"
              type="text"
              :placeholder="$t('cars.chassis_number')"
              icon
            >
              {{ $t("cars.chassis_number") }}

              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
            <div
              v-if="data.errors && data.errors.chassis_number"
              class="error-message"
            >
              {{ data.errors.chassis_number }}
            </div>
          </div>

          <div class="col-md-6">
            <div class="contain_input_icon mb-4">
              <label class="form-label d-block">{{ $t("cars.type") }}</label>
              <Dropdown
                v-model="selectedCarType"
                :options="carTypes"
                optionLabel="local_name"
                :placeholder="$t('cars.type')"
                class="w-100"
                @change="selectedCarType && getCarModels(selectedCarType.id)"
              />

              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
            <div v-if="data.errors && data.errors.type" class="error-message">
              {{ data.errors.type }}
            </div>
          </div>
          <div class="col-md-6">
            <div class="contain_input_icon mb-4">
              <label class="form-label d-block">{{ $t("cars.model") }}</label>
              <Dropdown
                v-model="selectedCarModel"
                :options="carModels"
                optionLabel="local_name"
                :placeholder="$t('cars.model')"
                class="w-100"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
            <div v-if="data.errors && data.errors.model" class="error-message">
              {{ data.errors.model }}
            </div>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="data.production_date"
              type="text"
              :placeholder="$t('cars.year')"
              icon
            >
              {{ $t("cars.year") }}
              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
            <div
              v-if="
                data.errors &&
                data.errors.production_date &&
                data.production_date
              "
              class="error-message"
            >
              {{ data.errors.production_date }}
            </div>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="data.color"
              type="text"
              :placeholder="$t('cars.color')"
              icon
            >
              {{ $t("cars.color") }}
              <template #icon>
                <img src="../../assets/imgs/magic-wand.png" alt="" />
              </template>
            </input_main>
            <div v-if="data.errors && data.errors.color" class="error-message">
              {{ data.errors.color }}
            </div>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="data.plate_number"
              type="text"
              :placeholder="$t('cars.plate_number')"
              icon
            >
              {{ $t("cars.plate_number") }}
              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
            <div
              v-if="data.errors && data.errors.plate_number"
              class="error-message"
            >
              {{ data.errors.plate_number }}
            </div>
          </div>
          <div class="col-md-6">
            <div class="contain_input_icon mb-4">
              <label class="form-label d-block">{{ $t("cars.size") }}</label>
              <Dropdown
                v-model="selectedCarSize"
                :options="carSizes"
                optionLabel="name"
                :placeholder="$t('cars.size')"
                class="w-100 mb-4"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
            <div v-if="data.errors && data.errors.size" class="error-message">
              {{ data.errors.size }}
            </div>
          </div>
          <div class="col-md-6">
            <input_upload_img
              :modelValue="license_image"
              @removeImage="removeImage"
              @update:modelValue="handlelicenseImageUpdate"
              name="licence"
              commercial_register_copy
            >
              {{ $t("cars.license") }}
            </input_upload_img>
            <div
              v-if="data.errors && data.errors.licence"
              class="error-message"
            >
              {{ data.errors.licence }}
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <ui_btn mode="btn main_btn mx-auto" type="submit">
            {{ $t("cars.confirm_edit") }}
          </ui_btn>
        </div>
      </form>
    </Dialog>
    <!-- send done successfuly  -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="done"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-3" />

      <h5 class="mb-3">
        {{ message }}
      </h5>
      <p class="text-muted mb-3"></p>
      <ui_btn
        class="btn main_btn w-100"
        type="button"
        link
        @click="car.value = {} ? (done = false) : null"
        :to="`/cars/${car_id}`"
      >
        {{ $t("btn.follow") }}
      </ui_btn>
    </Dialog>
  </div>
</template>

<script setup>
///////////////////// data
const store = useAuthStore();
const { token } = storeToRefs(store);
const gstore = useGlobalStore();
const route = useRoute();
const { page_name } = storeToRefs(gstore);
const data = ref();
const loading = ref(true);
const error = ref(null);
const axios = useApi();
const car_modal = ref(false);
const car = ref(null);
const delete_driver = ref(false);
const done = ref(false);
const message = ref("");
const image = ref();
const license_image = ref();
const { errorToast, successToast } = toastMsg();
const carTypes = ref([]);
const carModels = ref([]);
const carSizes = ref([]);
const carTypesError = ref(null);
const selectedCarType = ref(null);
const selectedCarModel = ref(null);
const selectedCarSize = ref(null);
const formData = ref(null);
const { t } = useI18n({ useScope: "global" });

/////////////////// functions and methods
////////////////////////////////////// Functions
function validateCar(car) {
  const errors = {};
  if (!image.value) errors.image = t("validation.require_image");
  if (!license_image.value) errors.licence = t("validation.require_image");
  // if (!data.value.chassis_number)
  //   errors.chassis_number = t("validation.require_chassis");

  if (!/^[A-Za-z0-9]{17}$/.test(data.value.chassis_number)) {
    errors.chassis_number = t("validation.require_chassis");
  }

  // if (!/^[A-Za-z0-9]{17}$/.test(car.chassis_number)) {
  //   errors.chassis_number = t("validation.require_chassis");
  // }

  if (!selectedCarModel.value) errors.model = t("validation.require_model");
  if (!selectedCarType.value) errors.type = t("validation.require_type");
  if (!data.value.color) errors.color = t("validation.require_color");
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  const currentYear = new Date().getFullYear();
  if (
    !data.value.production_date  || (
    !/^\d{4}$/.test(data.value.production_date) || 
    Number(data.value.production_date) < 1900 || 
    Number(data.value.production_date) > currentYear )
  ) {
    errors.production_date = t("validation.require_year");
  }
  if (!data.value.plate_number)
    errors.plate_number = t("validation.require_plate");
  if (!selectedCarSize.value) errors.size = t("validation.require_size");
  if (!license_image.value) errors.license = t("validation.require_license");
  data.value.errors = errors;
  return Object.keys(errors).length === 0;
}

const submitCarForm = async () => {
  if (!validateCar(data.value)) {
    errorToast("يرجى تعبئة جميع الحقول المطلوبة");
    return;
  }
  const fd = new FormData(formData.value);

  fd.append("_method", "PUT");
  fd.append("chassis_number", data.value.chassis_number);
  fd.append("plate_number", data.value.plate_number);
  fd.append("color", data.value.color);
  fd.append("type_id", selectedCarType.value.id);
  fd.append("model_id", selectedCarModel.value.id);
  fd.append("size_id", selectedCarSize.value.id);
  fd.append("production_date", data.value.production_date);
  fd.append("car_id", data.value.id);
  try {
    const res = await axios.post(`company/cars/update`, fd, {
      headers: {
        Authorization: `Bearer ${store.token}`,
      },
    });
    if (res.data.key === "success") {
      car_modal.value = false;
      message.value = res.data.msg;
      done.value = true;
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast(error);
  }
};
const getCarTypes = async () => {
  try {
    const res = await axios.get("car-types");
    carTypes.value = res.data.data;
  } catch (error) {
    errorToast(error);
  }
};

const getCarModels = async (id = 1) => {
  try {
    const res = await axios.get(`car-models?type_id=${id}`);
    carModels.value = res.data.data;
    console.log("Car models loaded:", carModels.value);
  } catch (error) {
    errorToast(error);
  }
};

async function getCarSizes() {
  try {
    const res = await axios.get("sizes?is_paginated=0");
    if (res.data.key === "success") {
      carSizes.value = res.data.data;
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast(error);
  }
}
const editCar = (car) => {
  car.value = car;
  car_modal.value = true;
};
async function getCarData(id) {
  loading.value = true;
  error.value = null;
  try {
    let url = "";
    let params = {};

    // Different API endpoints based on page_name
    switch (page_name.value) {
      case "cars":
        url = `company/cars/${id}`;
        break;
      case "maintenance_reports":
        url = `company/reports/${id}`;
        break;
      case "settelments":
        url = `company/settlements/order/${id}`;
        break;

      default:
        url = `company/cars/${id}`;
    }

    const res = await axios.get(url, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
      params,
    });

    if (res.data.key == "success") {
      data.value = res.data.data;

      // Ensure car types are loaded before trying to find the selected type
      if (carTypes.value.length === 0) {
        await getCarTypes();
      }

      // Only set selected car type if data.value.type exists
      if (data.value.type && data.value.type.id) {
        selectedCarType.value = carTypes.value.find(
          (type) => type.id === data.value.type.id
        );
        console.log("Selected car type:", selectedCarType.value?.id);

        // Get car models for the selected type first, then set the model
        if (selectedCarType.value) {
          await getCarModels(selectedCarType.value.id);
          await nextTick();

          // Only set selected car model if data.value.model exists
          if (data.value.model && data.value.model.id) {
            selectedCarModel.value = carModels.value.find(
              (model) => model.id === data.value.model.id
            );
          }
        }
      }

      image.value = res.data.data.image;
      license_image.value = res.data.data.licence;

      // Only set selected car size if data.value.size exists
      if (data.value.size && data.value.size.id) {
        selectedCarSize.value = carSizes.value.find(
          (size) => size.id === data.value.size.id
        );
      }
    } else {
      error.value = res.data.msg;
    }
  } catch (err) {
    console.error("Error fetching car data:", err);
    error.value = err.response?.data?.message || "حدث خطأ في جلب البيانات";
  } finally {
    loading.value = false;
  }
}

// Function to get page title based on context
function getPageTitle() {
  switch (page_name.value) {
    case "cars":
      return "بيانات السيارة";
    case "maintenance_reports":
      return "تقرير الصيانة";
    case "settelments":
      return "المطالبات المالية";
    case "orders":
      return "طلبات السيارة";
    default:
      return "بيانات السيارة";
  }
}
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handlelicenseImageUpdate = (newImageUrl) => {
  license_image.value = newImageUrl;
};
///////////////////// Watchers
watch(page_name, async (newPageName) => {
  const carId = route.params.id;
  if (carId) {
    await getCarData(carId);
  }
});

// Watch for car type changes to update models
watch(selectedCarType, (newVal) => {
  if (newVal) {
    getCarModels(newVal.id);
    // Reset selected model when type changes
    selectedCarModel.value = null;
  }
});

///////////////////// Mounted
onMounted(async () => {
  // Load dropdown options first
  await Promise.all([getCarTypes(), getCarSizes()]);

  const carId = route.params.id;
  if (carId) {
    await getCarData(carId);
  }
});
</script>
