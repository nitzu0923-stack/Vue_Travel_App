import {
  shallowRef, ref,
  type Component,
  watch,
} from 'vue';

interface BaseModalConfig {
  confirmText?: string;
  showConfirm?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  title?: string;
}
const modalStack = ref<{
  id: number;
  component: Component;
  props: Record<string, any>;
  config: BaseModalConfig;
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
}[]>([]);
const modalComponent = shallowRef<Component | null>();
const modalProps = ref<Record<string, any> | null>();

watch(modalStack, (value) => {
  if (value.length > 0) {
    document.body.classList.add('overflow-hidden');
  } else {
    document.body.classList.remove('overflow-hidden');
  }
}, { deep: true });

export type ComponentProps<C extends Component> =
  C extends new (...args: any) => { $props: infer P }
    ? NonNullable<P>
    : Record<string, any>;

function useModal () {
  // 開啟彈窗的方法
  const open = <T extends Component> (
    component: T,
    props?: ComponentProps<T>,
    config: BaseModalConfig = {},
  ) => new Promise<{ type: 'confirm' | 'close'; data?: any }>((resolve, reject) => {
      const id = Date.now();
      const BaseModalConfig = {
        confirmText: '確定',
        showConfirm: true,
        size: 'md',
        title: '',
      } as BaseModalConfig;

      modalStack.value.push({
        id,
        component,
        props: props || {},
        config: { ...BaseModalConfig, ...config },
        resolve,
        reject,
      });
    });

  const confirm = (id: number, data?: any) => {
    const index = modalStack.value.findIndex((modal) => modal.id === id);

    if (index !== -1) {
      const [modal] = modalStack.value.splice(index, 1);

      modal!.resolve({ type: 'confirm', data });
    }
  };

  const close = (id: number) => {
    const index = modalStack.value.findIndex((modal) => modal.id === id);

    if (index !== -1) {
      const [modal] = modalStack.value.splice(index, 1);
      modal!.resolve({ type: 'close' });
    }
  };

  const clearAll = () => {
    modalStack.value.forEach((modal) => {
      modal.resolve({ type: 'route-change' });
    });
    modalStack.value = [];
  };

  return {
    modalStack,
    modalComponent,
    modalProps,
    open,
    confirm,
    close,
    clearAll,
  };
}

export default useModal;
