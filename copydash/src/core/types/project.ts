/**
 * Project Types - Types for generated project structure
 * Based on data-model.md specifications
 */

/**
 * Supported target frameworks for code generation
 */
export type TargetFramework = 'react-antd' | 'vue-element' | 'vue-arco';

/**
 * Generated file type
 */
export type FileType = 
  | 'component'      // React/Vue component
  | 'page'           // Page component
  | 'layout'         // Layout component
  | 'config'         // Configuration file
  | 'style'          // CSS/SCSS file
  | 'type'           // TypeScript type definition
  | 'util'           // Utility function
  | 'hook'           // React hook / Vue composable
  | 'route'          // Router configuration
  | 'store'          // State store
  | 'service'        // API service
  | 'asset'          // Static asset
  | 'other';

/**
 * Generated file
 */
export interface ProjectFile {
  id: string;
  projectId: string;
  path: string;           // Relative path in project
  filename: string;
  type: FileType;
  content: string;
  sourcePageId?: string;  // Which analyzed page this file came from
  sourceComponentId?: string;
  createdAt: number;
}

/**
 * Generated project
 */
export interface Project {
  id: string;
  sessionId: string;
  name: string;
  framework: TargetFramework;
  version: string;
  files: ProjectFile[];
  totalFiles: number;
  createdAt: number;
  exportedAt?: number;
}

/**
 * Project generation options
 */
export interface ProjectGenerationOptions {
  sessionId: string;
  name: string;
  framework: TargetFramework;
  includeTypes?: boolean;
  includeTests?: boolean;
  includeReadme?: boolean;
  outputFormat: 'zip' | 'files';
}

/**
 * Project file tree node for display
 */
export interface FileTreeNode {
  key: string;
  title: string;
  isLeaf: boolean;
  children?: FileTreeNode[];
  file?: ProjectFile;
}

/**
 * Project export result
 */
export interface ProjectExportResult {
  success: boolean;
  project?: Project;
  downloadUrl?: string;
  error?: string;
}

/**
 * Template context for code generation
 */
export interface TemplateContext {
  componentName: string;
  componentType: string;
  config: Record<string, unknown>;
  imports: string[];
  props?: Record<string, unknown>;
  hooks?: string[];
  handlers?: Array<{
    name: string;
    body: string;
  }>;
}

/**
 * Code generation result
 */
export interface GeneratedCode {
  filename: string;
  content: string;
  type: FileType;
  path: string;
}
