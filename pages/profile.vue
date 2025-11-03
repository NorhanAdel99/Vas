<template>
  <div class="s_space">
    <div class="container">
      <h5 class="main_title mb-4">{{ $t("profile.title") }}</h5>

      <div class="global_contact_card">
        <template v-if="loading">
          <div class="mb-4 flex_center">
            <Skeleton shape="circle" size="124px" class="mb-3" />
          </div>
          <div class="w_90">
            <div class="mb-3" v-for="i in 7" :key="i">
              <Skeleton height="44px" class="w-100" />
            </div>
            <div class="text-center mt-4">
              <Skeleton height="44px" width="180px" class="mx-auto" />
            </div>
          </div>
        </template>
        <template v-else>
          <div class="text-center mb-4">
            <img :src="image" alt="logo" class="profile_logo" />
          </div>
          <form @submit.prevent="editProfile" class="w_90">
            <div class="mb-3">
              <input_main
                v-model="profile.name"
                type="text"
                :placeholder="$t('profile.company_name_placeholder')"
                disabled
              >
                {{ $t("profile.company_name") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.phone"
                type="text"
                :placeholder="$t('profile.mobile_placeholder')"
                disabled
              >
                {{ $t("profile.mobile") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.commercial_register"
                type="text"
                :placeholder="$t('profile.cr_number_placeholder')"
                disabled
              >
                {{ $t("profile.cr_number") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.tax_number"
                type="text"
                :placeholder="$t('profile.tax_number_placeholder')"
                disabled
              >
                {{ $t("profile.tax_number") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.zip_code"
                type="text"
                :placeholder="$t('profile.postal_code_placeholder')"
                disabled
              >
                {{ $t("profile.postal_code") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.street_name"
                type="text"
                :placeholder="$t('profile.street_placeholder')"
                disabled
              >
                {{ $t("profile.street") }}
              </input_main>
            </div>
            <div class="mb-3">
              <input_main
                v-model="profile.building_num"
                type="text"
                :placeholder="$t('profile.building_number_placeholder')"
                disabled
              >
                {{ $t("profile.building_number") }}
              </input_main>
            </div>
            <div class="text-center mt-4">
              <ui_btn
                class="btn main_btn mx-auto"
                type="button"
                @click="editProfile = true"
              >
                {{ $t("profile.edit_btn") }}
              </ui_btn>
            </div>
          </form>
          <!-- edit company data -->
          <Dialog
            class="custom_modal_class text-center p-0"
            v-model:visible="editProfile"
            modal
            :style="{ width: '45rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '95vw' }"
            :header="$t('profile.company_data')"
          >
            <form @submit.prevent="submitCompanyForm" ref="profile_form">
              <div class="d-flex flex-column align-items-center mb-4">
                <input_upload_img
                  :modelValue="image"
                  @removeImage="removeImage"
                  name="Image"
                  @updateMyImgs="handleMyImgsUpdate"
                  id="image"
                  @update:modelValue="handleMyImgsUpdate"
                />
              </div>
              <div class="row">
                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="name"
                    type="text"
                    :placeholder="$t('profile.company_name_placeholder')"
                    icon
                  >
                    {{ $t("profile.company_name") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'user']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="nameValid">
                    {{ $t("validation.name_error") }}
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="phone"
                    type="text"
                    :placeholder="$t('profile.mobile_placeholder')"
                    icon
                  >
                    {{ $t("profile.mobile") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'phone']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="phoneValid">
                    {{ $t("validation.phoneValide") }}
                  </div>
                </div>
                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="commercial_register"
                    type="text"
                    :placeholder="$t('profile.cr_number_placeholder')"
                    icon
                  >
                    {{ $t("profile.cr_number") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'id-card']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="commercial_register_valid">
                    {{ $t("validation.cr_number_error") }}
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="tax_number"
                    type="text"
                    :placeholder="$t('profile.tax_number_placeholder')"
                    icon
                  >
                    {{ $t("profile.tax_number") }}
                    <template #icon>
                      <font-awesome-icon
                        :icon="['fas', 'file-invoice-dollar']"
                      />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="tax_number_valid">
                    {{ $t("validation.tax_number_error") }}
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="zip_code"
                    type="text"
                    :placeholder="$t('profile.postal_code_placeholder')"
                    icon
                  >
                    {{ $t("profile.postal_code") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'envelope']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="zip_code_valid">
                    {{ $t("validation.zip_code_error") }}
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="street_name"
                    type="text"
                    :placeholder="$t('profile.street_placeholder')"
                    icon
                  >
                    {{ $t("profile.street") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'road']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="street_name_valid">
                    {{ $t("validation.street_error") }}
                  </div>
                </div>

                <div class="col-md-6 mb-3">
                  <input_main
                    v-model="building_num"
                    type="text"
                    :placeholder="$t('profile.building_number_placeholder')"
                    icon
                  >
                    {{ $t("profile.building_number") }}
                    <template #icon>
                      <font-awesome-icon :icon="['fas', 'building']" />
                    </template>
                  </input_main>
                  <div class="error-message" v-if="building_num_valid">
                    {{ $t("validation.building_error") }}
                  </div>
                </div>
                <div class="col-12">
                  <ClientOnly>
                    <GoogleMap
                      apiKey="AIzaSyDiRLD1b58BeIn0vh-Y8gFT0jCM2YIXGMQ"
                      language="ar"
                      :autocomplete="true"
                      @change-address="changeAddress"
                      height="200px"
                      :location="getLocation"
                    />
                  </ClientOnly>
                </div>
              </div>
              <!-- location  -->
              <div class="text-center mt-4">
                <ui_btn mode="btn main_btn mx-auto" type="submit">
                  {{ $t("profile.confirm_edit_btn") }}
                </ui_btn>
              </div>
            </form>
          </Dialog>
          <Dialog
            class="custom_modal_class text-center"
            v-model:visible="done"
            modal
            :style="{ width: '30rem' }"
            :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
          >
            <img src="@/assets/imgs/ok.svg" alt="" class="pay_img mb-3" />
            <h5 class="mb-3">
              {{ msg }}
            </h5>
            <p class="text-muted mb-3">
              {{ $t("profile.profile_updated") }}
            </p>

            <p class="text-muted mb-3"></p>
            <ui_btn
              class="btn main_btn w-100"
              type="button"
              @click="done = false"
            >
              {{ $t("btn.follow") }}
            </ui_btn>
          </Dialog>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
/////////////////////////////// imports
const GoogleMap = defineAsyncComponent(() => import("vue-google-maps-ui"));
definePageMeta({
  ssr: "false",
});

//////////////////////////////// data
const axios = useApi();
const store = useAuthStore();
const profile = ref();
const loading = ref(true);
const profile_form = ref(null);
const editProfile = ref(false);
const done = ref(false);
const msg = ref("");
const image = ref(null);
const name = ref("");
const phone = ref("");
const commercial_register = ref("");
const tax_number = ref("");
const zip_code = ref("");
const street_name = ref("");
const building_num = ref("");

////////////////// toast
const { successToast, errorToast } = toastMsg();

///////////////// map
const getLocation = ref({});
const Lat = ref("24.7136");
const Lng = ref("46.6753");
const formatted_address = ref("");

// validation
const nameValid = ref(false);
const phoneValid = ref(false);
const commercial_register_valid = ref(false);
const tax_number_valid = ref(false);
const zip_code_valid = ref(false);
const street_name_valid = ref(false);
const building_num_valid = ref(false);

const allValid = ref();

//////////////////////////////// functions

const handleMyImgsUpdate = (img) => {
  image.value = img;
};

// -- validation -- //
const validateForm = () => {
  nameValid.value = !name.value.trim();
  phoneValid.value = !/^\d{9,10}$/.test(phone.value);
  commercial_register_valid.value = !/^\d{9,11}$/.test(
    commercial_register.value
  );
  tax_number_valid.value = !/^\d{9,11}$/.test(tax_number.value);

  zip_code_valid.value = !/^\d{5,7}$/.test(zip_code.value);
  street_name_valid.value = !street_name.value.trim();
  building_num_valid.value = !/^\d{1,3}$/.test(building_num.value);

  allValid.value = !(
    nameValid.value ||
    phoneValid.value ||
    commercial_register_valid.value ||
    tax_number_valid.value ||
    zip_code_valid.value ||
    street_name_valid.value ||
    building_num_valid.value
  );

  return allValid.value;
};

const submitCompanyForm = () => {
  if (!validateForm()) return;
  const fd = new FormData(profile_form.value);
  fd.append("name", name.value);
  fd.append("phone", phone.value);
  fd.append("commercial_register", commercial_register.value);
  fd.append("tax_number", tax_number.value);
  fd.append("zip_code", zip_code.value);
  fd.append("street_name", street_name.value);
  fd.append("building_num", building_num.value);
  fd.append("lat", Lat.value);
  fd.append("lng", Lng.value);
  fd.append("map_desc", formatted_address.value);

  axios
    .post("company/update/profile", fd, {
      headers: { Authorization: `Bearer ${store.token}` },
    })
    .then((res) => {
      if (res.data.key == "success") {
        editProfile.value = false;
        msg.value = res.data.msg;
        done.value = true;

        setTimeout(() => {
          done.value = false;
        }, 2000);
      } else {
        errorToast(res.data.msg);
        editProfile.value = false;
      }
    });
};
const get_profile = () => {
  axios
    .get("company/profile", {
      headers: { Authorization: `Bearer ${store.token}` },
    })
    .then((res) => {
      if (res.data.key == "success") {
        profile.value = res.data.data;
        image.value = profile.value.image;
        name.value = profile.value.name;
        phone.value = profile.value.phone;
        commercial_register.value = profile.value.commercial_register;
        tax_number.value = profile.value.tax_number;
        zip_code.value = profile.value.zip_code;
        street_name.value = profile.value.street_name;
        building_num.value = profile.value.building_num;
        getLocation.value = { lat: Number(profile.value.lat), lng: Number(profile.value.lng) };
// store.setProfile(profile.value);
        loading.value = false;
      } else {
        errorToast(res.data.msg);
      }
    })
    .catch((err) => {
      if (err.response) {
        errorToast(err.response.data.msg);
      } else {
        errorToast(err.message);
      }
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

/////////////////////////////// watch
onMounted(() => {
  get_profile();
});
</script>

<style scoped>
.profile_logo {
  width: 124px;
  height: 124px;
  object-fit: contain;
  border-radius: 50%;
  border: 1px solid #1976d2;
  background: #fff;
  margin-bottom: 1rem;
  padding: 5px;
}
</style>
