/**
 * Form Analyzer - Extract form structure and configuration
 */

import type { RecognizedComponent, FormConfig, FormFieldConfig } from '@core/types/component';
import { getVisibleText, getClassList } from '@core/utils/dom-utils';

/**
 * Form selectors for different frameworks
 */
const FORM_SELECTORS = {
  container: ['.ant-form', '.el-form', '.arco-form', 'form'],
  item: ['.ant-form-item', '.el-form-item', '.arco-form-item'],
  label: ['.ant-form-item-label', '.el-form-item__label', '.arco-form-item-label', 'label'],
  control: ['.ant-form-item-control', '.el-form-item__content', '.arco-form-item-wrapper'],
  required: ['.ant-form-item-required', '.el-form-item__label.is-required', '.arco-form-item-label-required'],
};

/**
 * Input type detection patterns
 */
const INPUT_TYPE_SELECTORS: Record<FormFieldConfig['type'], string[]> = {
  input: ['.ant-input', '.el-input', '.arco-input', 'input[type="text"]', 'input[type="password"]', 'input:not([type])'],
  textarea: ['.ant-input-textarea', '.el-textarea', '.arco-textarea', 'textarea'],
  number: ['.ant-input-number', '.el-input-number', '.arco-input-number', 'input[type="number"]'],
  select: ['.ant-select', '.el-select', '.arco-select', 'select'],
  checkbox: ['.ant-checkbox', '.el-checkbox', '.arco-checkbox', 'input[type="checkbox"]'],
  radio: ['.ant-radio', '.el-radio', '.arco-radio', 'input[type="radio"]'],
  switch: ['.ant-switch', '.el-switch', '.arco-switch'],
  datepicker: ['.ant-picker', '.el-date-picker', '.arco-picker', 'input[type="date"]'],
  upload: ['.ant-upload', '.el-upload', '.arco-upload', 'input[type="file"]'],
};

/**
 * Find element using multiple selectors
 */
function findElement(container: Element, selectors: string[]): Element | null {
  for (const selector of selectors) {
    const element = container.querySelector(selector);
    if (element) return element;
  }
  return null;
}

/**
 * Find all elements using multiple selectors
 */
function findElements(container: Element, selectors: string[]): Element[] {
  for (const selector of selectors) {
    const elements = container.querySelectorAll(selector);
    if (elements.length > 0) return Array.from(elements);
  }
  return [];
}

/**
 * Detect field type from control element
 */
function detectFieldType(controlElement: Element): FormFieldConfig['type'] {
  for (const [type, selectors] of Object.entries(INPUT_TYPE_SELECTORS)) {
    for (const selector of selectors) {
      if (controlElement.querySelector(selector)) {
        return type as FormFieldConfig['type'];
      }
    }
  }
  return 'input';
}

/**
 * Generate field name from label
 */
function generateFieldName(label: string): string {
  // Common Chinese to English mappings
  const commonMappings: Record<string, string> = {
    '用户名': 'username',
    '密码': 'password',
    '确认密码': 'confirmPassword',
    '邮箱': 'email',
    '手机号': 'phone',
    '手机': 'phone',
    '电话': 'phone',
    '姓名': 'name',
    '名称': 'name',
    '标题': 'title',
    '描述': 'description',
    '内容': 'content',
    '地址': 'address',
    '备注': 'remark',
    '状态': 'status',
    '类型': 'type',
    '日期': 'date',
    '时间': 'time',
    '开始时间': 'startTime',
    '结束时间': 'endTime',
    '创建时间': 'createdAt',
    '更新时间': 'updatedAt',
    '金额': 'amount',
    '数量': 'quantity',
    '价格': 'price',
    '排序': 'sort',
    '权限': 'permissions',
    '角色': 'role',
    '部门': 'department',
    '公司': 'company',
    '图片': 'image',
    '头像': 'avatar',
    '附件': 'attachment',
  };
  
  if (commonMappings[label]) {
    return commonMappings[label];
  }
  
  // Convert to camelCase
  return label
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .map((word, index) => 
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('') || `field_${Date.now()}`;
}

/**
 * Extract placeholder from input element
 */
function extractPlaceholder(controlElement: Element): string | undefined {
  const input = controlElement.querySelector('input, textarea, .ant-select-selection-placeholder');
  if (!input) return undefined;
  
  if (input.classList.contains('ant-select-selection-placeholder')) {
    return getVisibleText(input);
  }
  
  return (input as HTMLInputElement).placeholder || undefined;
}

/**
 * Extract select options
 */
function extractSelectOptions(controlElement: Element): FormFieldConfig['options'] {
  // For native select
  const nativeSelect = controlElement.querySelector('select');
  if (nativeSelect) {
    return Array.from(nativeSelect.options).map(opt => ({
      label: opt.text,
      value: opt.value,
    }));
  }
  
  // For Ant Design / Element Plus selects, options are usually in dropdown
  // We can only detect if there are visible options
  return undefined;
}

/**
 * Extract form fields from form element
 */
function extractFields(formElement: Element): FormFieldConfig[] {
  const fields: FormFieldConfig[] = [];
  const formItems = findElements(formElement, FORM_SELECTORS.item);
  
  formItems.forEach((item) => {
    // Get label
    const labelElement = findElement(item, FORM_SELECTORS.label);
    const label = labelElement ? getVisibleText(labelElement).replace(/[：:]/g, '').trim() : '';
    
    if (!label) return; // Skip items without labels
    
    // Get control element
    const controlElement = findElement(item, FORM_SELECTORS.control) || item;
    
    // Detect field type
    const type = detectFieldType(controlElement);
    
    // Check if required
    const required = item.querySelector(FORM_SELECTORS.required.join(', ')) !== null ||
                    labelElement?.classList.contains('ant-form-item-required') ||
                    item.classList.contains('is-required');
    
    // Generate field name
    const name = generateFieldName(label);
    
    // Extract placeholder
    const placeholder = extractPlaceholder(controlElement);
    
    // Extract options for select
    const options = type === 'select' ? extractSelectOptions(controlElement) : undefined;
    
    // Detect grid span (for inline forms)
    let span: number | undefined;
    const colElement = item.closest('.ant-col, .el-col');
    if (colElement) {
      const spanClass = Array.from(colElement.classList).find(c => c.match(/ant-col-\d+|el-col-\d+/));
      if (spanClass) {
        const match = spanClass.match(/\d+/);
        span = match ? parseInt(match[0]) : undefined;
      }
    }
    
    fields.push({
      name,
      label,
      type,
      required,
      placeholder,
      options,
      span,
    });
  });
  
  return fields;
}

/**
 * Detect form layout
 */
function detectLayout(formElement: Element): FormConfig['layout'] {
  const classes = getClassList(formElement);
  
  if (classes.includes('ant-form-inline') || classes.includes('el-form--inline')) {
    return 'inline';
  }
  
  if (classes.includes('ant-form-vertical') || classes.includes('el-form--label-top')) {
    return 'vertical';
  }
  
  return 'horizontal';
}

/**
 * Extract label column width
 */
function extractLabelCol(formElement: Element): number | undefined {
  // Try to find label col setting
  const labelAttr = formElement.getAttribute('labelcol') || 
                   formElement.getAttribute('label-width');
  
  if (labelAttr) {
    const match = labelAttr.match(/\d+/);
    return match ? parseInt(match[0]) : undefined;
  }
  
  // Detect from first form item
  const firstLabel = formElement.querySelector('.ant-form-item-label, .el-form-item__label');
  if (firstLabel) {
    const colElement = firstLabel.closest('.ant-col');
    if (colElement) {
      const spanClass = Array.from(colElement.classList).find(c => c.match(/ant-col-\d+/));
      if (spanClass) {
        const match = spanClass.match(/\d+/);
        return match ? parseInt(match[0]) : undefined;
      }
    }
  }
  
  return undefined;
}

/**
 * Extract submit/cancel button text
 */
function extractButtonTexts(formElement: Element): { submitText?: string; cancelText?: string } {
  const buttons = formElement.querySelectorAll('.ant-btn, .el-button, .arco-btn, button');
  
  let submitText: string | undefined;
  let cancelText: string | undefined;
  
  buttons.forEach(button => {
    const text = getVisibleText(button);
    const isPrimary = button.classList.contains('ant-btn-primary') ||
                     button.classList.contains('el-button--primary') ||
                     button.classList.contains('arco-btn-primary');
    
    if (isPrimary || text.includes('提交') || text.includes('保存') || text.includes('确定')) {
      submitText = text;
    } else if (text.includes('取消') || text.includes('重置')) {
      cancelText = text;
    }
  });
  
  return { submitText, cancelText };
}

/**
 * Analyze a form element and extract configuration
 */
export function analyzeForm(element: Element): FormConfig {
  const fields = extractFields(element);
  const layout = detectLayout(element);
  const labelCol = extractLabelCol(element);
  const { submitText, cancelText } = extractButtonTexts(element);
  
  // Calculate wrapper col based on label col
  const wrapperCol = labelCol ? 24 - labelCol : undefined;
  
  return {
    fields,
    layout,
    labelCol,
    wrapperCol,
    submitText,
    cancelText,
  };
}

/**
 * Enhance a recognized form component with detailed config
 */
export function enhanceFormComponent(component: RecognizedComponent): RecognizedComponent {
  // Find the actual form element
  const formElement = document.querySelector(component.sourceSelector);
  if (!formElement) return component;
  
  const config = analyzeForm(formElement);
  
  return {
    ...component,
    config,
  };
}
