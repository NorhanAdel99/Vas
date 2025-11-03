<template>
  <div class="s_space">
    <div class="container">
      <h5 class="main_title mb-4">{{ $t("contact.title") }}</h5>
      <div class="global_contact_card">
        <form @submit.prevent="contact_us">
          <div class="mb-3">
            <input_main
              v-model="name"
              type="text"
              :placeholder="$t('contact.company_name_placeholder')"
            >
              {{ $t("contact.company_name") }}
            </input_main>
          </div>
          <div v-if="nameValid" class="error-message">
            {{ $t("validation.name_error") }}
          </div>
          <div class="mb-3">
            <input_main
              v-model="phone"
              type="number"
              :placeholder="$t('contact.mobile_placeholder')"
            >
              {{ $t("contact.mobile") }}
            </input_main>
          </div>
          <div v-if="phoneValidNum" class="error-message">
            {{ $t("validation.phoneValid") }}
          </div>
          <div class="mb-3">
          <div class="mb-4">
            <label class="form-label d-block">
              {{ $t("contact.message_sub") }}</label
            >
            <Dropdown
              v-model="subject"
              :options="subjects"
              option-label="label"
              option-value="id"
              :placeholder="$t('contact.contact_subject')"
            />
          </div>
          </div>
          <div v-if="subValid" class="error-message">
            {{ $t("validation.subject_error") }}
          </div>
          <div class="mb-3">
            <input_main
              textarea
              v-model="message"
              :placeholder="$t('contact.message_placeholder')"
            >
              {{ $t("contact.message") }}
            </input_main>
          </div>
          <div v-if="mesgValid" class="error-message">
            {{ $t("validation.message_error") }}
          </div>
          <div class="text-end">
            <button class="btn main_btn" type="submit">
              {{ $t("contact.send") }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
// ///////////////////////////////////// data
const axios = useApi();
const store = useAuthStore();

const { token } = storeToRefs(store);
const name = ref("");
const phone = ref("");
const message = ref("");
const nameValid = ref(false);
const phoneValidNum = ref(false);
const subValid = ref(false);
const mesgValid = ref(false);
const allValid = ref(true);
const { successToast, errorToast } = toastMsg();
const subject = ref(null);
const { t } = useI18n({ useScope: "global" });
const subjects = ref([
  { id: "suggestion", label: t("contact.suggestion") },
  { id: "complaint", label: t("contact.complaint") },
]);
// ///////////////////////////////////// Fuctions
const validateForm = () => {
  nameValid.value = !name.value.trim();
  phoneValidNum.value = !/^\d{9,10}$/.test(phone.value);
  subValid.value = !subject.value;
  mesgValid.value = !message.value.trim();
  allValid.value = !(
    nameValid.value ||
    phoneValidNum.value ||
    subValid.value ||
    mesgValid.value
  );
  return allValid.value;
};
const contact_us = () => {
  if (!validateForm()) return;
  const fd = new FormData();
  fd.append("name", name.value);
  fd.append("message", message.value);
  fd.append("phone", phone.value);
  fd.append("type", subject.value);

  axios
    .post("/company/contact", fd, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      if (res.data.key == "success") {
        successToast(res.data.msg);
        useRouter().push({ path: "/" });
      } else {
        errorToast(res.data.msg);
      }
    });
};
</script>
