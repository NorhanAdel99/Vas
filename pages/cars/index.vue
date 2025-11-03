<template>
  <div class="s_space">
    <div class="container">
      <h2 class="main_title mb-4">{{ $t("cars.my_cars") }}</h2>

      <div>
        <cars_all
          :cars="cars"
          :loading="loading"
          :edit="true"
          @editCar="edit_car"
          @selectCar="select_car"
          :selectedCarId="selectedCarId"
        />
        <div class="flex_between flex-wrap">
          <ui_btn
            mode="btn main_btn  mt-4 gap-2 "
            link
            to="cars/add"
            v-if="!loading && cars.length > 0"
          >
            <span> {{ $t("cars.add_new_car") }}</span>
            <span>
              <font-awesome-icon :icon="['fas', 'square-plus']" />
            </span>
          </ui_btn>
          <div v-if="showPaginate && !loading">
            <Paginator
              :rows="pagination?.per_page"
              @page="onPaginated"
              :totalRecords="pagination?.total_items"
              dir="ltr"
            >
            </Paginator>
          </div>
        </div>
      </div>

      <!-- all dialog -->
      <!-- edit car data  -->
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
            v-if="car.errors && car.errors.image"
            class="error-message text-center"
          >
            {{ car.errors.image }}
          </div>

          <div class="row">
            <div class="col-md-6">
              <input_main
                v-model="car.chassis_number"
                type="text"
                :placeholder="$t('cars.chassis_number')"
                icon
              >
                {{ $t("cars.chassis_number") }}

                <template #icon>
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </template>
              </input_main>
              <div
                v-if="car.errors && car.errors.chassis_number"
                class="error-message"
              >
                {{ car.errors.chassis_number }}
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
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </div>
              </div>
              <div v-if="car.errors && car.errors.type" class="error-message">
                {{ car.errors.type }}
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
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </div>
              </div>
              <div v-if="car.errors && car.errors.model" class="error-message">
                {{ car.errors.model }}
              </div>
            </div>
            <div class="col-md-6">
              <input_main
                v-model="car.production_date"
                type="text"
                :placeholder="$t('cars.year')"
                icon
              >
                {{ $t("cars.year") }}
                <template #icon>
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </template>
              </input_main>
              <div
                v-if="
                  car.errors &&
                  car.errors.production_date &&
                  car.production_date
                "
                class="error-message"
              >
                {{ car.errors.production_date }}
              </div>
            </div>
            <div class="col-md-6">
              <input_main
                v-model="car.color"
                type="text"
                :placeholder="$t('cars.color')"
                icon
              >
                {{ $t("cars.color") }}
                <template #icon>
                  <img src="../../assets/imgs/magic-wand.png" alt="" />
                </template>
              </input_main>
              <div v-if="car.errors && car.errors.color" class="error-message">
                {{ car.errors.color }}
              </div>
            </div>
            <div class="col-md-6">
              <input_main
                v-model="car.plate_number"
                type="text"
                :placeholder="$t('cars.plate_number')"
                icon
              >
                {{ $t("cars.plate_number") }}
                <template #icon>
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </template>
              </input_main>
              <div
                v-if="car.errors && car.errors.plate_number"
                class="error-message"
              >
                {{ car.errors.plate_number }}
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
                  <img
                    src="@/assets/imgs/driving-license_18313254.svg"
                    alt=""
                  />
                </div>
              </div>
              <div v-if="car.errors && car.errors.size" class="error-message">
                {{ car.errors.size }}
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
                v-if="car.errors && car.errors.licence"
                class="error-message"
              >
                {{ car.errors.licence }}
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
    </div>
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
        @click="car.value = {} ? (done = false , selectedCarId = null) : null"
        :to="`/cars/${car_id}`"
      >
        {{ $t("btn.follow") }}
      </ui_btn>
    </Dialog>
  </div>
</template>

<script setup>
import { faSdCard } from "@fortawesome/free-solid-svg-icons";

///////////////////////////////// 1`
const store = useAuthStore();
const { token } = storeToRefs(store);
const axios = useApi();
const gstore = useGlobalStore();
const { driverId } = storeToRefs(gstore);
const loading = ref(true);
const cars = ref([]);
const car_id = ref("");
const car_modal = ref(false);
const image = ref();
const license_image = ref();
const done = ref(false);
const message = ref("");
const { successToast, errorToast } = toastMsg();
const car = ref({});
const formData = ref(null);
const carTypes = ref([]);
const { t } = useI18n({ useScope: "global" });
const selectedCarId = ref(null);
// Computed property to ensure dropdown value is reactive

const selectedCarType = ref(null);
const selectedCarModel = ref(null);
const selectedCarSize = ref(null);
const carModels = ref([]);
const carSizes = ref([]);
///////////////// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);

///////////////////////////////////////// functions
/// pagination
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_cars();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > 1;
});

const getCarTypes = async () => {
  try {
    const res = await axios.get("car-types");
    carTypes.value = res.data.data;
  } catch (error) {
    errorToast(error);
  }
};
const getCarModels = async (id = 1) => {
  selectedCarModel.value = null;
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
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handlelicenseImageUpdate = (newImageUrl) => {
  license_image.value = newImageUrl;
};
const edit_car = async (Car) => {
  car.value = Car;

  // Ensure dropdown options are loaded first
  if (carTypes.value.length === 0) {
    await getCarTypes();
  }
  if (carSizes.value.length === 0) {
    await getCarSizes();
  }

  try {
    const res = await axios.get(`company/cars/${Car.id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });

    if (res.data.key === "success") {
      car.value = res.data.data;

      selectedCarType.value = carTypes.value.find(
        (type) => type.id === car.value.type.id
      );
      console.log("Selected car type:", selectedCarType.value.id);

      // Get car models for the selected type first, then set the model
      if (selectedCarType.value) {
        await getCarModels(selectedCarType.value.id);
        await nextTick();
        selectedCarModel.value = carModels.value.find(
          (model) => model.id === car.value.model.id
        );
      }

      selectedCarSize.value = carSizes.value.find(
        (size) => size.id === car.value.size.id
      );
      license_image.value = car.value.licence;
      image.value = car.value.image;
      console.log(selectedCarType.value);
      // Ensure DOM is updated
      await nextTick();
    }
  } catch (error) {
    errorToast(error);
  }
  if (car.value.type) {
    car_modal.value = true;
  }
};
// get cars
const get_cars = async () => {
  let url = "";
  if (gstore.page_name == "assign_driver_to_car") {
    url = `company/cars?page=${currentPage.value}&has_driver=0`;
  } else {
    url = `company/cars?page=${currentPage.value}`;
  }
  await axios
    .get(url, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key === "success") {
        cars.value = res.data.data.data;
        pagination.value = res.data.data.pagination;
        totalPage.value = pagination.value.total_pages;
        pageLimit.value = pagination.value.per_page;
      }
    })
    .finally(() => {
      loading.value = false;
    });
};
const select_car = async (car) => {
  selectedCarId.value = car.id;
  car_id.value = car.id;
  try {
    const res = await axios.post(
      "company/drivers/select-car",
      {
        car_id: car.id,
        driver_id: driverId.value,
        _method: "PATCH",
      },
      {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      }
    );
    if (res.data.key === "success") {
      message.value = res.data.msg;

      done.value = true;
      setTimeout(() => {
        selectedCarId.value = null;
      }, 1000);

      if (gstore.page_name == "cars") {
        return;
      } else {
        gstore.set_page_name(null);
      }
    } else {
      errorToast(res.data.msg);
      selectedCarId.value = null;

    }
  } catch (error) {
    errorToast(error.response.data.msg);
    selectedCarId.value = null;

  }
};
function validateCar(car) {
  const errors = {};
  if (!car.image) errors.image = t("validation.require_image");
  if (!license_image.value) errors.licence = t("validation.require_image");
  if (!/^[A-Za-z0-9]{17}$/.test(car.chassis_number)) {
    errors.chassis_number = t("validation.require_chassis");
  }
  if (!selectedCarModel.value) errors.model = t("validation.require_model");
  if (!selectedCarType.value) errors.type = t("validation.require_type");
  if (!car.color) errors.color = t("validation.require_color");
  const dateRegex = /^\d{4}-\d{2}-\d{2}$/;

  const currentYear = new Date().getFullYear();
  if (
    !car.production_date || // empty
    !/^\d{4}$/.test(car.production_date) || // not 4-digit year
    Number(car.production_date) < 1900 || // before 1900
    Number(car.production_date) > currentYear // future year
  ) {
    errors.production_date = t("validation.require_year");
  }

  // if (!car.plate_number) errors.plate_number = t("validation.require_plate");

  if (
    !car.plate_number ||
    car.plate_number.trim() === "" ||
    !/^[A-Za-z0-9]{4,10}$/.test(car.plate_number)
  ) {
    errors.plate_number = t("validation.require_plate");
    console.log("Plate number validation failed:", car.plate_number);
  }

  if (!selectedCarSize.value) errors.size = t("validation.require_size");
  if (!license_image.value) errors.license = t("validation.require_license");
  car.errors = errors;
  return Object.keys(errors).length === 0;
}

const submitCarForm = async () => {
  if (!validateCar(car.value)) {
    errorToast("يرجى تعبئة جميع الحقول المطلوبة");
    return;
  }
  const fd = new FormData(formData.value);

  fd.append("_method", "PUT");
  fd.append("chassis_number", car.value.chassis_number);
  fd.append("plate_number", car.value.plate_number);
  fd.append("color", car.value.color);
  fd.append("type_id", selectedCarType.value.id);
  fd.append("model_id", selectedCarModel.value.id);
  fd.append("size_id", selectedCarSize.value.id);
  fd.append("production_date", car.value.production_date);
  fd.append("car_id", car.value.id);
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
///////////////////////////// mounted
onMounted(async () => {
  get_cars();
  await Promise.all([getCarTypes(), getCarSizes()]);
});
onUnmounted(() => {
  if (gstore.page_name == "cars") {
    return;
  } else {
    gstore.set_page_name(null);
  }
});
</script>

<style scoped lang="scss">
.cars_grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
  gap: 2rem;
}

.car_card {
  background: #f7fafd;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 2px 8px #0001;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 320px;
  position: relative;
  .circle_btn,
  .absolute {
    position: absolute;
    top: 10px;
    left: 10px;
    cursor: pointer;
    z-index: 1;
  }
}

.car_img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 24px 24px 0 0;
}

.car_info {
  background: #5bb3d6;
  color: #fff;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 0 0 24px 24px;
  min-height: 85px;
  height: 100%;
}

.car_info.no-driver {
  background: #888;
}

.car_driver {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 1rem;
}

.driver_img {
  width: 50px;
  height: 50px;
  border-radius: 12px;
  object-fit: cover;
  margin-right: 8px;
}

.car_type {
  font-size: 1rem;
  font-weight: bold;
  text-align: start;
}
.no-cars-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  text-align: center;
  direction: rtl;
  background-color: #fff;
  font-family: Tahoma, sans-serif;
  .home_height {
    height: fit-content;
  }
}

.title {
  position: absolute;
  top: 20px;
  right: 30px;
  font-size: 18px;
  color: #333;
}

.empty-state {
  max-width: 320px;
}

.empty-state img {
  width: 80px;
  margin-bottom: 20px;
}

.empty-state h2 {
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
}

.empty-state p {
  font-size: 14px;
  color: #777;
  margin-bottom: 20px;
}

.add-car-btn {
  background-color: #0d6efd;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

.plus {
  font-size: 16px;
  font-weight: bold;
}
.no_cars_title {
}
</style>
