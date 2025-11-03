<template>
  <div class="main-table">
    <DataTable
      :value="table_data"
      :paginator="true"
      :rows="5"
      :rowClass="rowClass"
      sortMode="multiple"
      removableSort
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
      responsiveLayout="scroll"
      tableStyle="min-width: 50rem"
    >
      <Column field="driver.name" :header="$t('table.name')"></Column>
      <Column field="car.type" :header="$t('table.car_type')"></Column>
      <Column field="car.model" :header="$t('table.car_model')"></Column>
      <Column
        field="car.plate_number"
        :header="$t('table.plate_number')"
      ></Column>
      <Column
        field="car.num_of_maintenance"
        :header="$t('table.num_of_maintenance')"
      ></Column>
      <Column field="total" :header="$t('table.maintenance_total')"></Column>

      <Column field="print_report" :header="$t('table.print_report')">
        <template #body="{ data }">
          <a
            download
            class="btn_table cursor-pointer"
            :href="`https://vasapps.com/api/company/reports/${data.id}/download`"
          >
            {{ $t("table.print_report") }}
          </a>
        </template>
      </Column>
      <Column field="actions" header="">
        <template #body="{ data }">
          <div @click="showMore(data.id)" class="btn_table cursor-pointer">
            {{ $t("table.show_more") }}
          </div>
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
/////////////////////// props
const props = defineProps({
  table_data: {
    type: Array,
    default: () => [],
  },
});

/////////////////////// data
const axios = useApi();
const store = useAuthStore();
const token = storeToRefs(store).token;
const gstore = useGlobalStore();
const config = {
  headers: {
    Authorization: `Bearer ${token.value}`,
  },
};
const router = useRouter();

const showMore = (id) => {
  router.push(`/cars/${id}`);
  gstore.set_page_name("maintenance_reports");
};
</script>
<style scoped>
.custom-row td {
  background: white;
  padding: 1rem;
  border-bottom: 10px solid transparent; /* Adds vertical space */
  border-radius: 0.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

/* Optional: remove last border */
.p-datatable-table tbody tr:last-child td {
  border-bottom: none;
}
</style>
