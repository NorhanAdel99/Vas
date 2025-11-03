<template>
  <div
    class="side_menu animate__animated"
    v-show="!isMenuActive"
    :class="[
      { side_menu_active: isMenuActive },
      { animate__fadeInRight: !isMenuActive },
      { animate__fadeOutRight: isMenuActive },
    ]"
  >
    <font-awesome-icon
      :icon="['fas', 'xmark']"
      class="main-color text-left close_menu_icon"
      @click="toggleSideMenu"
    />
    <NuxtLink class="contain_dashboard_logo text-center mb-3" to="/">
      <img
        src="../../assets/imgs/login.svg"
        alt="logo"
        class="logo_dashboard"
        loading="lazy"
      />
    </NuxtLink>

    <ul class="side_menu_ul">
      <li class="about_section">
        <NuxtLink to="/">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/Home Angle 2.png"
                alt="homeIcon"
                loading="lazy"
              />

              <img
                src="../../assets/imgs/menu/Home Angle 2.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.home") }} </span>
          </div>
        </NuxtLink>
      </li>

      <li class="about_section">
        <NuxtLink
          to="/settelments"
          :class="isActive('premisions') ? ' router-link-active' : ''"
        >
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/task-square-main.svg"
                alt="homeIcon"
                loading="lazy"
              />

              <img
                src="../../assets/imgs/menu/task-square.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.settelments") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <div
          @click="toggle('orders')"
          :class="
            isActive('/orders/current') || isActive('/orders/finished')
              ? ' router-link-active cursor-pointer'
              : 'cursor-pointer'
          "
        >
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/Box.png"
                alt="homeIcon"
                loading="lazy"
              />
              <img
                src="../../assets/imgs/active_box.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.my_orders") }} </span>
          </div>
        </div>
        <ul
          v-if="activeMenu === 'orders'"
          class="pl-4 settings-submenu sm text-gray-700 space-y-2"
        >
          <li>
            <NuxtLink
              to="/orders/current"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("orders.current") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/orders/finished"
              class="block text-light ms-5 active_link_submenu"
              >{{ $t("orders.finished") }}</NuxtLink
            >
          </li>
        </ul>
      </li>
      <li class="about_section">
        <NuxtLink to="/cars">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/sedan.png"
                alt="homeIcon"
                loading="lazy"
              />
              <img
                src="../../assets/imgs/menu/active_sedan.png"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.my_cars") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/drivers">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/driver.svg"
                alt="homeIcon"
                loading="lazy"
              />
              <img
                src="../../assets/imgs/menu/driver_3784989.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.drivers") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/units">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/elements.svg"
                alt="homeIcon"
                loading="lazy"
              />
              <img
                src="../../assets/imgs/menu/elements_active.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.units") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink to="/contact_us">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/Phone_calling.svg"
                alt="homeIcon"
                loading="lazy"
              />
              <img
                src="../../assets/imgs/menu/Phone.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.contact_us") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <NuxtLink
          to="/maintenance_reports"
          :class="
            isActive('financial_transactions') ? ' router-link-active' : ''
          "
        >
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/Phone_calling.svg"
                alt="homeIcon"
                loading="lazy"
              />

              <img
                src="../../assets/imgs/menu/Phone.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.maintenance_reports") }} </span>
          </div>
        </NuxtLink>
      </li>
      <li class="about_section">
        <div
          @click="toggle('settings')"
          to="/settings"
          :class="
            isActive('profile') ||
            isActive('about_us') ||
            isActive('fqs') ||
            isActive('terms_and_conditions') ||
            isActive('privacy_policy') ||
            isActive('partnership_agreement')
              ? ' router-link-active cursor-pointer'
              : ' cursor-pointer'
          "
        >
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="../../assets/imgs/menu/Settings Minimalistic.png"
                alt="homeIcon"
                loading="lazy"
              />

              <img
                src="../../assets/imgs/menu//Settings.svg"
                alt="homeIcon"
                loading="lazy"
              />
            </div>
            <span> {{ $t("aside.settings") }} </span>
          </div>
        </div>
        <ul
          v-if="activeMenu === 'settings'"
          class="pl-4 text-gray-700 space-y-2 settings-submenu"
        >
          <li>
            <NuxtLink
              to="/profile"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.profile") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/about_us"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.about_us") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/fqs"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.fqs") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/terms_and_conditions"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.terms_and_conditions") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/privacy_policy"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.privacy_policy") }}</NuxtLink
            >
          </li>
          <li>
            <NuxtLink
              to="/partnership_agreement"
              class="block text-light ms-5 mb-2 active_link_submenu"
              >{{ $t("aside.partnership_agreement") }}</NuxtLink
            >
          </li>
        </ul>
      </li>

      <li class="about_section logout cursor-pointer">
        <div @click="showLogoutDialog = true">
          <div class="d-flex align-items-center gap-2">
            <div class="contain_icon">
              <img
                src="@/assets/imgs/menu/logout.png"
                class="contain_icon logout"
                alt="icon"
                loading="lazy"
                title="تسجيل الخروج"
              />
            </div>
            <span> {{ $t("aside.logout") }} </span>
          </div>
        </div>
      </li>
    </ul>

    <div
      class="nav-overlay cursor-pointer"
      @click="toggleSideMenu"
      :class="{ show: isMenuActive }"
    ></div>
    <!-- logout -->
    <Dialog
      v-model:visible="showLogoutDialog"
      modal
      class="logout_dialog text-center"
      :style="{ width: '35rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '90vw' }"
    >
      <img
        src="@/assets/imgs/amico.svg"
        alt=""
        class="mb-3 logoout_dialog_img"
      />
      <div class="fw-bold mb-2" style="font-size: 18px">
        {{ $t("logout.title") }}
      </div>
      <div class="mb-4" style="font-size: 15px; color: #e74c3c">
        {{ $t("logout.desc") }}
      </div>
      <div class="d-flex gap-3">
        <button
          class="btn main_btn flex-fill"
          @click="showLogoutDialog = false"
        >
          {{ $t("btn.back") }}
        </button>
        <button class="btn main_btn transparent flex-fill" @click="logout">
          {{ $t("btn.confirm") }}
        </button>
      </div>
    </Dialog>
  </div>
</template>

<script setup>
const isMenuActive = inject("isMenuActive");
const toggleSideMenu = inject("toggleSideMenu");
const store = useAuthStore();
const { successToast, errorToast } = toastMsg();
const { profile } = storeToRefs(store);
const isHovered = ref(false);
const route = useRoute();
const user = ref(null);
const showLogoutDialog = ref(false);
const logout = async () => {
  const res = await store.handelLogout();
  if (res.status == "success") {
    successToast(res.msg);
    navigateTo("/login");
  } else {
    errorToast(res.msg);
  }
};
// active link with sub pages
const isActive = (path) => {
  return route.path.includes(path);
};
// !** watch ** ! //
// watch(route, () => {
// if (isMenuActive ) {
// toggleSideMenu();
// }
// });
const activeMenu = ref(null);

function toggle(menu) {
  activeMenu.value = activeMenu.value === menu ? null : menu;
}
</script>
<style lang="scss">


.settings-submenu {
  position: relative;
  margin-inline-start: 24px;
}
.settings-submenu::before {
  content: "";
  position: absolute;
  right: -8px;
  top: 0;
  width: 2px;
  height: 92.9%;
  opacity: 21%;

  background: repeating-linear-gradient(
    to bottom,
    #fff,
    #fff 8px,
    #fff 8px,
    #fff 16px
  );
 
}
html[lang="en"] .settings-submenu::before {
  right: unset;
  left: -8px;
}
.settings-submenu.sm::before {
  height: 77%;
}
.settings-submenu li {
  position: relative;
}
.settings-submenu li::after {
  content: "";
  position: absolute;
right: -8px;
  top: 50%;
  width: 30px;
  height: 2px;
  background: #fff;
  opacity: 21%;
}
html[lang="en"] .settings-submenu li::after{
  right: unset;
  left: -8px;
}
.logoout_dialog_img {
  width: 270px;
  height: 260px;
  object-fit: contain;
}
.ms-5 {
  margin-right: unset !important;
 margin-inline-start: 2rem !important;

}
.pl-4 {
  padding-left: unset !important;
  padding-inline-end: 2.5rem !important;
}

</style>
