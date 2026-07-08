<script setup lang="ts">
import { ref, shallowRef } from 'vue';
import BaseButton from '@/components/common/BaseButton.vue';
import useModal from '@/composable/useModal';

const { modalStack, close, confirm } = useModal();
const componentRefs = shallowRef<Record<number, any>>({});
const modalDataMap = ref<Record<number, any>>({});

const setComponentRef = (el: any, id: number) => {
  if (el) {
    componentRefs.value[id] = el;
  }
};

function handleConfirm (id: number) {
  confirm(id, modalDataMap.value[id]);
}

</script>

<template>
  <Teleport to="body">
    <TransitionGroup name="modal" appear>
      <div
        v-for="(modal, index) in modalStack"
        :key="modal.id"
        class="
          fixed left-0 top-0
          flex items-center justify-center
          w-full h-full
          p-[16px]
          z-modal
        "
      >
        <div
          class="
            absolute
            w-full h-full
          "
          :class="index === modalStack.length - 1 ? 'bg-black/30' : 'bg-transparent'"
        />

        <div
          class="
            modalArea
            relative
            flex flex-col gap-[16px]
            p-[16px]
            bg-white
            border-1 border-black
            rounded-[16px]
          "
          :class="{
            'w-[350px] h-[80vh]': modal.config.size === 'sm',
            'w-[75vw] md:w-[500px] h-[80vh]': modal.config.size === 'md',
            'w-[85vw] md:w-[768px] h-[80vh]': modal.config.size === 'lg',
            'w-[95vw] h-[80vh]': modal.config.size === 'xl',
          }"
        >
          <div
            class="
              flex flex-row justify-between items-center
              h-[36px]
            "
          >
            <div
              v-if="modal.config.title"
              class="
                text-[24px] font-bold text-center
              "
            >
              {{ modal.config.title }}
            </div>

            <div
              class="
                absolute top-[16px] right-[16px]
                text-[24px] font-[800]
                cursor-pointer
              "
              @click="close(modal.id)"
            >
              ✕
            </div>
          </div>
          <div
            class="
              flex-1
              overflow-y-auto
            "
          >
            <component
              :ref="(el: any) => setComponentRef(el, modal.id)"
              :is="modal.component"
              v-model="modalDataMap[modal.id]"
              v-bind="modal.props"
            />
          </div>
          <div
            class="
              flex flex-row justify-end gap-[12px]
              mt-auto
            "
          >
            <BaseButton
              v-if="modal.config.showConfirm"
              variant="primary"
              @click="handleConfirm(modal.id)"
            >
              {{ modal.config.confirmText }}
            </BaseButton>
          </div>
        </div>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<style scoped>
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.modal-enter-active .modalArea,
.modal-leave-active .modalArea {
  transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.modal-enter-from .modalArea,
.modal-leave-to .modalArea {
  opacity: 0;
  transform: translateY(40px) scale(0.7);
}
</style>
