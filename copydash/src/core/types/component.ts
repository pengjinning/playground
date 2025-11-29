/**
 * Component Types - Core types for recognized UI components
 * Based on data-model.md and plan.md specifications
 */

/**
 * Supported component types that can be recognized and generated
 */
export type ComponentType =
  | 'table'
  | 'form'
  | 'button'
  | 'modal'
  | 'card'
  | 'tabs'
  | 'menu'
  | 'breadcrumb'
  | 'pagination'
  | 'input'
  | 'select'
  | 'checkbox'
  | 'radio'
  | 'switch'
  | 'datepicker'
  | 'upload'
  | 'tree'
  | 'transfer'
  | 'unknown';

/**
 * Configuration for a table column
 */
export interface TableColumnConfig {
  key: string;
  title: string;
  dataIndex: string;
  width?: number | string;
  fixed?: 'left' | 'right';
  sorter?: boolean;
  ellipsis?: boolean;
  render?: string; // Template for custom render function
}

/**
 * Configuration for table component
 */
export interface TableConfig {
  columns: TableColumnConfig[];
  pagination?: {
    pageSize: number;
    showSizeChanger?: boolean;
    showTotal?: boolean;
  };
  rowKey?: string;
  bordered?: boolean;
  actions?: Array<{
    key: string;
    label: string;
    type: 'link' | 'button';
    danger?: boolean;
  }>;
}

/**
 * Configuration for a form field
 */
export interface FormFieldConfig {
  name: string;
  label: string;
  type: 'input' | 'select' | 'checkbox' | 'radio' | 'switch' | 'datepicker' | 'textarea' | 'upload' | 'number';
  required?: boolean;
  placeholder?: string;
  rules?: Array<{
    type: string;
    message: string;
  }>;
  options?: Array<{
    label: string;
    value: string | number;
  }>;
  span?: number; // Grid span for layout
}

/**
 * Configuration for form component
 */
export interface FormConfig {
  fields: FormFieldConfig[];
  layout?: 'horizontal' | 'vertical' | 'inline';
  labelCol?: number;
  wrapperCol?: number;
  submitText?: string;
  cancelText?: string;
}

/**
 * Configuration for button component
 */
export interface ButtonConfig {
  text: string;
  type?: 'primary' | 'default' | 'dashed' | 'link' | 'text';
  icon?: string;
  danger?: boolean;
  onClick?: string; // Handler name
}

/**
 * Union type for all component configurations
 */
export type ComponentConfig = TableConfig | FormConfig | ButtonConfig | Record<string, unknown>;

/**
 * Bounding box for component position
 */
export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Recognized component from page analysis
 */
export interface RecognizedComponent {
  id: string;
  type: ComponentType;
  name: string;
  config: ComponentConfig;
  boundingBox: BoundingBox;
  cssClasses: string[];
  sourceSelector: string;
  confidence: number; // 0-1, how confident we are in the recognition
  children?: RecognizedComponent[];
}

/**
 * CSS class patterns for component detection
 * Maps CSS class prefixes to component types
 */
export const COMPONENT_CLASS_PATTERNS: Record<string, ComponentType> = {
  // Ant Design
  'ant-table': 'table',
  'ant-form': 'form',
  'ant-btn': 'button',
  'ant-modal': 'modal',
  'ant-card': 'card',
  'ant-tabs': 'tabs',
  'ant-menu': 'menu',
  'ant-breadcrumb': 'breadcrumb',
  'ant-pagination': 'pagination',
  'ant-input': 'input',
  'ant-select': 'select',
  'ant-checkbox': 'checkbox',
  'ant-radio': 'radio',
  'ant-switch': 'switch',
  'ant-picker': 'datepicker',
  'ant-upload': 'upload',
  'ant-tree': 'tree',
  'ant-transfer': 'transfer',
  
  // Element Plus (Vue)
  'el-table': 'table',
  'el-form': 'form',
  'el-button': 'button',
  'el-dialog': 'modal',
  'el-card': 'card',
  'el-tabs': 'tabs',
  'el-menu': 'menu',
  'el-breadcrumb': 'breadcrumb',
  'el-pagination': 'pagination',
  'el-input': 'input',
  'el-select': 'select',
  'el-checkbox': 'checkbox',
  'el-radio': 'radio',
  'el-switch': 'switch',
  'el-date-picker': 'datepicker',
  'el-upload': 'upload',
  'el-tree': 'tree',
  'el-transfer': 'transfer',
  
  // ArcoDesign
  'arco-table': 'table',
  'arco-form': 'form',
  'arco-btn': 'button',
  'arco-modal': 'modal',
  'arco-card': 'card',
  'arco-tabs': 'tabs',
  'arco-menu': 'menu',
};
