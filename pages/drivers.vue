<template>
  <div class="s_space">
    <!-- no_data -->
    <div class="container">
      <h2 class="main_title mb-4">{{ $t("aside.drivers") }}</h2>

      <drivers_all
        :drivers="drivers"
        :loading="loading"
        @editDriver="open_modal"
        @goCar="go_to_car"
        @deleteDriver="open_deleteDriver"
        driver_tool
        @selectDriver="select_driver"
      />
      <div class="flex_between">
        <ui_btn
          mode="btn main_btn  mt-4 gap-2 "
          @click="open_modal('id', 'add')"
          v-if="!loading"
        >
          <span>
            {{ $t("drivers.add") }}
          </span>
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

    <!--------------------  all dialog  ---------------------- -->
    <!-- edit or add car data  -->
    <Dialog
      class="custom_modal_class text-center p-0"
      v-model:visible="driver_modal"
      
      modal
      :style="{ width: '35rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '95vw' }"
      :header="type === 'add' ? $t('drivers.model_title') : $t('drivers.edit')"
    >
      <form @submit.prevent="submitDriverForm" ref="form">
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
        <div v-if="image_valid" class="error-message text-center">
          {{ $t("drivers.enter_driver_image") }}
        </div>

        <div class="row">
          <div class="col-md-6">
            <input_main
              v-model="driver_name"
              type="text"
              :placeholder="$t('cars.driver_name')"
              icon
            >
              {{ $t("cars.driver_name") }}
              <template #icon>
                <font-awesome-icon :icon="['fas', 'user']" />
              </template>
            </input_main>
            <div v-if="nameValid" class="error-message">
              {{ $t("drivers.enter_driver_name") }}
            </div>
          </div>

          <div class="col-md-6">
            <input_main
              v-model="phone"
              type="number"
              :placeholder="$t('auth.enter_phone')"
              icon
            >
              {{ $t("auth.phone") }}
              <template #icon>
                <font-awesome-icon :icon="['fas', 'phone']" />
              </template>
            </input_main>
            <div v-if="phoneValid" class="error-message">
              {{ $t("drivers.enter_driver_phone") }}
            </div>
          </div>

          <div class="col-md-6">
            <input_main
              v-model="national_id"
              type="number"
              :placeholder="$t('drivers.id')"
              icon
            >
              {{ $t("drivers.id") }}
              <template #icon>
                <img src="@/assets/imgs/driving-license_18313254.svg" alt="" />
              </template>
            </input_main>
            <div v-if="id_valid" class="error-message">
              {{ $t("drivers.enter_driver_id") }}
            </div>
          </div>

          <div class="col-md-6">
            <input_upload_img
              :modelValue="license_image"
              @removeImage="removeImage"
              @update:modelValue="handlelicenseImageUpdate"
              name="driving_license"
              commercial_register_copy
            >
              {{ $t("orders.driver_license") }}
            </input_upload_img>
            <div v-if="driver_license_valid" class="error-message">
              {{ $t("drivers.enter_driver_license") }}
            </div>
          </div>
          <div class="col-12">
            <div class="contain_input_icon mb-4">
              <label class="form-label d-block">{{ $t("drivers.unit") }}</label>
              <Dropdown
                v-model="unit"
                :options="units"
                optionLabel="name"
                optionValue="id"
                :placeholder="
                  type === 'add' ? $t('units.unit_name') : `${unit?.name}`
                "
                class="w-100"
              />
              <div class="input_icon">
                <img src="@/assets/imgs/unit_icon.png" alt="" />
              </div>
            </div>
            <div v-if="unit_valid" class="error-message">
              {{ $t("drivers.enter_driver_unit") }}
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <ui_btn mode="btn main_btn mx-auto" type="submit">
            <span v-if="type == 'add'"> {{ $t("drivers.model_btn") }}</span>
            <span v-else> {{ $t("drivers.edit_btn") }}</span>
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
        @click="
          gstore.page_name === 'assign_driver'
            ? navigateTo(`/cars/${gstore.carId}`)
            : (done = false)
        "
      >
        {{ $t("btn.follow") }}
      </ui_btn>
    </Dialog>
    <!-- dialog for unassign driver -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="delete_driver"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/warn.svg" alt="" class="pay_img mb-4" />
      <h5 class="mb-2">{{ $t("drivers.dialog_title") }}</h5>
      <p class="text-danger mb-4">
        {{ $t("drivers.confirm_text") }}
      </p>
      <div class="flex_center gap-3">
        <ui_btn mode="btn main_btn" type="button" @click="confirm_delete">
          {{ $t("btn.confirm") }}
        </ui_btn>
        <ui_btn mode="btn main_btn transparent" type="submit" @click="delete_driver = false">
          {{ $t("btn.back") }}
        </ui_btn>
      </div>
    </Dialog>
    <!--delete driver done -->
    <Dialog
      class="custom_modal_class text-center"
      v-model:visible="delete_driver_done"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-4" />
      <h5 class="mb-3">{{ message }}</h5>

      <ui_btn
        mode="btn main_btn w-100 "
        type="button"
        @click="delete_driver_done = false"
      >
        {{ $t("btn.follow") }}
      </ui_btn>
    </Dialog>
  </div>
</template>

<script setup>
///////////////////////////////// data
const store = useAuthStore();
const { token } = storeToRefs(store);
const gstore = useGlobalStore();
const axios = useApi();
const { errorToast, successToast } = toastMsg();
const loading = ref(true);
const { t } = useI18n({ useScope: "global" });
///////////////// driver modal
const driver_modal = ref(false);
const done = ref(false);
const delete_driver = ref(false);
const delete_driver_done = ref(false);
const type = ref("add");
const form = ref(null);
const message = ref("");
///////////////// driver keys
const units = ref([]);
const drivers = ref([]);
const driver_id = ref("");
const driver_name = ref("");
const license_image = ref();
const image = ref();
const phone = ref("");
const national_id = ref("");
const unit = ref(null);

///////////////// validation
const nameValid = ref(false);
const phoneValid = ref(false);
const image_valid = ref(false);
const driver_license_valid = ref(false);
const id_valid = ref(false);
const unit_valid = ref(false);
const allValid = ref();

///////////////// pagination
const pagination = ref(null);
const currentPage = ref(1);
const totalPage = ref(null);
const pageLimit = ref(null);
//////////////////////////////// functions
/// pagination
const onPaginated = async (event) => {
  currentPage.value = event.page + 1;
  await get_drivers();
};
//   !** Computed **!
let showPaginate = computed(() => {
  return totalPage.value > 1;
});

const validateForm = () => {
  nameValid.value = !driver_name.value.trim();
  phoneValid.value = !/^\d{9,10}$/.test(phone.value);
  id_valid.value = !/^\d{9,10}$/.test(national_id.value);
  image_valid.value = !image.value;
  driver_license_valid.value = !license_image.value;
  unit_valid.value = !unit.value;

  allValid.value = !(
    nameValid.value ||
    phoneValid.value ||
    id_valid.value ||
    image_valid.value ||
    driver_license_valid.value ||
    unit_valid.value
  );

  return allValid.value;
};
///////////////////// units
const get_units = async () => {
  try {
    const res = await axios.get("company/units", {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key === "success") {
      units.value = res.data.data.data;
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast("حدث خطأ أثناء جلب الوحدات");
  }
};

// ////////// drivers
const get_drivers = async () => {
  try {
    loading.value = true;
    const res = await axios.get(`company/drivers?page=${currentPage.value}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    });
    if (res.data.key === "success") {
      drivers.value = res.data.data.data;

      pagination.value = res.data.data.pagination;
      totalPage.value = pagination.value.total_pages;
      pageLimit.value = pagination.value.per_page;
    } else {
      errorToast(res.data.msg);
    }
  } catch (error) {
    errorToast("حدث خطأ أثناء جلب السائقين");
  } finally {
    loading.value = false;
  }
};
///////////////////// images
const handleMyImgsUpdate = (newImageUrl) => {
  image.value = newImageUrl;
};
const handlelicenseImageUpdate = (newImageUrl) => {
  license_image.value = newImageUrl;
};
const select_driver = (msg) => {
  console.log("select_driver called with message:", msg);
  message.value = msg;
  done.value = true;
  // Navigate back to the car details page after successful assignment
  // setTimeout(() => {
  //   navigateTo(`/cars/${gstore.carId}`);
  // }, 2000);
};

///////////////////// modal ----> edit or add
const open_modal = (id, Type) => {
  driver_id.value = id;
  driver_modal.value = true;
  type.value = Type;

  image.value = null;
  driver_name.value = "";
  phone.value = "";
  national_id.value = "";
  unit.value = null;
  license_image.value = null;

  // If editing, populate the form with existing data
  if (type.value === "edit") {
    const driver = drivers.value.find((d) => d.id === id);
    if (driver) {
      image.value = driver.image || null;
      driver_name.value = driver.name || driver.driver_name || "";
      phone.value = driver.phone || "";
      national_id.value = driver.identifier_number || "";
      unit.value = units.value.find((u) => u.id === driver.unit.id);
      console.log(unit.value);
      license_image.value = driver.driving_license;
    }
  }
};
// if type === add
const add_driver = () => {
  driver_modal.value = false;
  done.value = true;
};

// if type === edit
const edit_driver = () => {
  driver_modal.value = false;
  done.value = true;
};
const go_to_car = (driver) => {
  if (driver.car_id == null) {
    gstore.set_driverId(driver.id);
    gstore.set_page_name("assign_driver_to_car");
    navigateTo(`/cars`);
  } else {
    errorToast(t("drivers.driver_already_assigned"));
  }
};
/// edit or add
const submitDriverForm = async () => {
  if (!validateForm()) return;

  const fd = new FormData(form.value);
  fd.append("name", driver_name.value);
  fd.append("phone", phone.value);
  fd.append("identifier_number", national_id.value);

  try {
    let res;
    if (type.value === "edit") {
      // Update existing driver
      fd.append("_method", "PUT");
      fd.append("driver_id", driver_id.value);
      fd.append("unit_id", unit.value.id);

      res = await axios.post(`company/drivers/update`, fd, {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      });
    } else {
      fd.append("unit_id", unit.value);

      // Add new driver
      res = await axios.post("company/drivers/store", fd, {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      });
    }

    if (res.data.key === "success") {
      message.value = res.data.msg;
      done.value = true;
      driver_modal.value = false;

      // Refresh drivers list
      await get_drivers();
      // Reset form
    } else {
      errorToast(res.data.msg);
      driver_modal.value = false;
    }
  } catch (error) {
    errorToast(error.response?.data?.msg || "حدث خطأ أثناء حفظ البيانات");
  }
};
const open_deleteDriver = (id) => {
  delete_driver.value = true;
  driver_id.value = id;
};
const confirm_delete = async () => {
  const res = await axios.delete(`company/drivers/${driver_id.value}/delete`, {
    headers: {
      Authorization: `Bearer ${token.value}`,
    },
  });
  if (res.data.key === "success") {
    message.value = res.data.msg;
    delete_driver.value = false;
    delete_driver_done.value = true;

    // Refresh drivers list
    await get_drivers();
  } else {
    errorToast(res.data.msg);
    delete_driver.value = false;
  }
};

///////////////////////////// mounted
onMounted(() => {
  get_units();
  get_drivers();
});
onUnmounted(() => {
  if (gstore.page_name == "assign_driver_to_car") {
    return;
  } else {
    gstore.set_page_name(null);
  }
});
</script>
<style>
.p-paginator-prev,
.p-paginator-next {
  display: none;
}
</style>
