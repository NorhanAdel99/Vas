<template>
  <div>
    <div
      class="dropdown-toggle lang"
      type="button"
      data-bs-toggle="dropdown"
      aria-expanded="false"
    >
      <span
        v-if="$i18n.locale == 'en'"
        class="mx-1 d-flex align-items-center gap-2 gray"
      >
        <span>english</span>
        <font-awesome-icon :icon="['fas', 'chevron-down']" class="gray" />
      </span>
      <span
        v-if="$i18n.locale == 'ar'"
        class="mx-1 d-flex align-items-center gap-2 gray"
      >
        <span>العربية</span>
        <font-awesome-icon :icon="['fas', 'chevron-down']" class="gray" />
      </span>
    </div>
    <div class="dropdown">
      <ul class="dropdown-menu dropdown_menu_lang">
        <li>
          <div class="dropdown-item">
            <input
              type="radio"
              name="lang"
              id="Arabic"
              class="CheckInput"
              hidden
              :checked="active === 'ar'"
            />
            <label
              for="Arabic"
              @click="toggleLang('ar', $event)"
              :class="[{ active: active === 'ar' }, 'gray containCheckShape']"
            >
              <div>العربية</div>
            </label>
          </div>
        </li>
        <li>
          <div class="dropdown-item">
            <input
              type="radio"
              name="lang"
              id="English"
              hidden
              :checked="active === 'en'"
              class="CheckInput"
            />
            <label
              for="English"
              @click="toggleLang('en', $event)"
              :class="[{ active: active === 'en' }, 'gray containCheckShape']"
            >
              <div>English</div>
            </label>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
<script setup>
// !** imports **! //
import { useI18n } from "vue-i18n";
// !** data **! //
const active = ref(false);
const lang = ref("");
const { locale, t } = useI18n({ useScope: "global" });

// !** Methods **! //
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
// !** watch **! //
watch(
  () => lang.value,
  (newValue) => {
    if (newValue) {
      localStorage.setItem("lang", lang.value);
      active.value = localStorage.getItem("lang");
      setTimeout(() => {
        window.location.reload();
      }, 50);
    }
  },
  { immediate: true }
);

// !** onMounted **! //
onMounted(() => {
  getLocal();
  active.value = localStorage.getItem("lang");
});
</script>

<style lang="scss" scoped>
.dropdown-toggle.lang {
  &::after {
    display: none;
  }
}

.dropdown_menu_lang {
  min-width: 12rem;

  .dropdown-item:hover {
    background-color: transparent !important;
  }
}

.containCheckShape {
  padding: 2px 10px;
  display: block;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 0.3s ease;

  &:hover {
    color: #1676a9;
  }
}

// .containCheckShape.active{
//   border-color: #1676A9;
// }
.CheckInput:checked + .containCheckShape {
  color: #1676a9;
}
</style>
