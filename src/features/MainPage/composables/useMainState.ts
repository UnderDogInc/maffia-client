import { useRouter } from "vue-router";

export function useMainState() {
  const router = useRouter();

  return {
    count,
    increment,
    decrement,
  };
}
