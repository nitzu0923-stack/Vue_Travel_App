<script setup lang="ts">
import { onMounted } from 'vue';
import { RouterView } from 'vue-router';
import Modal from '@/components/Modal/Modal.vue';
import useProfileStore from './stores/profile';

const profileStore = useProfileStore();

onMounted(() => {
  profileStore.getProfile();
  profileStore.getPlans();
});

</script>

<template>
  <RouterView name="header" />
  <RouterView />

  <RouterView name="footer" />
  <Modal />
</template>
