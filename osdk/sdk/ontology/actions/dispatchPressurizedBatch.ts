import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchPressurizedBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationTerminal: {
      displayName: 'DestinationTerminal';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    dispatchId: {
      displayName: 'DispatchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    dispatchTimestamp: {
      displayName: 'DispatchTimestamp';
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
    isInTransit: {
      displayName: 'IsInTransit';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linePressure: {
      displayName: 'LinePressure';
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
   * Dispatches an assessed batch into the pressurized pipeline line.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationTerminal?: ActionParam.PrimitiveType<'string'> | null;

    readonly dispatchId: ActionParam.PrimitiveType<'string'>;

    readonly dispatchTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isInTransit?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linePressure: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches an assessed batch into the pressurized pipeline line.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchPressurizedBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchPressurizedBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Dispatches an assessed batch into the pressurized pipeline line.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [destinationTerminal]
 * @param {ActionParam.PrimitiveType<"string">} dispatchId
 * @param {ActionParam.PrimitiveType<"timestamp">} dispatchTimestamp
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isInTransit]
 * @param {ActionParam.PrimitiveType<"double">} linePressure
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchPressurizedBatch extends ActionDefinition<dispatchPressurizedBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchPressurizedBatch';
    description: 'Dispatches an assessed batch into the pressurized pipeline line.';
    displayName: 'Dispatch Pressurized Batch';
    modifiedEntities: {
      DispatchBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchPressurizedBatch.ParamsDefinition;
    rid: 'ri.action.dispatch-pressurized-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-pressurized-batch';

    signatures: dispatchPressurizedBatch.Signatures;
  };
  apiName: 'dispatchPressurizedBatch';
  type: 'action';
  unsanitizedApiName: 'dispatch-pressurized-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchPressurizedBatch: dispatchPressurizedBatch = {
  apiName: 'dispatchPressurizedBatch',
  type: 'action',
  unsanitizedApiName: 'dispatch-pressurized-batch',
  osdkMetadata: $osdkMetadata,
};
