<template>
  <div class="main-table">
    <DataTable
      :value="table_data"
      :paginator="true"
      :rows="10"
      :rowClass="rowClass"
      sortMode="multiple"
      removableSort
      paginatorTemplate="CurrentPageReport FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink RowsPerPageDropdown"
      responsiveLayout="scroll"
      tableStyle="min-width: 50rem"
    >
      <Column field="order_num" :header="$t('orders.order_number')"></Column>
      <Column field="driver.name" :header="$t('orders.driver_name')"></Column>
      <Column field="car.type" :header="$t('orders.car_type')"></Column>
      <Column
        field="technician.name"
        :header="$t('orders.center_name')"
      ></Column>
      <Column field="status_text" :header="$t('orders.status')"> </Column>
      <Column field="details">
        <template #body="{ data }">
          <NuxtLink :to="`/orders/${data.id}`" class="btn_table">
            {{ $t("table.show_more") }}
          </NuxtLink>
        </template>
      </Column>
    </DataTable>
  </div>
</template>

<script setup>
///////////////////////////////// props
const props = defineProps({
  table_data: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped>
/* Header style */
.p-datatable .p-datatable-thead > tr > th {
  background: #1783b0;
  color: #fff;
  text-align: center;
  font-weight: bold;
  font-size: 1rem;
}

/* Zebra striping */
.even-row td {
  background: #eaf7ff;
}
.odd-row td {
  background: #fff;
}

/* Table cell style */
.p-datatable .p-datatable-tbody > tr > td {
  text-align: center;
  font-size: 1rem;
  border: none;
  padding: 1rem 0.5rem;
}

/* Status cell */
.status-cell {
  color: #1783b0;
  font-weight: 500;
  cursor: pointer;
}

/* Details link */
.details-link {
  color: #1783b0;
  text-decoration: underline;
  cursor: pointer;
  font-weight: 500;
}
</style>
