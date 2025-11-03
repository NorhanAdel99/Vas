<template>
  <div>
    <div class="lang_shape">
      <span
        @click="toggleLang('en', $event)"
        class="mx-1 d-flex align-items-center gap-2"
        v-if="$i18n.locale == 'ar'"
      >
        <img src="../../assets/imgs/translate.png" alt="" />

        <span>english</span>
      </span>
      <span
        @click="toggleLang('ar', $event)"
        class="mx-1 d-flex align-items-center gap-2"
        v-if="$i18n.locale == 'en'"
      >
        <span>العربية</span>
        <img src="../../assets/imgs/translate.png" alt="" />
      </span>
    </div>
  </div>
</template>
<script setup>
// !** imports **! //
import { useI18n } from "vue-i18n";

////////////////////////// data
const active = ref(false);
const lang = ref("");
const { locale, t } = useI18n({ useScope: "global" });

///////////////////////// Methods
function getLocal() {
  const localLang = localStorage.getItem("lang");
  if (localLang) {
    locale.value = localLang;
    document.querySelector("html").setAttribute("lang", localLang);
  }
}
function toggleLang(language, event) {
  event.stopPropagation();
  lang.value = language;
  localStorage.setItem("lang", lang.value);
  active.value = localStorage.getItem("lang");
  setTimeout(() => {
    window.location.reload();
  }, 1000);
}

///////////////////////// Mounted
onMounted(() => {
  getLocal();
  active.value = localStorage.getItem("lang");
});
</script>

<style lang="scss" scoped>
.lang_shape {
  cursor: pointer;
  margin: 3rem auto 0 auto;
  width: 98px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  border-radius: 8px;
  border: 0.5px solid #1676a9;
}
</style>
