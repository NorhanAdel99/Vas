<template>
  <div>
    <div class="cars_grid">
      <div v-for="i in 7" :key="i" class="driver_card">
        <Skeleton
          shape="rect"
          width="100%"
          height="220px"
          class="mb-2"
          style="border-radius: 24px 24px 0 0"
        />
        <div class="my-auto">
          <div class="flex_start gap-2 p-2">
            <Skeleton height="40px" width="40px" />
            <div>
              <Skeleton height="15px" width="7rem" class="mb-2" />
              <Skeleton height="12px" width="5rem" />
            </div>
          </div>
        </div>
        <div
          class="car_info"
          style="
            background: rgb(255 255 255 / 72%);
            color: black;
            padding: 1rem;
            border-radius: 0 0 24px 24px;
            min-height: 85px;
            height: fit-content;
            position: absolute;
            bottom: 0;
            width: 100%;
          "
        >
          <Skeleton height="20px" width="100%" class="mb-2" />
          <Skeleton height="15px" width="50%" class="mb-2" />
          <Skeleton height="15px" width="50%" class="mb-2" />
          <Skeleton height="15px" width="50%" class="mb-2" />
          <Skeleton height="50px" width="50%" />
        </div>
      </div>
    </div>
    <Skeleton height="48px" width="15rem" class="mt-4" />
  </div>
</template>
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
</style>
