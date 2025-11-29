/**
 * Table Analyzer - Extract table structure and configuration
 */

import type { RecognizedComponent, TableConfig, TableColumnConfig } from '@core/types/component';
import { getVisibleText } from '@core/utils/dom-utils';

/**
 * Table selectors for different frameworks
 */
const TABLE_SELECTORS = {
  container: ['.ant-table', '.el-table', '.arco-table', 'table'],
  header: ['.ant-table-thead', '.el-table__header', '.arco-table-header', 'thead'],
  headerCell: ['.ant-table-cell', '.el-table__cell', '.arco-table-th', 'th'],
  body: ['.ant-table-tbody', '.el-table__body', '.arco-table-body', 'tbody'],
  row: ['.ant-table-row', '.el-table__row', '.arco-table-tr', 'tr'],
  cell: ['.ant-table-cell', '.el-table__cell', '.arco-table-td', 'td'],
  pagination: ['.ant-pagination', '.el-pagination', '.arco-pagination'],
  actions: ['.ant-table-cell .ant-btn', '.el-table__cell .el-button', '.arco-table-td .arco-btn'],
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
 * Extract column configuration from header
 */
function extractColumns(tableElement: Element): TableColumnConfig[] {
  const columns: TableColumnConfig[] = [];
  
  // Find header cells
  const headerCells = findElements(tableElement, TABLE_SELECTORS.headerCell);
  
  headerCells.forEach((cell, index) => {
    // Skip checkbox/selection columns
    if (cell.querySelector('.ant-checkbox, .el-checkbox, .arco-checkbox')) {
      return;
    }
    
    // Skip expand columns
    if (cell.querySelector('.ant-table-row-expand-icon, .el-table__expand-icon')) {
      return;
    }
    
    const title = getVisibleText(cell);
    if (!title || title === '操作' || title === 'Actions') {
      // This might be an action column
      if (title === '操作' || title === 'Actions') {
        columns.push({
          key: `action_${index}`,
          title,
          dataIndex: 'actions',
          render: 'actions',
        });
      }
      return;
    }
    
    // Get column key from data attribute or generate one
    const dataIndex = 
      cell.getAttribute('data-key') || 
      cell.getAttribute('data-field') ||
      generateDataIndex(title);
    
    // Check for sorter
    const hasSorter = cell.querySelector('.ant-table-column-sorter, .el-table__sort, .arco-table-sorter') !== null;
    
    // Check for fixed
    const isFixed = cell.classList.contains('ant-table-cell-fix-left') || 
                   cell.classList.contains('ant-table-cell-fix-right') ||
                   cell.classList.contains('el-table-fixed-column');
    
    // Get width if specified
    const style = window.getComputedStyle(cell);
    const width = style.width !== 'auto' ? parseInt(style.width) : undefined;
    
    columns.push({
      key: dataIndex,
      title,
      dataIndex,
      width,
      sorter: hasSorter,
      fixed: isFixed ? (cell.classList.contains('ant-table-cell-fix-left') ? 'left' : 'right') : undefined,
      ellipsis: cell.classList.contains('ant-table-cell-ellipsis'),
    });
  });
  
  return columns;
}

/**
 * Generate data index from title (Chinese or English)
 */
function generateDataIndex(title: string): string {
  // Simple mapping for common Chinese column names
  const commonMappings: Record<string, string> = {
    '序号': 'index',
    '编号': 'id',
    'ID': 'id',
    '名称': 'name',
    '标题': 'title',
    '描述': 'description',
    '创建时间': 'createdAt',
    '更新时间': 'updatedAt',
    '状态': 'status',
    '操作': 'actions',
    '类型': 'type',
    '金额': 'amount',
    '数量': 'quantity',
    '用户': 'user',
    '姓名': 'name',
    '邮箱': 'email',
    '手机': 'phone',
    '电话': 'phone',
    '地址': 'address',
  };
  
  if (commonMappings[title]) {
    return commonMappings[title];
  }
  
  // Convert to camelCase for English
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .split(/\s+/)
    .map((word, index) => 
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1)
    )
    .join('') || `column_${Date.now()}`;
}

/**
 * Extract pagination configuration
 */
function extractPagination(tableContainer: Element): TableConfig['pagination'] | undefined {
  // Find pagination element
  const pagination = findElement(tableContainer, TABLE_SELECTORS.pagination);
  
  if (!pagination) {
    return undefined;
  }
  
  // Try to detect page size
  const pageSizeSelect = pagination.querySelector('.ant-pagination-options-size-changer, .el-pagination__sizes');
  const pageSizeText = pageSizeSelect?.textContent;
  const pageSize = pageSizeText ? parseInt(pageSizeText) || 10 : 10;
  
  // Check for size changer
  const showSizeChanger = pagination.querySelector('.ant-pagination-options, .el-pagination__sizes') !== null;
  
  // Check for total display
  const showTotal = pagination.querySelector('.ant-pagination-total-text, .el-pagination__total') !== null;
  
  return {
    pageSize,
    showSizeChanger,
    showTotal,
  };
}

/**
 * Extract action buttons from table
 */
function extractActions(tableElement: Element): TableConfig['actions'] {
  const actions: TableConfig['actions'] = [];
  
  // Find action buttons in the first row
  const firstRow = findElement(tableElement, TABLE_SELECTORS.row);
  if (!firstRow) return actions;
  
  const buttons = firstRow.querySelectorAll('.ant-btn, .el-button, .arco-btn, button, a[class*="link"]');
  
  buttons.forEach((button, index) => {
    const text = getVisibleText(button);
    if (!text) return;
    
    const isDanger = button.classList.contains('ant-btn-dangerous') ||
                    button.classList.contains('el-button--danger') ||
                    button.classList.contains('arco-btn-status-danger');
    
    const isLink = button.tagName.toLowerCase() === 'a' ||
                  button.classList.contains('ant-btn-link') ||
                  button.classList.contains('el-button--text');
    
    actions.push({
      key: `action_${index}`,
      label: text,
      type: isLink ? 'link' : 'button',
      danger: isDanger,
    });
  });
  
  return actions;
}

/**
 * Analyze a table element and extract configuration
 */
export function analyzeTable(element: Element): TableConfig {
  const columns = extractColumns(element);
  const pagination = extractPagination(element.parentElement || element);
  const actions = extractActions(element);
  
  // Check table properties
  const bordered = element.classList.contains('ant-table-bordered') ||
                  element.querySelector('.ant-table-bordered') !== null;
  
  // Try to detect row key
  const firstRow = findElement(element, TABLE_SELECTORS.row);
  const rowKey = firstRow?.getAttribute('data-row-key') || 'id';
  
  return {
    columns,
    pagination,
    rowKey,
    bordered,
    actions: actions && actions.length > 0 ? actions : undefined,
  };
}

/**
 * Enhance a recognized table component with detailed config
 */
export function enhanceTableComponent(component: RecognizedComponent): RecognizedComponent {
  // Find the actual table element
  const tableElement = document.querySelector(component.sourceSelector);
  if (!tableElement) return component;
  
  const config = analyzeTable(tableElement);
  
  return {
    ...component,
    config,
  };
}
