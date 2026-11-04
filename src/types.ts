export type ObjectKey =
  | "opportunity"
  | "contact"
  | "custom_value"
  | "tag"
  | "fact_find"
  | "pipeline"
  | "prefix"
  | "trigger_link"
  | "custom_object"
  | "workflow";

export interface PipelineStage {
  id: string;
  name: string;
  color: string;
  win?: number | null;
  position: number;
}
export interface PipelineMeta {
  id: string;
  name: string;
  status: "live" | "proposed";
  stageCount: number;
  stages: PipelineStage[];
}

export interface Item {
  id: string;
  object: ObjectKey;
  name: string;
  rawName?: string;
  fieldKey?: string;
  mergeTag?: string;
  copyValue?: string;
  type?: string;
  ghlDataType?: string;
  options?: string[];
  redirectTo?: string;
  category: string;
  source: string;
  status: "built" | "recommended" | "live" | "gap";
  note?: string;
  flag?: string;
  icon?: string;
  color?: string | null;
  key?: boolean;
  custom?: boolean;
  oppMergeTag?: string;
  contactRef?: string;
  opportunityRef?: string;
  slide?: number;
  required?: boolean;
  position?: number;
}

export interface Library {
  meta: {
    name: string;
    subtitle: string;
    generatedAt: string;
    source: string;
    counts: Record<string, number>;
    pipelines?: PipelineMeta[];
    palette?: string[];
  };
  objectLabels: Record<string, string>;
  categories: Record<string, Record<string, number>>;
  items: Item[];
}
