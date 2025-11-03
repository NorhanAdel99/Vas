<template>
  <div class="s_space">
    <div class="container">
      <div class="main_title">
        {{ $t("cars.add_new_car") }}
      </div>
      <!-- loading -->
      <div v-if="loading">
        <div class="flex_center">
          <skeleton shape="circle" width="130px" height="130px" class="mb-4" />
        </div>
        <div class="row">
          <div class="col-md-6 mb-4" v-for="i in 8" :key="i">
            <skeleton width="10rem" height="20px" class="mb-2" />

            <skeleton width="100%" height="40px" />
          </div>
        </div>
        <div class="flex_center flex-column my-5">
          <skeleton width="10rem" height="20px" class="mb-3" />

          <skeleton width="300px" height="50px" class="mb-3" />
          <skeleton width="300px" height="50px" class="mb-3" />
        </div>
      </div>
      <!-- end loading -->
      <!-- cars -->
      <div v-else>
        <!-- <div class="main_title">{{ $t("cars.add_car") }} #{{ index + 1 }}</div> -->
        <div v-for="(car, index) in cars" :key="index" class="mb-5">
          <div
            v-if="cars.length > 1"
            class="text-danger cursor-pointer mb-2 text-end font-bold"
            @click="removeCar(index)"
          >
            {{ $t("cars.remove") }}
          </div>
          <form ref="car_forms" @submit.prevent="submitCarForm(index)">
            <div class="d-flex flex-column align-items-center mb-4">
              <input_upload_img
                :modelValue="car.image"
                remove
                @removeImage="() => removeImage(index, car, 'image')"
                :name="`cars[${index}][image]`"
                @updateMyImgs="(val) => handleMyImgsUpdate(index, val)"
                :id="`image[${index}]`"
                @update:modelValue="(val) => handleMyImgsUpdate(index, val)"
              />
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
                  min="0"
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
                  <label class="form-label d-block">{{
                    $t("cars.type")
                  }}</label>
                  <Dropdown
                    v-model="car.type"
                    :options="carTypes"
                    optionLabel="local_name"
                    optionValue="id"
                    :placeholder="$t('cars.type')"
                    class="w-100 mb-4"
                    @change="car.type && getCarModels(car.type)"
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
                  <label class="form-label d-block">{{
                    $t("cars.model")
                  }}</label>
                  <Dropdown
                    v-model="car.model"
                    :options="carModels"
                    optionLabel="local_name"
                    optionValue="id"
                    :placeholder="$t('cars.model')"
                    class="w-100 mb-4"
                  />
                  <div class="input_icon">
                    <img
                      src="@/assets/imgs/driving-license_18313254.svg"
                      alt=""
                    />
                  </div>
                </div>
                <div
                  v-if="car.errors && car.errors.model"
                  class="error-message"
                >
                  {{ car.errors.model }}
                </div>
              </div>
              <div class="col-md-6">
                <input_main
                  v-model="car.production_date"
                  type="number"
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
                  v-if="car.errors && car.errors.production_date"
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
                  @keypress="preventNumbers"
                  @paste="blockPaste"
                >
                  {{ $t("cars.color") }}
                  <template #icon>
                    <img src="../../assets/imgs/magic-wand.png" alt="" />
                  </template>
                </input_main>
                <div
                  v-if="car.errors && car.errors.color"
                  class="error-message"
                >
                  {{ car.errors.color }}
                </div>
              </div>
              <div class="col-md-6">
                <input_main
                  v-model="car.plate_number"
                  type="number"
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
                  <label class="form-label d-block">{{
                    $t("cars.size")
                  }}</label>
                  <Dropdown
                    v-model="car.size"
                    :options="carSizes"
                    optionLabel="name"
                    optionValue="id"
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
                  :modelValue="car.licence"
                  @removeImage="() => removeImage(index, car, 'license')"
                  @update:modelValue="
                    (val) => handlelicenseImageUpdate(index, val)
                  "
                  :name="`cars[${index}][licence]`"
                  commercial_register_copy
                >
                  {{ $t("cars.license") }}
                </input_upload_img>
                <div
                  v-if="car.errors && car.errors.license"
                  class="error-message"
                >
                  {{ car.errors.license }}
                </div>
              </div>
            </div>
            <div
              class="text-center main_color cursor-pointer mt-4"
              @click="addCar"
              type="button"
            >
              {{ $t("cars.add_car") }}
            </div>
          </form>
        </div>

        <!-- Submit All Cars Button -->
        <div class="text-center mt-4" v-if="cars.length > 0">
          <ui_btn
            mode="btn main_btn mx-auto dxxlg"
            @click="submitAllCars('add')"
          >
            {{ $t("btn.add_all_cars") }}
          </ui_btn>
        </div>
        <!-- Submit All Cars Button -->
        <div class="text-center mt-4" v-if="cars.length > 0">
          <ui_btn
            mode="btn main_btn mx-auto dxxlg transparent"
            @click="submitAllCars('draft')"
          >
            {{ $t("btn.save_as_draft") }}
          </ui_btn>
        </div>
      </div>
      <!-- dialog  -->
      <Dialog
        class="custom_modal_class text-center"
        v-model:visible="done"
        modal
        :style="{ width: '30rem' }"
        :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
      >
        <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-3" />

        <p class="text-muted mb-3">
          {{ msg }}
        </p>

        <p class="text-muted mb-3"></p>
        <ui_btn class="btn main_btn w-100" type="button" @click="done = false">
          {{ $t("btn.follow") }}
        </ui_btn>
      </Dialog>
      <!-- end dialog -->
    </div>
  </div>
</template>

<script setup>
/////////////////////////////////
const done = ref(false);
const loading = ref(false);
const axios = useApi();
const store = useAuthStore();
const gstore = useGlobalStore();
const car_id = ref("");
const car_modal = ref(false);
const image = ref();
const license_image = ref();
const { t } = useI18n({ useScope: "global" });
const car_forms = ref([]);
const carTypes = ref([]);
const carModels = ref([]);
const carSizes = ref([]);
const { errorToast, successToast } = toastMsg();
const { first_car_added } = storeToRefs(store);
const edit_draft = ref(false);
const car_from_draft = ref(false);
const changedCars = ref(new Set()); // Track which cars have been modified
const msg = ref("");
const carForm = ref({
  image: null,
  chassis: "",
  model: null,
  type: null,
  color: "",
  year: "",
  plate: "",
  size: null,
  license: "",
});
const carFormErrors = ref({
  image: "",
  chassis: "",
  model: null,
  type: null,
  color: "",
  year: "",
  plate: "",
  size: null,
  license: "",
});
const cars = ref([
  {
    image: null,
    chassis: "",
    model: null,
    type: null,
    color: "",
    year: "",
    plate: "",
    size: null,
    license: null,
    errors: {},
  },
]);
////////////////////////////////////// Functions
// validation functions
function preventNumbers(event) {
  if (/\d/.test(event.key)) {
    event.preventDefault();
  }
}

function blockPaste(event) {
  const pastedText = (event.clipboardData || window.clipboardData).getData(
    "text"
  );
  if (/\d/.test(pastedText)) {
    event.preventDefault();
  }
}

// validate car
function validateCar(car) {
  const errors = {};

  console.log("Validating car:", car);

  if (!car.image) {
    errors.image = t("validation.require_image");
    console.log("Image validation failed");
  }

  if (
    !car.chassis_number ||
    car.chassis_number.trim() === "" ||
    !/^[A-Za-z0-9]{17}$/.test(car.chassis_number)
  ) {
    errors.chassis_number = t("validation.require_chassis");
    console.log("Chassis validation failed:", car.chassis_number);
  }

  if (!car.model) {
    errors.model = t("validation.require_model");
    console.log("Model validation failed");
  }

  if (!car.type) {
    errors.type = t("validation.require_type");
    console.log("Type validation failed");
  }

  if (!car.color || car.color.trim() === "") {
    errors.color = t("validation.require_color");
    console.log("Color validation failed:", car.color);
  }

  const currentYear = new Date().getFullYear();
  if (
    !car.production_date || // empty
    !/^\d{4}$/.test(car.production_date) || // not 4-digit year
    Number(car.production_date) < 1900 || // before 1900
    Number(car.production_date) > currentYear // future year
  ) {
    errors.production_date = t("validation.require_year");
    console.log("Production date validation failed:", car.production_date);
  }

  if (
    !car.plate_number ||
    car.plate_number.trim() === "" ||
    !/^[A-Za-z0-9]{4,10}$/.test(car.plate_number)
  ) {
    errors.plate_number = t("validation.require_plate");
    console.log("Plate number validation failed:", car.plate_number);
  }

  if (!car.size) {
    errors.size = t("validation.require_size");
    console.log("Size validation failed");
  }

  if (!car.license) {
    errors.license = t("validation.require_license");
  }

  car.errors = errors;
  console.log("Validation errors:", errors);
  return Object.keys(errors).length === 0;
}
// get car types
const getCarTypes = async () => {
  try {
    const res = await axios.get("car-types");

    carTypes.value = res.data.data;
  } catch (error) {
    errorToast(error);
  }
};

// get car models
const getCarModels = async (id) => {
  try {
    const res = await axios.get(`car-models?type_id=${id}`);
    if (res.data.key === "success") {
      carModels.value = res.data.data;
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast(error);
  }
};

// get car sizes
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

// add car
function addCar() {
  if (cars.value.length > 0) {
    const lastCar = cars.value[cars.value.length - 1];
    if (!validateCar(lastCar)) {
      errorToast("يرجى تعبئة جميع الحقول المطلوبة");
      return;
    }
  }
  cars.value.push({
    image: null,
    chassis_number: "",
    model: "",
    type: "",
    color: "",
    production_date: "",
    plate_number: "",
    size: null,
    license: null,
    errors: {},
  });
}

// remove car
function removeCar(index) {
  cars.value.splice(index, 1);
  if (cars.value.length === 0) {
    cars.value.push({
      image: null,
      chassis_number: "",
      model: "",
      type: "",
      color: "",
      production_date: "",
      plate_number: "",
      size: null,
      license: null,
      errors: {},
    });
  }
}

// handle my imgs update
const handleMyImgsUpdate = (index, val) => {
  cars.value[index].image = val;
};

// handle license image update
const handlelicenseImageUpdate = (index, val) => {
  cars.value[index].license = val;
};

// remove image
const removeImage = (index, car, type) => {
  const formData = new FormData();

  if (type === "image") {
    cars.value[index].image = null;
    formData.append(`cars[${index}][is_image_delete]`, "1");
  }
  if (type === "license") {
    cars.value[index].license = null;
    formData.append(`cars[${index}][is_licence_delete]`, "1");
  }
  if (car.id) {
    formData.append(`cars[${index}][id]`, car.id);
    axios
      .post(`company/cars/drafts/store`, formData, {
        headers: {
          Authorization: `Bearer ${store.token}`,
        },
      })
      .then((res) => {
        if (res.data.key === "success") {
          // successToast(res.data.msg);
        } else {
          errorToast(res.data.msg);
        }
      })
      .catch((error) => {
        errorToast(error);
      });
  } else {
    return;
  }
};

async function submitAllCars(type) {

  // Validate all cars
  let hasErrors = false;
  cars.value.forEach((car) => {
    if (!validateCar(car)) {
      hasErrors = true;
      validateCar(car);
    }
  });
  if (hasErrors) {
    errorToast("يرجى تعبئة جميع الحقول المطلوبة");
    return;
  }
  const fd = new FormData();
  const formElements = car_forms.value;

  cars.value.forEach((car, index) => {
    if (formElements && formElements[index]) {
      const formElement = formElements[index];
      const formData = new FormData(formElement);
      for (let [key, value] of formData.entries()) {
        const newKey = key.replace(/cars\[\d+\]/, `cars[${index}]`);
        fd.append(newKey, value);
      }
    }
    fd.append(`cars[${index}][chassis_number]`, car.chassis_number);
    fd.append(`cars[${index}][plate_number]`, car.plate_number);
    fd.append(`cars[${index}][color]`, car.color);
    fd.append(`cars[${index}][type_id]`, car.type);
    fd.append(`cars[${index}][model_id]`, car.model);
    fd.append(`cars[${index}][size_id]`, car.size);
    fd.append(`cars[${index}][production_date]`, car.production_date);

    if (car.id) {
      fd.append(`cars[${index}][id]`, car.id);
    }
  });

  try {
    let apiUrl = "";



    if (type === "add") {
      if (car_from_draft.value) {
        // ✅ Step 1: save draft
        const draftRes = await axios.post("company/cars/drafts/store", fd, {
          headers: {
            Authorization: `Bearer ${store.token}`,
            "Content-Type": "multipart/form-data",
          },
        });

        if (draftRes.data.key !== "success") {
          errorToast(draftRes.data.msg || "فشل حفظ الدرافت");
          return;
        }

        // ✅ Step 2: after success, submit from draft
        apiUrl = "company/cars/drafts/store-from-drafts";
      } else {
        apiUrl = first_car_added.value
          ? "company/cars/store"
          : "company/cars/store-multi";
      }
    } else if (type === "draft") {
      apiUrl = "company/cars/drafts/store";
      console.log(`Saving draft to: ${apiUrl}`);
    }
    if(apiUrl == "company/cars/store-multi"){
      store.set_first_car_added(true);

    }
    // return;
    // Only call if apiUrl is set
    if (apiUrl) {
      const res = await axios.post(apiUrl, fd, {
        headers: {
          Authorization: `Bearer ${store.token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      // if(apiUrl == "company/cars/store"){
      //   first_car_added.value = true;
      // }
      if (res.data.key === "success") {
        if (type === "draft" && car_from_draft.value) {
        } else {
          if(apiUrl == "company/cars/store"){
            store.set_first_car_added(true);
          }
          cars.value = [
            {
              image: null,
              chassis_number: "",
              model: null,
              type: null,
              color: "",
              production_date: "",
              plate_number: "",
              size: null,
              license: null,
              errors: {},
            },
          ];
        }
        msg.value = res.data.msg;
        done.value = true;
        get_cars_data();
      } else {
        // Handle any error response (not just "fail")
        console.error("API Error Response:", res.data);
        errorToast(res.data.msg || res.data.message || "حدث خطأ في العملية");
      }
    }
  } catch (error) {
    console.error("Network/API Error:", error);
    if (error.response) {
      // Server responded with error status
      errorToast(
        error.response.data?.msg ||
          error.response.data?.message ||
          "خطأ في الخادم"
      );
    } else if (error.request) {
      // Network error
      errorToast("خطأ في الاتصال بالخادم");
    } else {
      // Other error
      errorToast(error.message || "حدث خطأ غير متوقع");
    }
  }
}

// get car data from draft
const get_cars_data = async () => {
  loading.value = true;
  try {
    const res = await axios.get("company/cars/drafts", {
      headers: {
        Authorization: `Bearer ${store.token}`,
      },
    });
    if (res.data.key === "success") {
      if (res.data.data && res.data.data.length > 0) {
        cars.value = res.data.data;
        car_from_draft.value = true;
      } else {
        // No draft cars found, add a default empty car
        cars.value = [
          {
            image: null,
            chassis_number: "",
            model: null,
            type: null,
            color: "",
            production_date: "",
            plate_number: "",
            size: null,
            license: null,
            errors: {},
          },
        ];
      }

      // Process each car sequentially to ensure models are loaded properly
      for (let i = 0; i < cars.value.length; i++) {
        const car = cars.value[i];

        // Set car size
        if (car.size && car.size.id) {
          const carSize = carSizes.value.find(
            (size) => size.id === car.size.id
          );
          if (carSize) {
            car.size = carSize.id;
          }
        }

        // Set car type
        if (car.type) {
          const carType = carTypes.value.find(
            (type) => type.id === car.type_model.id
          );
          console.log(car.type_model.id);
          if (carType) {
            car.type = carType.id;
            await getCarModels(car.type_model.id);
            // Wait a bit to ensure models are loaded
            await nextTick();
            // Set car model after models are loaded
            if (car.model && car.model.id && carModels.value.length > 0) {
              console.log(car.model.id);
              const carModel = carModels.value.find(
                (model) => model.id == car.model.id
              );
              if (carModel) {
                car.model = carModel.id;
              }
            }
          }
        }
      }
      loading.value = false;
    } else {
      errorToast(res.data.msg);
      loading.value = false;
    }
  } catch (error) {
    errorToast(error);
    loading.value = false;
  }
};
watch(cars, (newVal) => {
  if (newVal.length > 0) {
    newVal.forEach((car) => {
      if (car.model) {
        car.model = car.model.id;
      }
    });
  }
});
///////////////////////////// Mounted
onMounted(async () => {
  getCarTypes();
  getCarSizes();
  get_cars_data();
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
.error-message {
  color: #d32f2f;
  font-size: 0.95rem;
  margin-top: 4px;
  margin-bottom: 8px;
}
</style>
