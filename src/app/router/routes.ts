import { RouteRecordRaw } from "vue-router";
import { RouteNames } from "./route-names";

export const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: RouteNames.MAIN,
    component: () => import("@/pages/MainPage.vue"),
  },
  {
    path: "/game-setup",
    name: RouteNames.GAME_SETUP,
    component: () => import("@/pages/GameSetupPage.vue"),
  },
  {
    path: "/about",
    name: RouteNames.ABOUT,
    component: () => import("@/pages/AboutPage.vue"),
  },
  {
    path: "/rooms",
    name: RouteNames.ROOMS,
    component: () => import("@/pages/RoomsPage.vue"),
  },
  {
    path: "/roll",
    name: RouteNames.ROLL,
    component: () => import("@/pages/RollPage.vue"),
  },
  {
    path: "/room/:roomCode",
    name: RouteNames.PRE_GAME,
    component: () => import("@/features/PreGame/PreGame.vue"),
  },
  {
    path: "/:pathMatch(.*)*",
    name: RouteNames.NOT_FOUND,
    component: () => import("@/pages/NotFoundPage.vue"),
  },
];
