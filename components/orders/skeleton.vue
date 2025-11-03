<template>
  <div class="s_space">
    <div class="container">
      <!-- Page Title Skeleton -->
      <div class="skeleton-title mb-4"></div>
      
      <div class="row g-4">
        <!-- Car Image Skeleton -->
        <div class="col-12 d-flex flex-column align-items-center">
          <div class="skeleton-car-image m-1 mb-4"></div>
        </div>
        
        <!-- Order Number Skeleton -->
        <div class="col-12">
          <div class="skeleton-order-number mb-4"></div>
        </div>
        
        <!-- Car Info Skeleton -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 gap-2">
              <div class="skeleton-section-title"></div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-image"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <!-- Center Info Skeleton -->
          <div class="box m-1 bg-white mb-4">
            <div class="p-3">
              <div class="skeleton-section-title"></div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_start gap-3">
                <div class="skeleton-avatar"></div>
                <div class="flex-grow-1">
                  <div class="skeleton-name mb-2"></div>
                  <div class="skeleton-phone"></div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Services Skeleton -->
          <div class="box m-1 bg-white mb-4">
            <div class="skeleton-services-header">
              <div class="skeleton-services-title"></div>
              <div class="skeleton-arrow"></div>
            </div>
            <div class="p-3">
              <div class="services-grid">
                <div class="skeleton-service-card"></div>
                <div class="skeleton-service-card"></div>
                <div class="skeleton-service-card"></div>
                <div class="skeleton-service-card"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Driver Info Skeleton -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 flex_between gap-2">
              <div class="flex_start gap-2">
                <div class="skeleton-avatar"></div>
                <div class="skeleton-driver-name"></div>
              </div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-value"></div>
              </div>
              <div class="flex_between mb-3">
                <div class="skeleton-label"></div>
                <div class="skeleton-image"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// No props or logic needed for skeleton component
</script>

<style lang="scss" scoped>
// Skeleton animation
@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

.skeleton-base {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e083 50%, #f0f0f0 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 4px;
}

// Page title skeleton
.skeleton-title {
  @extend .skeleton-base;
  height: 32px;
  width: 200px;
}

// Car image skeleton
.skeleton-car-image {
  @extend .skeleton-base;
  width: 100%;
  height: 500px;
  border-radius: 25px;
}

// Order number skeleton
.skeleton-order-number {
  @extend .skeleton-base;
  height: 24px;
  width: 300px;
}

// Section title skeleton
.skeleton-section-title {
  @extend .skeleton-base;
  height: 24px;
  width: 150px;
}

// Label skeleton
.skeleton-label {
  @extend .skeleton-base;
  height: 16px;
  width: 100px;
}

// Value skeleton
.skeleton-value {
  @extend .skeleton-base;
  height: 16px;
  width: 120px;
}

// Avatar skeleton
.skeleton-avatar {
  @extend .skeleton-base;
  width: 60px;
  height: 60px;
  border-radius: 50%;
}

// Name skeleton
.skeleton-name {
  @extend .skeleton-base;
  height: 20px;
  width: 150px;
}

// Phone skeleton
.skeleton-phone {
  @extend .skeleton-base;
  height: 16px;
  width: 120px;
}

// Driver name skeleton
.skeleton-driver-name {
  @extend .skeleton-base;
  height: 24px;
  width: 180px;
}

// Image skeleton
.skeleton-image {
  @extend .skeleton-base;
  width: 80px;
  height: 60px;
  border-radius: 8px;
}

// Services header skeleton
.skeleton-services-header {
  background: #1783b0;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
}

.skeleton-services-title {
  @extend .skeleton-base;
  height: 20px;
  width: 200px;
  background: rgba(255, 255, 255, 0.3);
}

.skeleton-arrow {
  @extend .skeleton-base;
  width: 20px;
  height: 20px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
}

// Services grid skeleton
.services-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
}

.skeleton-service-card {
  @extend .skeleton-base;
  height: 80px;
  border-radius: 8px;
  background: #9bc1d6;
}

// Box styling to match original
.box {
  border-radius: 25px;
  box-shadow: 0.5px 0.5px 5px 0.5px #0000000d;
}

// Responsive adjustments
@media (max-width: 600px) {
  .services-grid {
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }
  
  .skeleton-service-card {
    height: 60px;
  }
  
  .skeleton-car-image {
    height: 300px;
  }
}
</style> 