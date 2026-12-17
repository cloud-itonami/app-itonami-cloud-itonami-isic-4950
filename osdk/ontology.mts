import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objBatchIntake = defineObject({
  apiName: "BatchIntake",
  displayName: "Batch Intake Record",
  pluralDisplayName: "Batch Intake Records",
  description: "A single batch of pipeline cargo received at the origin terminal for transport dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchId: str(),
    originTerminal: str(),
    cargoVolume: dbl(),
    intakeTimestamp: ts(),
    isSealed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityAssessment = defineObject({
  apiName: "IntegrityAssessment",
  displayName: "Pipeline Integrity Assessment",
  pluralDisplayName: "Pipeline Integrity Assessments",
  description: "Per-jurisdiction regulatory assessment of pipeline integrity, custody accounting, and bonding-grounding compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assessmentId: str(),
    jurisdictionCode: str(),
    pressureRangeMin: dbl(),
    pressureRangeMax: dbl(),
    assessmentTimestamp: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDispatchBatch = defineObject({
  apiName: "DispatchBatch",
  displayName: "Dispatch Batch",
  pluralDisplayName: "Dispatch Batchs",
  description: "A batch dispatched into the pressurized pipeline line after integrity assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    dispatchId: str(),
    linePressure: dbl(),
    dispatchTimestamp: ts(),
    destinationTerminal: str(),
    isInTransit: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliverySettlement = defineObject({
  apiName: "DeliverySettlement",
  displayName: "Delivery Settlement",
  pluralDisplayName: "Delivery Settlements",
  description: "Settlement record for a completed delivery at the destination terminal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    settlementId: str(),
    deliveredVolume: dbl(),
    settlementTimestamp: ts(),
    custodyAccountRef: str(),
    isReconciled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineSegment = defineObject({
  apiName: "PipelineSegment",
  displayName: "Pipeline Segment",
  pluralDisplayName: "Pipeline Segments",
  description: "A physical segment of the pressurized pipeline line under regulatory jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentId: str(),
    segmentLength: dbl(),
    maxPressure: dbl(),
    lastInspection: ts(),
    isOperational: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCustodyLedgerEntry = defineObject({
  apiName: "CustodyLedgerEntry",
  displayName: "Custody Ledger Entry",
  pluralDisplayName: "Custody Ledger Entrys",
  description: "An immutable audit-ledger entry tracking custody transfer of pipeline cargo.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ledgerEntryId: str(),
    transferTimestamp: ts(),
    volumeTransferred: dbl(),
    operatorId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIntakeAssessment = defineLink({
  apiName: "intakeAssessment",
  one: {
    object: objBatchIntake,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityAssessment,
    metadata: {
      apiName: "intakeBatch",
      displayName: "intakeBatch",
      pluralDisplayName: "intakeBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessmentDispatch = defineLink({
  apiName: "assessmentDispatch",
  one: {
    object: objIntegrityAssessment,
    metadata: {
      apiName: "dispatches",
      displayName: "dispatches",
      pluralDisplayName: "dispatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDispatchBatch,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDispatchSettlement = defineLink({
  apiName: "dispatchSettlement",
  one: {
    object: objDispatchBatch,
    metadata: {
      apiName: "settlements",
      displayName: "settlements",
      pluralDisplayName: "settlements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliverySettlement,
    metadata: {
      apiName: "dispatch",
      displayName: "dispatch",
      pluralDisplayName: "dispatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentAssessment = defineLink({
  apiName: "segmentAssessment",
  one: {
    object: objPipelineSegment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityAssessment,
    metadata: {
      apiName: "segment",
      displayName: "segment",
      pluralDisplayName: "segment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSettlementLedger = defineLink({
  apiName: "settlementLedger",
  one: {
    object: objDeliverySettlement,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCustodyLedgerEntry,
    metadata: {
      apiName: "settlement",
      displayName: "settlement",
      pluralDisplayName: "settlement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterBatchIntake = defineCreateObjectAction({
  objectType: objBatchIntake,
  apiName: "register-batch-intake",
  displayName: "Register Batch Intake",
  description: "Registers a new cargo batch at the origin terminal for pipeline transport.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchId: reqStr(),
    originTerminal: reqStr(),
    cargoVolume: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunIntegrityAssessment = defineCreateObjectAction({
  objectType: objIntegrityAssessment,
  apiName: "run-integrity-assessment",
  displayName: "Run Integrity Assessment",
  description: "Executes a per-jurisdiction pipeline-integrity and custody-accounting assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    pressureRangeMin: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchPressurizedBatch = defineCreateObjectAction({
  objectType: objDispatchBatch,
  apiName: "dispatch-pressurized-batch",
  displayName: "Dispatch Pressurized Batch",
  description: "Dispatches an assessed batch into the pressurized pipeline line.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    dispatchId: reqStr(),
    linePressure: reqDbl(),
    dispatchTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSettleDelivery = defineCreateObjectAction({
  objectType: objDeliverySettlement,
  apiName: "settle-delivery",
  displayName: "Settle Delivery",
  description: "Finalizes delivery settlement at the destination terminal with volume reconciliation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    settlementId: reqStr(),
    deliveredVolume: reqDbl(),
    settlementTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCustodyTransfer = defineCreateObjectAction({
  objectType: objCustodyLedgerEntry,
  apiName: "record-custody-transfer",
  displayName: "Record Custody Transfer",
  description: "Appends an immutable custody-transfer entry to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ledgerEntryId: reqStr(),
    transferTimestamp: reqTs(),
    volumeTransferred: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInspectPipelineSegment = defineCreateObjectAction({
  objectType: objPipelineSegment,
  apiName: "inspect-pipeline-segment",
  displayName: "Inspect Pipeline Segment",
  description: "Records a physical inspection of a pipeline segment and updates operational status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    segmentId: reqStr(),
    segmentLength: reqDbl(),
    maxPressure: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
