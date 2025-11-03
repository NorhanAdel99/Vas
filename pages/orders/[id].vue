<template>
  <div class="s_space">
    <!--  skeleton while loading -->
    <orders_skeleton v-if="loading" />

    <!--  actual content when loaded -->
    <div v-else-if="data && data.car" class="container">
      <h5 class="main_title mb-4">
        {{ $t('orders.order') }}
        {{ data.status_text }}</h5>
      <div class="row g-4">
        <!-- Car Image -->
        <div class="col-12 d-flex flex-column align-items-center">
          <img
            :src="data.car.image"
            alt="car"
            class="car_img_details m-1 mb-4"
          />
        </div>
        <div class="flex_between">
          <h5 class="mb-4 font-bold">
            <span class="text-muted"> {{ $t("orders.order_number") }} : </span>
            <span class="main_color"> {{ data.order_num }} </span>
          </h5>
          <ui_btn class="btn main_btn" @click="open_invoice" v-if="data.status == 'completed'">
            {{ $t("invoice.title") }}
          </ui_btn>
        </div>
        <!-- Car Info-->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 gap-2">
              <h5 class="font-bold">{{ $t("orders.car_data") }}</h5>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3">
                <div class="text-muted">
                  {{ $t("orders.chassis_number") }} :
                </div>
                <div>{{ data.car.chassis_number }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.car_color") }} :</div>
                <div>{{ data.car.color }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">
                  {{ $t("orders.car_type_label") }} :
                </div>
                <div>{{ data.car.type.name }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.car_model") }} :</div>
                <div>{{ data.car.model.name }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">
                  {{ $t("orders.production_year") }} :
                </div>
                <div>{{ data.car.production_date }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.plate_number") }} :</div>
                <div>{{ data.car.plate_number }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.car_size") }} :</div>
                <div>{{ data.car.size.name }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.driving_license") }}</div>
                <div>
                  <img
                    :src="data.licence"
                    alt="car license"
                    class="driver_car_details lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <!-- unit  Info -->
          <div class="box m-1 bg-white mb-4">
            <div class="p-3">
              <h5 class="font-bold">{{ $t("orders.center_data") }}</h5>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_start gap-3">
                <img
                  :src="data.technician.image"
                  alt="driver license"
                  class="driver_car_details xlg"
                />
                <div>
                  <h6 class="font-bold mb-2">{{ data.technician.name }}</h6>
                  <p class="text-muted d-flex align-items-center gap-2">
                    <font-awesome-icon :icon="['fas', 'phone']" />
                    <span> {{ data.technician.phone }}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
          <!-- ...services Info ... -->
          <div class="box m-1 bg-white mb-4">
            <div
              :class="[
                'services-header d-flex align-items-center justify-content-between px-3 py-2 cursor-pointer',
                showServices ? 'active' : '',
              ]"
              @click="showServices = !showServices"
            >
              <span class="font-bold text-white">{{
                $t("orders.center_services")
              }}</span>
              <span :class="[showServices ? 'arrow rotate_up' : 'arrow']">
                <font-awesome-icon :icon="['fas', 'angle-down']" />
              </span>
            </div>
            <div class="overflow-hidden">
              <div
                :class="[
                  'services-grid p-3 animate__animated',
                  showServices ? 'animate__fadeInDown' : 'animate__fadeOutUp',
                ]"
                v-if="showServices"
              >
                <div
                  v-for="(service, i) in data.technician.services"
                  :key="i"
                  class="service-card"
                >
                  <h6 class="mb-2 main_color">
                    {{ service.name }}
                  </h6>
                  <div class="d-flex gap-2 align-items-center flex-wrap">
                    <p
                      v-for="(size, j) in service.sizes"
                      :key="j"
                      class="main_color p-0 m-0"
                    >
                      {{ size.name }}
                    </p>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Driver Info -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 flex_between gap-2">
              <div class="flex_start gap-2">
                <img
                  :src="data.driver.image"
                  alt="driver license"
                  class="driver_car_details"
                />
                <h5 class="font-bold">{{ data.driver.name }}</h5>
              </div>
            </div>

            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.mobile_number") }} :</div>
                <div>{{ data.driver.phone }}</div>
              </div>

              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.id_number") }} :</div>
                <div>{{ data.driver.identifier_number }}</div>
              </div>
              <div class="flex_between mb-3">
                <div class="text-muted">{{ $t("orders.driver_license") }}</div>
                <div>
                  <img
                    :src="data.driver.driving_license"
                    alt="car license"
                    class="driver_car_details lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- no data found -->
    <div v-else-if="!loading && (!data || !data.car)" class="container">
      <shared_no_data>
        {{ $t("global.no_data_found") }}
      </shared_no_data>
    </div>
    <!-- all dialogs -->

    <Dialog
      class="custom_modal_class p-0 invoice_modal"
      v-model:visible="invoice_modal"
      modal
      :style="{ width: '30rem' }"
      :breakpoints="{ '1199px': '75vw', '575px': '95vw' }"
      :header="$t('invoice.title')"
    >
      <div class="pt-4">
       <div class="mb-4">
        <div class="flex_between mb-2">
          <div>
            <span class="text-muted">{{ $t("invoice.invoice_number") }}</span> :
            <span>{{ data.tax_receipt.company_tax_num }}</span>
          </div>
          <div>
            {{ data.tax_receipt.created_at }}
          </div>
        </div>
        <div class="mb-2">
          <span class="text-muted">{{ $t("invoice.order_number") }}</span> :
          <span>{{ data.order_num }}</span>
        </div>
        <div class="mb-2">
          <span class="text-muted">{{ $t("invoice.invoice_code") }}</span> :
          <span>{{ data.order_num }}</span>
        </div>
        <div class="mb-2 flex_between">
          <span> {{ data.tax_receipt.company_name }}</span>
          <div class="mb-2">
            <span class="text-muted">{{
              $t("invoice.center_tax_number")
            }}</span>
            :
            <span>{{ data.tax_receipt.company_tax_num }}</span>
          </div>
        </div>
        <div class="mb-2">
          {{ data.tax_receipt.technician_name }}
        </div>
       </div>
        <div class="mb-4">
          <h6 class="mb-2 font-bold">{{ $t("invoice.service_details") }}</h6>
        <div
          class="mb-2 flex_between"
          v-for="(service, i) in data.tax_receipt.services"
          :key="i"
        >
          <span class="text-muted">{{ service.name }}:</span>
          <span>{{ service.price }} {{ service.currency }}</span>
        </div>
        <div
          class="mb-2 flex_between"
          v-for="(product, i) in data.tax_receipt.products"
          :key="i"
        >
        
          <span class="text-muted">{{ product.name }}:</span>
          <span>{{ product.price }} {{ data.tax_receipt?.services[0]?.currency }}</span>
        </div>
        <div
          class="mb-2 flex_between"
        >
        
          <span class="text-muted">{{ $t("invoice.tax") }}:</span>
          <span>{{ data.tax_receipt?.tax_cost }} {{ data.tax_receipt?.services[0]?.currency }}</span>
        </div>
        <div class="flex_between mb-2">
          <div class="text-muted">{{ $t("invoice.total") }}:</div>
          <div class="main_color font-bold">
            {{ data.tax_receipt.total }}
            {{ data.tax_receipt?.services[0]?.currency }}
          </div>
        </div>
        </div>
       <div class="mb-4">
        
        <h6 class="mb-2 font-bold">{{ $t("invoice.notes") }}</h6>
        <p class="text-muted mb-2">{{ data.tax_receipt.note }}</p>
       </div>
       
          
        <a  download :href="`https://vasapps.com/api/download-order-pdf/${route.params.id}`" class="btn main_btn sm mx-auto mb-4"  >
          {{ $t("invoice.print") }}
        </a>

        <img :src="data.tax_receipt.qr" alt="qr code" class="qr_img mb-2" />
        <h6 class="font-bolder text-center">
          {{ $t("invoice.view_invoice_qr") }}
        </h6>
      </div>
    </Dialog>
  </div>
</template>

<script setup scoped>
// !************************* data
const loading = ref(true);
const showServices = ref(true);
const route = useRoute();
const store = useAuthStore();
const { token } = storeToRefs(store);
const axios = useApi();
const data = ref({});
const invoice_modal = ref(false);
const { errorToast } = useToast();

// !************************* functions
// get data
function get_data() {
  axios
    .get(`company/orders/${route.params.id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
    })
    .then((res) => {
      data.value = res.data.data;
    })
    .finally(() => {
      loading.value = false;
    });
}
// const print_invoice = () => {
//   axios.get(`download-order-pdf/${route.params.id}`,{
//   headers: {
//     Authorization: `Bearer ${token.value}`,
//   },
//  })
//  .then(res => {
//   alert('success')
//  })
// };
const open_invoice = () => {
  invoice_modal.value = true;
};
// get data
onMounted(() => {
  get_data();
});
</script>

<style lang="scss">
.car_img_details {
  width: 100%;
  height: 500px;
  object-fit: cover;
  object-position: center;
  border-radius: 25px;
}

.box {
  border-radius: 25px;
  box-shadow: 0.5px 0.5px 5px 0.5px #0000000d;
}
.services-header {
  background: #1783b0;
  border-radius: 8px;
  font-size: 1rem;
  min-height: 44px;
  &.active {
    border-radius: 12px 12px 0 0;
  }
}
.services-header .arrow {
  color: #fff;
  font-size: 1.2rem;
  transition: all 0.3s ease-in-out;
  &.rotate_up {
    transform: rotate(180deg);
  }
}
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}
.service-card {
  background: #9bc1d6;
  color: #1783b0;
  border-radius: 8px;
  padding: 10px;
  font-weight: 500;
  font-size: 1rem;
  min-width: 120px;
  border-radius: 6px;
}
@media (max-width: 600px) {
  .services-grid {
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }
  .service-card {
    font-size: 0.95rem;
    padding: 0.7rem 0.3rem;
  }
}
.no_data {
  margin: unset;
  min-height: calc(100vh - 230px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.p-dialog.invoice_modal {
  .p-dialog-header {
    background: #1783b0 !important;
    background-color: #1783b0 !important;

    padding: 20px !important;
    color: white !important;
    flex-direction: row !important;
  }
  .p-dialog-header .p-dialog-header-icon {
    width: 25px;
    height: 25px;
    background: #ffffff52;
    border-radius: 50%;
    color: #fff !important;
  }
}
.qr_img {
  width: 80px;
  height: 80px;
  display: block;
  margin: 0 auto;
}
</style>
