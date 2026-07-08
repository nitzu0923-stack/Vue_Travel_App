import {
  h, render, shallowReactive,
} from 'vue';
import Message from '@/components/Message/Message.vue';

const messageInstances: {
  id: number;
  vnode: any;
  container: HTMLDivElement;
  props: {
    text: string;
    type: 'success' | 'error' | 'info' | 'warning';
    top: number;
    onRemove: (id: number) => void;
  };
}[] = [];
const baseTop = 16;
const baseGap = 48;

function resetMessageTop (index: number, targetEl: HTMLElement) {
  const removedHeight = targetEl.offsetHeight;
  const { length } = messageInstances;

  for (let i = index; i < length; i += 1) {
    messageInstances[i]!.props.top -= (removedHeight + baseGap);
    messageInstances[i]!.vnode.component?.exposed?.setTop(messageInstances[i]!.props.top);
  }
}

const handleRemove = (id: number) => {
  const index = messageInstances.findIndex((item) => item.id === id);
  const targetInstance = messageInstances[index]!;

  resetMessageTop(index, targetInstance.vnode.el);
  messageInstances.splice(index, 1);
  render(null, targetInstance.container);
  targetInstance.container.remove();
};

const showMessage = (params: Omit<InstanceType<typeof Message>['$props'], 'id' | 'top' | 'onRemove'>) => {
  const {
    text,
    type,
    duration = 3000,
  } = params;
  const id = Date.now();
  const currentTop = messageInstances.length * baseGap + baseTop;

  const container = document.createElement('div');

  document.body.appendChild(container);

  const propsInstance = shallowReactive({
    id,
    text,
    type,
    top: currentTop,
    duration,
    onRemove: (messageId: number) => {
      handleRemove(messageId);
    },
  });
  const vnode = h(Message, propsInstance);

  render(vnode, container);
  messageInstances.push({
    id,
    vnode,
    container,
    props: propsInstance,
  });
};

export default showMessage;
