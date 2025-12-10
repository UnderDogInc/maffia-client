<script setup lang="ts">
import Button from "primevue/button";
import { useToast } from "primevue/useToast";

interface Props {
  shareLink: string;
}

const props = defineProps<Props>();
const toast = useToast();

const copyToClipboard = () => {
  navigator.clipboard.writeText(props.shareLink);
  toast.add({
    severity: "success",
    summary: "Скопировано",
    life: 2000,
  });
};
</script>

<template>
  <div class="mt-6 pt-6 border-t border-gray-700">
    <div class="text-sm text-gray-400 mb-2">Ссылка для приглашения:</div>
    <div class="flex gap-2">
      <input
        :value="shareLink"
        readonly
        class="flex-1 px-3 py-2 bg-gray-800 rounded text-sm"
      />
      <Button icon="pi pi-copy" @click="copyToClipboard" />
    </div>
  </div>
</template>

