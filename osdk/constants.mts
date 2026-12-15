export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-4950" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-495-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pipelinetransportisic4950" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic4950" as const;
export const ONTOLOGY_DISPLAY_NAME = "Pipeline Transport Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 4950 pipeline-transport operations covering batch intake, per-jurisdiction integrity assessment, pressurized-line dispatch, and delivery settlement for community pipeline opera" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/pipeline-transport-isic-4950-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BatchIntake": "entityId",
  "IntegrityAssessment": "entityId",
  "DispatchBatch": "entityId",
  "DeliverySettlement": "entityId",
  "PipelineSegment": "entityId",
  "CustodyLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-batch-intake": {
    "objectType": "BatchIntake",
    "primaryKey": "entityId"
  },
  "run-integrity-assessment": {
    "objectType": "IntegrityAssessment",
    "primaryKey": "entityId"
  },
  "dispatch-pressurized-batch": {
    "objectType": "DispatchBatch",
    "primaryKey": "entityId"
  },
  "settle-delivery": {
    "objectType": "DeliverySettlement",
    "primaryKey": "entityId"
  },
  "record-custody-transfer": {
    "objectType": "CustodyLedgerEntry",
    "primaryKey": "entityId"
  },
  "inspect-pipeline-segment": {
    "objectType": "PipelineSegment",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
