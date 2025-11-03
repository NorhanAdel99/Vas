<template>
  <div>
    <div class="container">
      <div class="s_space">
        <h2 class="main_title mb-4">{{ $t("aside.home") }}</h2>

        <!-- orders -->

        <template v-if="home_loading">
          <div class="flex_between gap-5 flex-wrap">
            <div class="d-flex gap-5 flex-wrap">
              <uiDashboardCardSkeleton v-for="i in 2" :key="i" />
            </div>
            <skeleton width="200px" height="40px" />
          </div>
        </template>
        <template v-else>
          <div class="flex_between gap-5 flex-wrap">
            <div class="d-flex gap-5 flex-wrap">
              <NuxtLink
                to="/orders/current"
                class="order_card flex_between gap-3 flex-wrap"
              >
                <div>
                  <div class="mb-2">
                    {{ $t("home.cuurent_orders") }}
                  </div>
                  <h2 class="font-bold text-light">
                    {{ home?.counts?.current }}
                  </h2>
                </div>

                <img
                  src="../assets/imgs/icon.png"
                  alt="order_img"
                  class="order_img"
                />
              </NuxtLink>
              <NuxtLink
                to="/orders/finished"
                class="order_card dark_card flex_between gap-3 flex-wrap"
              >
                <div>
                  <div class="mb-2">
                    {{ $t("home.finished_orders") }}
                  </div>
                  <h2 class="font-bold text-light">
                    {{ home?.counts?.completed }}
                  </h2>
                </div>

                <img
                  src="../assets/imgs/icon.png"
                  alt="order_img"
                  class="order_img"
                />
              </NuxtLink>
            </div>

            <NuxtLink to="/settelments">
              <ui_btn mode="btn main_btn lg">
                {{ $t("home.show_settelments") }}
              </ui_btn>
            </NuxtLink>
          </div>
        </template>
      </div>
      <!-- cars -->
      <div class="s_space">
        <div class="flex_between">
          <h2 class="main_title mb-4">{{ $t("aside.my_cars") }}</h2>
          <NuxtLink to="/cars">
            <h5 class="show_more font-bolder main_color">
              {{ $t("home.show_all") }}
            </h5>
          </NuxtLink>
        </div>
        <!-- data -->
        <cars_all :cars="home?.cars" :loading="loading" home="true" />
        <!-- no_data -->
        <shared-no-data v-if="!loading && !drivers.length">
          {{ $t("drivers.no") }}
        </shared-no-data>
      </div>
      <!-- drivers -->
      <div class="s_space">
        <div class="flex_between">
          <h2 class="main_title mb-4">{{ $t("aside.drivers") }}</h2>
          <NuxtLink to="/drivers">
            <h5 class="show_more font-bolder main_color">
              {{ $t("home.show_all") }}
            </h5>
          </NuxtLink>
        </div>
        <!-- data -->
        <drivers_all :drivers="home?.drivers" :loading="loading" />
        <!-- no_data -->
        <shared-no-data v-if="!loading && !drivers.length">
          {{ $t("drivers.no") }}
        </shared-no-data>
      </div>
    </div>
  </div>
</template>
<script setup>
// ///////////////////////////// data
const loading = ref(true);
const drivers = ref([]);
const cars = ref([]);
const { home, home_loading, getHome } = useHome();
//////////////////////////////// Methods

///////////////////////////// mounted
onMounted(() => {
  setTimeout(() => {
    (cars.value = [
      {
        id: 1,
        image: "/imgs/car.png",
        driver: "اسم السائق",
        driverImg: "/imgs/driver.png",
        driver_number: "123456789",
      }
    ]),
      (drivers.value = [
        {
          id: 1,
          image: "/imgs/car.png",
          driver: "اسم السائق",
          driverImg: "/imgs/driver.png",
          driver_number: "123456789",
        }
      ]);
  
      loading.value = false;
  }, 500);
});
onMounted(() => {
  getHome();
});
</script>
<style lang="scss">
.show_more {
  transition: all 0.3s ease-in-out;
  &:hover {
    transform: scale(0.9);
  }
}
.order_card {
  background: linear-gradient(
      180deg,
      rgba(255, 255, 255, 0.05) 0%,
      rgba(255, 255, 255, 0.4) 100%
    ),
    var(--Color, #1676a9);
  width: 272px;
  height: 110px;
  border-radius: 16px;
  padding: 20px;
  font-weight: 700;
  font-size: 16px;
  color: #fff;
  &.dark_card {
    background: linear-gradient(
        0deg,
        var(--Primary-Brand, #000000),
        var(--Primary-Brand, #000000)
      ),
      linear-gradient(
        180deg,
        rgba(255, 255, 255, 0.05) 0%,
        rgba(255, 255, 255, 0.4) 100%
      );
    background: linear-gradient(
        180deg,
        #000000 0%,
        rgba(255, 255, 255, 0.4) 100%
      ),
      var(--Color, #000000);
  }
}

.order_img {
  width: 44px;
  height: 36px;
  // object-fit: contain;
}
</style>
