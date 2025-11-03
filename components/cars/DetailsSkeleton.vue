<template>
  <div class="s_space">
    <div class="container">
      <!-- Page Title Skeleton -->
      <div class="skeleton-block skeleton-title mb-4"></div>
      
      <div class="row g-4">
        <!-- Car Image Skeleton -->
        <div class="col-md-6 d-flex flex-column align-items-center">
          <div class="skeleton-block skeleton-car-image m-1 mb-4"></div>
        </div>
        
        <!-- Car Info Skeleton -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 flex_between gap-2">
              <div class="skeleton-block skeleton-section-title"></div>
              <div class="skeleton-block skeleton-edit-btn"></div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3" v-for="i in 8" :key="i">
                <div class="skeleton-block skeleton-label"></div>
                <div class="skeleton-block skeleton-value"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Visits Table Skeleton -->
        <div class="col-md-6">
          <div class="overflow-hidden">
            <div class="box m-1 bg-white mb-4">
              <div class="p-3">
                <div class="skeleton-block skeleton-section-title"></div>
              </div>
              <hr class="p-0 m-0" />
              <div class="p-3">
                <div class="flex_between mb-3" v-for="i in 5" :key="i">
                  <div class="skeleton-block skeleton-visit-date"></div>
                  <div class="skeleton-block skeleton-show-details"></div>
                </div>
                <div class="text-center mt-3">
                  <div class="skeleton-block skeleton-show-more"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Driver Info Skeleton -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 flex_between gap-2">
              <div class="flex_start gap-2">
                <div class="skeleton-block skeleton-driver-avatar"></div>
                <div class="skeleton-block skeleton-section-title"></div>
              </div>
              <div class="skeleton-block skeleton-unassign-btn"></div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3" v-for="i in 3" :key="i">
                <div class="skeleton-block skeleton-label"></div>
                <div class="skeleton-block skeleton-value"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Previous Drivers Skeleton -->
        <div class="col-md-6">
          <div class="box m-1 bg-white mb-4">
            <div class="p-3 flex_between gap-2">
              <div class="flex_start gap-2">
                <div class="skeleton-block skeleton-driver-avatar"></div>
                <div class="skeleton-block skeleton-section-title"></div>
              </div>
            </div>
            <hr class="m-0 p-0" />
            <div class="p-3">
              <div class="flex_between mb-3" v-for="i in 4" :key="i">
                <div class="skeleton-block skeleton-label"></div>
                <div class="skeleton-block skeleton-value"></div>
              </div>
            </div>
          </div>
          <div class="skeleton-block skeleton-assign-btn mb-4"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skeleton-block {
  background: linear-gradient(90deg, #f8f9fa 25%, #e9ecef 50%, #f8f9fa 75%);
  background-size: 200px 100%;
  animation: shimmer 1.5s infinite;
  border-radius: 8px;
}

.skeleton-title {
  width: 200px;
  height: 32px;
}

.skeleton-car-image {
  width: 300px;
  height: 200px;
  border-radius: 12px;
}

.skeleton-section-title {
  width: 120px;
  height: 24px;
}

.skeleton-edit-btn {
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.skeleton-label {
  width: 100px;
  height: 16px;
}

.skeleton-value {
  width: 80px;
  height: 16px;
}

.skeleton-visit-date {
  width: 150px;
  height: 16px;
}

.skeleton-show-details {
  width: 80px;
  height: 16px;
}

.skeleton-show-more {
  width: 100px;
  height: 20px;
  margin: 0 auto;
}

.skeleton-driver-avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
}

.skeleton-unassign-btn {
  width: 120px;
  height: 20px;
}

.skeleton-assign-btn {
  width: 100%;
  height: 48px;
  border-radius: 8px;
}

@keyframes shimmer {
  0% {
    background-position: -200px 0;
  }
  100% {
    background-position: calc(200px + 100%) 0;
  }
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .skeleton-car-image {
    width: 250px;
    height: 150px;
  }
  
  .skeleton-title {
    width: 150px;
    height: 28px;
  }
}
</style> 