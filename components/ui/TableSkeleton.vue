<template>
  <table :class="['skeleton-table', type]">
    <thead>
      <tr>
        <th
          v-for="i in columns"
          :key="'header-' + i"
          :class="{
            'first-header': i === 1,
            'last-header': i === columns
          }"
        >
          <div
            class="skeleton-block skeleton-header-block"
            :class="{
              'first-radius': i === 1,
              'last-radius': i === columns
            }"
          ></div>
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="row in rows"
        :key="'row-' + row"
        :class="{ 'alt-row': row % 2 === 0 }"
      >
        <td v-for="col in columns" :key="'cell-' + row + '-' + col">
          <div class="skeleton-block"></div>
        </td>
      </tr>
    </tbody>
  </table>
</template>

<script setup>
defineProps({
  columns: { type: Number, default: 7 },
  rows: { type: Number, default: 5 },
  type: { type: String, default: "current" }, // 'current' or 'finished'
});
</script>

<style scoped lang="scss">
.skeleton-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border-radius: 10px;
  overflow: hidden;
  background: #fff;
}

.skeleton-table th,
.skeleton-table td {
  padding: 15px 0.5rem;
  text-align: center;
  border: none;
}

.skeleton-table.current thead tr,
.skeleton-table.current th {
  background: #1783b0;
}

.skeleton-table.finished thead tr,
.skeleton-table.finished th {
  background: #6c757d;
}

.skeleton-header-block {
  height: 32px;
  width: 75%;
  margin: 0 auto;
  border-radius: 8px;
  background: #fff;
  box-shadow: 0 1px 2px 0 #1783b0;
  transition: border-radius 0.2s;
}

.skeleton-table.finished .skeleton-header-block {
  box-shadow: 0 1px 2px 0 #6c757d;
}

.first-radius {
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: 10px;
  border-bottom-left-radius: 10px;
}

.last-radius {
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 10px;
}

.skeleton-table.current tbody tr {
  background: #f8faff;
}

.skeleton-table.current tbody tr.alt-row {
  background: #e6f4ff;
}

.skeleton-table.finished tbody tr {
  background: #f3f3f3;
}

.skeleton-table.finished tbody tr.alt-row {
  background: #e0e0e0;
}

.skeleton-block {
  height: 24px;
  width: 75%;
  margin: 0 auto;
  border-radius: 8px;
  background: linear-gradient(90deg, #fff 25%, #f3f6fa 50%, #fff 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}
</style>
