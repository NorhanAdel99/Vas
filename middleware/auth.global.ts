// import { usestore } from "../stores/auth";

export default defineNuxtRouteMiddleware((to, from) => {
  if (process.server) return;

  const store = useAuthStore();

  // If the user is logged in
  if (store.isLoggedIn === true) {
    // --- Redirect to home if trying to access login route --- //
    if (to.path == "/login") {
      return navigateTo("/");
    }
    return;
  }

  // ---  If the user is logged out --- //
  if (store.isLoggedIn === false) {
    if (to.path !== "/login") {
      return navigateTo("/login");
    }
  }
});
