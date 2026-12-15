import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DispatchBatch } from './DispatchBatch.js';
import type { CustodyLedgerEntry } from './CustodyLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace DeliverySettlement {
  export type PropertyKeys =
    | 'createdAt'
    | 'custodyAccountRef'
    | 'deliveredVolume'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReconciled'
    | 'settlementId'
    | 'settlementTimestamp'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly dispatch: $SingleLinkAccessor<DispatchBatch>;
    readonly ledgerEntries: CustodyLedgerEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustodyAccountRef'
     */
    readonly custodyAccountRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeliveredVolume'
     */
    readonly deliveredVolume: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReconciled'
     */
    readonly isReconciled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementId'
     */
    readonly settlementId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SettlementTimestamp'
     */
    readonly settlementTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DeliverySettlement, DeliverySettlement.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliverySettlement.Props = keyof DeliverySettlement.Props,
  > = $Osdk.Instance<DeliverySettlement, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DeliverySettlement.Props = keyof DeliverySettlement.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DeliverySettlement extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DeliverySettlement';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DeliverySettlement.ObjectSet;
    props: DeliverySettlement.Props;
    linksType: DeliverySettlement.Links;
    strictProps: DeliverySettlement.StrictProps;
    requiredProps: 'entityId';
    apiName: 'DeliverySettlement';
    description: 'Settlement record for a completed delivery at the destination terminal.';
    displayName: 'Delivery Settlement';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      dispatch: $ObjectMetadata.Link<DispatchBatch, false>;
      ledgerEntries: $ObjectMetadata.Link<CustodyLedgerEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustodyAccountRef'
       */
      custodyAccountRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeliveredVolume'
       */
      deliveredVolume: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReconciled'
       */
      isReconciled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementId'
       */
      settlementId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SettlementTimestamp'
       */
      settlementTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.DeliverySettlement';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const DeliverySettlement = {
  type: 'object',
  apiName: 'DeliverySettlement',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DeliverySettlement',
  },
} satisfies DeliverySettlement & { internalDoNotUseMetadata: { rid: string } } as DeliverySettlement;
