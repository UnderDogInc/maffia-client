import { ref, computed, watch } from "vue";
import { rolesCards } from "@/app/constants/roles";
import { IRole } from "@/shared/components/RoleCard/interfaces";
import {
  ITEM_TOTAL_WIDTH,
  DURATION,
  COPIES,
  MIN_ROTATIONS,
  MAX_ROTATIONS,
  TARGET_BLOCK_INDEX,
  ITEM_GAP,
} from "../constants";

export function useRollRoulette(role?: Maybe<IRole>) {
  const isSpinning = ref(false);
  const selectedRole = ref<Maybe<IRole>>(null);
  const translateX = ref(0);

  const extendedRoles = computed(() => {
    return Array(COPIES).fill(rolesCards).flat();
  });

  const findRoleIndex = (role: IRole): number => {
    const roleIndexInOriginal = rolesCards.findIndex(
      (r) => r.slug === role.slug
    );
    if (roleIndexInOriginal === -1) {
      return -1;
    }

    return TARGET_BLOCK_INDEX * rolesCards.length + roleIndexInOriginal;
  };

  const easeOut = (progress: number): number => {
    return 1 - Math.pow(1 - progress, 3);
  };

  const spinRoulette = (targetRole?: IRole) => {
    if (isSpinning.value) {
      return;
    }

    isSpinning.value = true;
    selectedRole.value = null;

    const roleToUse =
      targetRole ||
      role ||
      rolesCards[Math.floor(Math.random() * rolesCards.length)];

    const targetIndex = findRoleIndex(roleToUse);
    if (targetIndex === -1) {
      console.error("Роль не найдена в списке");
      isSpinning.value = false;
      return;
    }

    const fullRotations =
      MIN_ROTATIONS + Math.random() * (MAX_ROTATIONS - MIN_ROTATIONS);

    const totalItemsToMove = fullRotations * rolesCards.length + targetIndex;
    const finalPosition = totalItemsToMove * ITEM_TOTAL_WIDTH;

    const startPosition = translateX.value || 0;
    const startTime = Date.now();

    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / DURATION, 1);

      translateX.value =
        startPosition + (finalPosition - startPosition) * easeOut(progress);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        translateX.value = finalPosition;
        selectedRole.value = roleToUse;
        isSpinning.value = false;
      }
    };

    animate();
  };

  const carouselStyle = computed(() => ({
    transform: `translateX(${-translateX.value}px)`,
    willChange: isSpinning.value ? "transform" : "auto",
    width: "max-content",
    position: "relative",
    left: "50%",
    marginLeft: `-${ITEM_TOTAL_WIDTH / 2}px`,
  }));

  const cardStyle = computed(() => ({
    width: `${ITEM_TOTAL_WIDTH - ITEM_GAP}px`,
    marginRight: `${ITEM_GAP}px`,
  }));

  watch(
    () => role,
    (newRole) => {
      if (newRole && !isSpinning.value) {
        spinRoulette(newRole);
      }
    }
  );

  return {
    isSpinning,
    selectedRole,
    extendedRoles,
    carouselStyle,
    cardStyle,
    spinRoulette,
  };
}
