<template>
  <div>
    <!-- no_data -->
    <div v-if="!cars.length && !loading">
      <div :class="['no-cars-container', { home_height: home }]">
        <div class="empty-state">
          <img
            src="@/assets/imgs/no_cars.svg"
            alt="no_cars"
            class="no_cars_img mb-3"
          />
          <h2 class="main_title mb-3">
            {{ $t("cars.no_cars_added") }}
          </h2>
          <p class="main_desc mb-3">
            {{ $t("cars.no_cars_desc") }}
          </p>
          <ui_btn
            mode="btn main_btn m-4 gap-2  mx-auto"
            link
            to="cars/add"
            v-if="!loading"
          >
            <span> {{ $t("cars.add_new_car") }}</span>
            <span>
              <font-awesome-icon :icon="['fas', 'square-plus']" />
            </span>
          </ui_btn>
        </div>
      </div>
    </div>
    <!-- loading -->
    <div v-if="loading">
      <div class="cars_grid">
        <div v-for="i in 10" :key="i" class="car_card">
          <Skeleton shape="rect" width="100%" height="220px" class="mb-2" />

          <div class="my-auto">
            <div class="flex_start gap-2 p-2">
              <Skeleton height="40px" width="40px" />

              <div>
                <Skeleton height="15px" width="7rem" class="mb-2" />
                <Skeleton height="12px" width="5rem" />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Skeleton height="48px" width="15rem" class="mt-4" />
    </div>
    <!-- data -->
    <div v-else>
      <div v-if="cars">
        <div class="cars_grid">
          <div
            v-for="car in cars"
            :key="car.id"
            @click="go_to_car(car)"
            :class="[
              'car_card cursor-pointer', 
              !car.driver ? 'no-driver' : '',
              selectedCarId === car.id ? 'selected-car' : ''
            ]"
          >
            <div
              class="circle_btn"
              v-if="edit"
              @click="edit_car(car, $event)"
            >
              <font-awesome-icon :icon="['fas', 'pen']" />
            </div>

            <!-- <img src="../../assets/imgs/Frame.png" alt="car" class="car_img" /> -->
            <img :src="car.image" alt="car" class="car_img" />

            <div class="car_info" :class="{ 'no-driver': !car.driver }">
              <div class="car_driver">
                <div v-if="car.driver" class="flex_start gap-2">
                  <img src="@/assets/imgs/driver.svg" class="driver_img" />

                  <div>
                    <div class="mb-2 font-bold">
                      {{ car.driver.name }}
                    </div>

                    <div>
                      {{ car.driver.number }}
                    </div>
                  </div>
                </div>

                <span v-else class="font-bold">
                  {{ $t("cars.no_driver") }}
                </span>
              </div>

              <div v-if="car.number" class="car_type">
                {{ $t("cars.car_type") }}<br />
                {{ car.number }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- edit car data  -->
    <Dialog
      class="custom_modal_class text-center p-0"
      v-model:visible="car_modal"
      modal
      :style="{ width: '35rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '95vw' }"
      :header="$t('cars.edit_car_data')"
    >
      <form @submit.prevent="submitCarForm">
        <div class="d-flex flex-column align-items-center mb-4">
          <input_upload_img
            :modelValue="image"
            @removeImage="removeImage"
            name="Image"
            @updateMyImgs="handleMyImgsUpdate"
            id="image"
            @update:modelValue="handleMyImgsUpdate"
          >
          </input_upload_img>
        </div>

        <div class="row">
          <div class="col-md-6">
            <input_main
              v-model="carForm.chassis"
              type="text"
              :placeholder="$t('cars.chassis_number')"
              icon
            >
              {{ $t("cars.chassis_number") }}

              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
          </div>
          <div class="col-md-6">
            <div class="contain_input_icon">
              <label class="form-label d-block">{{ $t("cars.type") }}</label>
              <Dropdown
                v-model="carForm.type"
                :options="carTypes"
                optionLabel="label"
                optionValue="value"
                :placeholder="$t('cars.type')"
                class="w-100"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <div class="contain_input_icon">
              <label class="form-label d-block">{{ $t("cars.model") }}</label>
              <Dropdown
                v-model="carForm.model"
                :options="carModels"
                optionLabel="label"
                optionValue="value"
                :placeholder="$t('cars.model')"
                class="w-100"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="carForm.year"
              type="number"
              :placeholder="$t('cars.year')"
              icon
            >
              {{ $t("cars.year") }}
              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="carForm.color"
              type="text"
              :placeholder="$t('cars.color')"
              icon
            >
              {{ $t("cars.color") }}
              <template #icon>
                <img src="../../assets/imgs/magic-wand.png" alt="" />
              </template>
            </input_main>
          </div>
          <div class="col-md-6">
            <input_main
              v-model="carForm.plate"
              type="text"
              :placeholder="$t('cars.plate_number')"
              icon
            >
              {{ $t("cars.plate_number") }}
              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
          </div>
          <div class="col-md-6">
            <div class="contain_input_icon">
              <label class="form-label d-block">{{ $t("cars.size") }}</label>
              <Dropdown
                v-model="carForm.size"
                :options="carSizes"
                optionLabel="label"
                optionValue="value"
                :placeholder="$t('cars.size')"
                class="w-100 mb-4"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </div>
            </div>
          </div>
          <div class="col-md-6">
            <input_upload_img
              :modelValue="license_image"
              @removeImage="removeImage"
              @update:modelValue="handlelicenseImageUpdate"
              name="CommercialRegisterImage"
              commercial_register_copy
            >
              {{ $t("cars.license") }}
            </input_upload_img>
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
</template>

<script setup>
// ////////////////////////////// props
const props = defineProps({
  cars: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: false,
  },
  edit: {
    type: Boolean,
    default: false,
  },
  home: {
    type: Boolean,
    default: false,
  },
  selectedCarId: {
    type: [String, Number],
    default: null,
  },
});
const emit = defineEmits(["editCar", "selectCar"]);

// ////////////////////////////// functions

const gstore = useGlobalStore();
const car_id = ref("");
const car_modal = ref(false);
const image = ref();
const license_image = ref();
const check_edit_car = ref(false);
const carForm = ref({
  image: null,
  chassis: "",
  model: "",
  type: "",
  color: "",
  year: "",
  plate: "",
  size: "",
  license: "",
});

// const carTypes = [
//   { label: "كبيرة", value: "big" },
//   { label: "متوسطة", value: "medium" },
//   { label: "صغيرة", value: "small" },
// ];

// const carModels = [
//   { label: "كامري", value: "camry" },
//   { label: "سيارة", value: "car" },
//   { label: "مركبة", value: "motorcycle" },
// ];

// const carSizes = [
//   { label: "كبيرة", value: "big" },
//   { label: "متوسطة", value: "medium" },
//   { label: "صغيرة", value: "small" },
// ];

///////////////////////////////////////// functions
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handlelicenseImageUpdate = (newImageUrl) => {
  license_image.value = newImageUrl;
};

const edit_car = (id) => {
  check_edit_car.value = true;

  emit("editCar", id);
};

const go_to_car = (car) => {
  if (check_edit_car.value) {
    return;
  } else {
    if (gstore.page_name == "assign_driver_to_car") {
      emit("selectCar", car);
      
    } else {
      gstore.set_page_name("cars");

      navigateTo(`/cars/${car.id}`);
    }
  }
};

///////////////////////////// mounted
</script>

<style scoped lang="scss">
.cars_grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.car_card {
  background: #f7fafd;
  border-radius: 23px;
  overflow: auto;
  box-shadow: 0 2px 8px #0001;
  display: flex;
  flex-direction: column;
  // align-items: stretch;
  min-height: 320px;
  position: relative;
  cursor: pointer;
  transition: all 0.3s ease-in-out;
  
  .circle_btn,
  .absolute {
    position: absolute;
    top: 10px;
    left: 10px;
    cursor: pointer;
    z-index: 1;
  }
  
  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.253);
  }
  
  &.selected-car {
    border: 3px solid #5bb3d6;
  }
}

.car_img {
  width: 100%;
  height: 220px;
  object-fit: cover;
  border-radius: 20px 20px 0 0;
}

.car_info {
  background: #5bb3d6;

  color: #fff;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 0 0 20px 20px;
  height: 100px;
  flex-grow: 1;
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
  height: calc(100vh - 280px);
  text-align: center;
  direction: rtl;
  background-color: #fff;
  &.home_height {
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

// .empty-state img {
//   width: 80px;
//   margin-bottom: 20px;
// }

.empty-state .main_title {
  color: #272833;
  font-size: 16px;
  font-style: normal;
  font-weight: 800;
  line-height: normal;
  text-align: center;
}

.empty-state .main_desc {
  color: var(--medium-grey, #676870);
  text-align: center;

  font-size: 14px;
  font-style: normal;
  font-weight: 400;
  line-height: normal;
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
.no_cars_img {
  width: 164px;
  height: 164px;
  flex-shrink: 0;
  margin: auto;
}
</style>
