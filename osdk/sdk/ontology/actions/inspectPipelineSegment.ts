import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace inspectPipelineSegment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastInspection: {
      displayName: 'LastInspection';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maxPressure: {
      displayName: 'MaxPressure';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    segmentId: {
      displayName: 'SegmentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    segmentLength: {
      displayName: 'SegmentLength';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records a physical inspection of a pipeline segment and updates operational status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastInspection?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maxPressure: ActionParam.PrimitiveType<'double'>;

    readonly segmentId: ActionParam.PrimitiveType<'string'>;

    readonly segmentLength: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a physical inspection of a pipeline segment and updates operational status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: inspectPipelineSegment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<inspectPipelineSegment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a physical inspection of a pipeline segment and updates operational status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastInspection]
 * @param {ActionParam.PrimitiveType<"double">} maxPressure
 * @param {ActionParam.PrimitiveType<"string">} segmentId
 * @param {ActionParam.PrimitiveType<"double">} segmentLength
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface inspectPipelineSegment extends ActionDefinition<inspectPipelineSegment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'inspectPipelineSegment';
    description: 'Records a physical inspection of a pipeline segment and updates operational status.';
    displayName: 'Inspect Pipeline Segment';
    modifiedEntities: {
      PipelineSegment: {
        created: true;
        modified: false;
      };
    };
    parameters: inspectPipelineSegment.ParamsDefinition;
    rid: 'ri.action.inspect-pipeline-segment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'inspect-pipeline-segment';

    signatures: inspectPipelineSegment.Signatures;
  };
  apiName: 'inspectPipelineSegment';
  type: 'action';
  unsanitizedApiName: 'inspect-pipeline-segment';
  osdkMetadata: typeof $osdkMetadata;
}

export const inspectPipelineSegment: inspectPipelineSegment = {
  apiName: 'inspectPipelineSegment',
  type: 'action',
  unsanitizedApiName: 'inspect-pipeline-segment',
  osdkMetadata: $osdkMetadata,
};
