import type { RouteLocationNormalized, NavigationGuardNext } from "vue-router";
import { createRouter, createWebHistory } from "vue-router";
import { useUserStore } from "@/entities/user";
import { storeToRefs } from "pinia";
import { routes } from "./routes";
import { RouteNames } from "./route-names";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

router.beforeEach(
  (
    to: RouteLocationNormalized,
    from: RouteLocationNormalized,
    next: NavigationGuardNext
  ) => {
    const userStore = useUserStore();
    const { user, isLoading, isFetched, telegramId } = storeToRefs(userStore);

    const userNotFound =
      telegramId.value !== null &&
      isFetched.value &&
      !isLoading.value &&
      !user.value;

    if (to.name === RouteNames.NOT_FOUND) {
      next();
      return;
    }

    if (isLoading.value) {
      next();
      return;
    }

    if (userNotFound) {
      next({ name: RouteNames.NOT_FOUND });
      return;
    }

    next();
  }
);

export default router;
export { RouteNames } from "./route-names";
