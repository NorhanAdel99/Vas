<template>
  <div class="order_card skeleton-card flex_between gap-3 flex-wrap">
    <div>
      <div class="mb-2">
        <skeleton width="100px" height="20px" />
      </div>
      <skeleton width="70px" height="20px" />
    </div>
    <div>
      <skeleton width="48px" height="48px" />
    </div>
  </div>
</template>

<style lang="scss">
.skeleton-card {
  background: #f8f9fa !important;
  min-width: 220px;
  min-height: 120px;
  border-radius: 18px;
  padding: 1.5rem 1.2rem;
  box-shadow: 0 2px 8px #e9ecef;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.skeleton-block {
  background: linear-gradient(90deg, #e8ebee 25%, #e0e5eb 50%, #f8f9fa 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}
.skeleton-title {
  width: 90px;
  height: 18px;
  margin-bottom: 10px;
}
.skeleton-number {
  width: 60px;
  height: 32px;
}
.skeleton-img {
  width: 48px;
  height: 48px;
  border-radius: 12px;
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
