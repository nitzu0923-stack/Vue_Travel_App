import type { Component } from 'vue';
import BaseInput from '@/components/common/BaseInput.vue';
import BaseSelect from '@/components/common/BaseSelect.vue';
import BaseInputNumber from '@/components/common/BaseInputNumber.vue';
import BaseUpload from '@/components/common/BaseUpload.vue';
import BaseDetail from '@/components/common/BaseDetail.vue';
import BaseButton from '@/components/common/BaseButton.vue';
import BaseCheckbox from '@/components/common/BaseCheckbox.vue';
import BaseDynamicList from '@/components/BaseDynamicList.vue';
import BaseDateRange from '@/components/common/BaseDateRange.vue';

export interface SchemaItem<T> {
  key: keyof T;
  label?: string;
  component: Component;
  props?: Record<string, any>;
  events?: {
    input?: (value: any) => void;
    change?: (value: any) => void;
    blur?: (value: any) => void;
    focus?: (value: any) => void;
    clear?: () => void;
    click?: () => void;
  }
}

type BaseSchema<T> = {
  key: keyof T;
  label: string;
};

export type InputSchema<T> = BaseSchema<T> & {
  component: typeof BaseInput;
  props?: InstanceType<typeof BaseInput>['$props'];
};

export type InputNumberSchema<T> = BaseSchema<T> & {
  component: typeof BaseInputNumber;
  props?: InstanceType<typeof BaseInputNumber>['$props'];
};

export type SelectSchema<T> = BaseSchema<T> & {
  component: typeof BaseSelect;
  props?: InstanceType<typeof BaseSelect>['$props'];
};

export type UploadSchema<T> = BaseSchema<T> & {
  component: typeof BaseUpload;
  props?: InstanceType<typeof BaseUpload>['$props'];
};

export type DetailSchema<T> = BaseSchema<T> & {
  component: typeof BaseDetail;
  props?: InstanceType<typeof BaseDetail>['$props'];
};

export type ButtonTextSchema<T> = BaseSchema<T> & {
  component: typeof BaseButton;
  props?: InstanceType<typeof BaseButton>['$props'];
};

export type CheckboxSchema<T> = BaseSchema<T> & {
  component: typeof BaseCheckbox;
  props?: InstanceType<typeof BaseCheckbox>['$props'];
};

export type DateRangeSchema<T> = BaseSchema<T> & {
  component: typeof BaseDateRange;
  props?: InstanceType<typeof BaseDateRange>['$props'];
};

export type Simplify<T> = { [Key in keyof T]: T[Key] } & {};

export type GetArrayItem<T> = Simplify<Extract<NonNullable<T[keyof T]>, any[]>[number]>;

export type DynamicListSchema<T> = BaseSchema<T> & {
  component: typeof BaseDynamicList;
  props?: {
    subSchema: SchemaItem<GetArrayItem<T>>[];
    defaultItem: any;
  };
};

export type Schema<T> =
  | InputSchema<T>
  | InputNumberSchema<T>
  | SelectSchema<T>
  | UploadSchema<T>
  | DetailSchema<T>
  | ButtonTextSchema<T>
  | CheckboxSchema<T>
  | DynamicListSchema<T>;
