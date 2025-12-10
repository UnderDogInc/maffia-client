/// <reference types="vite/client" />
/// <reference path="./src/shared/types/Maybe.d.ts" />

declare module "*.vue";

declare module "vite-plugin-eslint" {
  import { Plugin } from "vite";
  export default function eslintPlugin(): Plugin;
}
