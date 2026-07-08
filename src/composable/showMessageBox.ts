import { h, render } from 'vue';
import MessageBox from '@/components/MessageBox/MessageBox.vue';

const showMessageBox = (params: Omit<InstanceType<typeof MessageBox>['$props'], 'resolve' | 'remove'>): Promise<'cancel' | 'confirm'> => new Promise((resolve) => {
  const {
    title,
    content,
    confirmButtonText = '確定',
    cancelButtonText = '取消',
    cancelButtonVisible = true,
  } = params;

  const container = document.createElement('div');

  document.body.appendChild(container);

  const remove = () => {
    render(null, container);
    container.remove();
  };

  const vnode = h(MessageBox, {
    title,
    content,
    confirmButtonText,
    cancelButtonText,
    cancelButtonVisible,
    resolve,
    remove,
  });

  render(vnode, container);
});

export default showMessageBox;
