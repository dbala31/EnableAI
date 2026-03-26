export interface Vertical {
  slug: string;
  name: string;
  description: string;
  useCases: UseCase[];
  dataSources: DataSource[];
}

export interface UseCase {
  title: string;
  description: string;
  dataSources: string[];
  claudeCapability: string;
}

export interface DataSource {
  name: string;
  category: 'database' | 'api' | 'saas' | 'file-system' | 'government';
  icon?: string;
}
