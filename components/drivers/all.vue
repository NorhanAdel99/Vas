<template>
  <div>
    <!-- no_data -->
    <shared-no-data v-if="!drivers.length && !loading">
      {{ $t("drivers.no") }}
    </shared-no-data>
    <!-- loading -->

    <driversSkelton v-if="loading" />
    <!-- data -->
    <div v-else>
      <div class="cars_grid">
        <div
          v-for="driver in drivers"
          :key="driver.id"
          :class="[
            'driver_card',
            {
              'active ': selectedDriverId === driver.id,
              select_driver_class: select_driver_class,
            },
          ]"
          @click="select_driver(driver.id)"
        >
          <div class="absolute" v-if="driver_tool">
            <InputSwitch
              v-model="driver.is_active"
              @change="() => toggleActive(driver)"
            />
          </div>

          <img :src="driver.image" alt="car" class="car_img" />

          <div class="car_info">
            <div class="mb-2 flex_between">
              <div class="d-flex align-items-center gap-2">
                <font-awesome-icon :icon="['fas', 'user']" />
                <span> {{ driver.name }} </span>
              </div>
              <div class="d-flex gap-2" v-if="driver_tool">
                <div
                  class="circle_btn"
                  @click="$emit('editDriver', driver.id, 'edit')"
                >
                  <font-awesome-icon :icon="['fas', 'pen']" />
                </div>
                <div class="circle_btn" @click="$emit('goCar', driver)">
                  <font-awesome-icon :icon="['fas', 'car']" />
                </div>

                <div
                  class="circle_btn bg-danger"
                  @click="$emit('deleteDriver', driver.id)"
                >
                  <font-awesome-icon :icon="['fas', 'trash-can']" />
                </div>
              </div>
            </div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <font-awesome-icon :icon="['fas', 'phone-volume']" />
              <span> {{ driver.phone }}</span>
            </div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <font-awesome-icon :icon="['fas', 'shapes']" />
              <span> {{ driver.unit.name }}</span>
            </div>
            <div class="d-flex align-items-center gap-2 mb-2">
              <font-awesome-icon :icon="['fas', 'id-card']" />
              <span> {{ driver.identifier_number }}</span>
            </div>
            <img
              :src="driver.driving_license"
              alt="car license"
              class="driver_car_details lg"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// /////////////////////////////// props
const props = defineProps({
  drivers: {
    type: Array,
    default: () => [],
  },
  loading: {
    type: Boolean,
    default: true,
  },
  driver_tool: {
    type: Boolean,
    default: false,
  },
  select: {
    type: String,
    default: null,
  },
});
///////////////////////////////// data
const axios = useApi();
const store = useAuthStore();
const { token } = storeToRefs(store);
const driver_id = ref("");
const delete_driver = ref(false);
const checked = reactive({});
const type = ref("edit");
const isActive = ref(false);
const selectedDriverId = ref(null);
const { successToast, errorToast } = toastMsg();
const gstore = useGlobalStore();
const select_driver_class = ref(false);
///////////////////////////////////////// functions
const active_driver = (id) => {
  // checked[id] = !checked[id];
};
/////////////////////////////////////// emits
const emit = defineEmits([
  "edit-driver",
  "goCar",
  "delete-driver",
  "editDriver",
  "selectDriver",
]);

/////////////////////////////////////// functions
const toggleActive = async (driver) => {
  try {
    const response = await axios.patch(
      `/company/drivers/${driver.id}/switch-active`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token.value}`,
        },
      }
    );
    if (response.data.key == "success") {
      driver.is_active = response.data.data.is_active;
      if (response.data.data.is_active === true) {
        successToast(response.data.msg);
      } else {
        errorToast(response.data.msg);
      }
    }
  } catch (e) {
    // Revert the switch if the API call fails
    driver.is_active = !driver.is_active;
    errorToast("Failed to update status");
  }
};
const select_driver = async (id) => {
  // Set the selected driver ID for visual feedback

  if (gstore.page_name === "assign_driver") {
    selectedDriverId.value = id;

    try {
      const response = await axios.post(
        `company/cars/assign-driver`,
        {
          driver_id: id,
          car_id: gstore.carId,
        },
        {
          headers: {
            Authorization: `Bearer ${token.value}`,
          },
        }
      );

      if (response.data.key === "success") {
        successToast(response.data.msg);
        emit("selectDriver", response.data.msg);
        selectedDriverId.value = null;
      } else {
        errorToast(response.data.msg);
        // Remove selection if API call fails
        selectedDriverId.value = null;
      }
    } catch (e) {
      errorToast(e.response?.data?.message || "حدث خطأ أثناء تعيين السائق");
      // Remove selection if API call fails
      selectedDriverId.value = null;
    }
  } else {
    return;
  }
};
// ////////////////////////////////// life cycle ----- ountedM
onUnmounted(() => {
  selectedDriverId.value = null;
  select_driver_class.value = false;
});
onMounted(() => {
  console.log(gstore.page_name);
  if (gstore.page_name === "assign_driver") {
    select_driver_class.value = true;
  }
});
</script>

<style scoped lang="scss">
.cars-page {
  padding: 2rem;
}

.cars_grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
}

.driver_card {
  background: #ffffff21;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 2px 8px #0001;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  min-height: 350px;
  position: relative;
  transition: all 0.3s ease;
  &.select_driver_class {
    cursor: pointer;
    &:hover {
      border: 2px solid #1676a9;
    }
  }
  .circle_btn.absolute,
  .absolute {
    position: absolute;
    top: 10px;
    left: 10px;

    z-index: 1;
  }

  &.active {
    border: 2px solid #1676a9;

    .car_info {
      background: rgba(255, 255, 255, 0.9);
      color: #333;
    }
  }
}

.car_img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 24px 24px 0 0;
  position: absolute;
  z-index: -1;
}

.car_info {
  background: rgb(255 255 255 / 72%);
  color: black;
  padding: 1rem;
  border-radius: 0 0 24px 24px;
  min-height: 85px;
  height: fit-content;
  position: absolute;
  bottom: 0;
  width: 100%;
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
</style>
