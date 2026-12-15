import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace settleDelivery {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    custodyAccountRef: {
      displayName: 'CustodyAccountRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    deliveredVolume: {
      displayName: 'DeliveredVolume';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isReconciled: {
      displayName: 'IsReconciled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    settlementId: {
      displayName: 'SettlementId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    settlementTimestamp: {
      displayName: 'SettlementTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Finalizes delivery settlement at the destination terminal with volume reconciliation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly custodyAccountRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly deliveredVolume: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReconciled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly settlementId: ActionParam.PrimitiveType<'string'>;

    readonly settlementTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes delivery settlement at the destination terminal with volume reconciliation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: settleDelivery.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<settleDelivery.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes delivery settlement at the destination terminal with volume reconciliation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [custodyAccountRef]
 * @param {ActionParam.PrimitiveType<"double">} deliveredVolume
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReconciled]
 * @param {ActionParam.PrimitiveType<"string">} settlementId
 * @param {ActionParam.PrimitiveType<"timestamp">} settlementTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface settleDelivery extends ActionDefinition<settleDelivery.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'settleDelivery';
    description: 'Finalizes delivery settlement at the destination terminal with volume reconciliation.';
    displayName: 'Settle Delivery';
    modifiedEntities: {
      DeliverySettlement: {
        created: true;
        modified: false;
      };
    };
    parameters: settleDelivery.ParamsDefinition;
    rid: 'ri.action.settle-delivery';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'settle-delivery';

    signatures: settleDelivery.Signatures;
  };
  apiName: 'settleDelivery';
  type: 'action';
  unsanitizedApiName: 'settle-delivery';
  osdkMetadata: typeof $osdkMetadata;
}

export const settleDelivery: settleDelivery = {
  apiName: 'settleDelivery',
  type: 'action',
  unsanitizedApiName: 'settle-delivery',
  osdkMetadata: $osdkMetadata,
};
