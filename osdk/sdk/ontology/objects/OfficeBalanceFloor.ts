import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { GovernorCheckResult } from './GovernorCheckResult.js';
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

export namespace OfficeBalanceFloor {
  export type PropertyKeys =
    | 'checkResultId'
    | 'createdAt'
    | 'currencyCode'
    | 'egressPermitted'
    | 'executionMode'
    | 'floorId'
    | 'governanceStatus'
    | 'minimumAmountLyd'
    | 'sourceAuthority'
    | 'sourceUrl'
    | 'updatedAt'
    | 'validationDigest'
    | 'verifiedAt';

  export interface Links {
    readonly governorCheck: $SingleLinkAccessor<GovernorCheckResult>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CheckResultId'
     */
    readonly checkResultId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CurrencyCode'
     */
    readonly currencyCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FloorId'
     */
    readonly floorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MinimumAmountLyd'
     */
    readonly minimumAmountLyd: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceAuthority'
     */
    readonly sourceAuthority: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceUrl'
     */
    readonly sourceUrl: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VerifiedAt'
     */
    readonly verifiedAt: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<OfficeBalanceFloor, OfficeBalanceFloor.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OfficeBalanceFloor.Props = keyof OfficeBalanceFloor.Props,
  > = $Osdk.Instance<OfficeBalanceFloor, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof OfficeBalanceFloor.Props = keyof OfficeBalanceFloor.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface OfficeBalanceFloor extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'OfficeBalanceFloor';
  primaryKeyApiName: 'floorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: OfficeBalanceFloor.ObjectSet;
    props: OfficeBalanceFloor.Props;
    linksType: OfficeBalanceFloor.Links;
    strictProps: OfficeBalanceFloor.StrictProps;
    requiredProps: 'floorId';
    apiName: 'OfficeBalanceFloor';
    description: 'A documented minimum bank-account-balance requirement for a foreign company representative office, maintained by the Ministry of Economy and Trade.';
    displayName: 'Office Balance Floor';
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
      governorCheck: $ObjectMetadata.Link<GovernorCheckResult, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'floorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CheckResultId'
       */
      checkResultId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CurrencyCode'
       */
      currencyCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FloorId'
       */
      floorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MinimumAmountLyd'
       */
      minimumAmountLyd: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceAuthority'
       */
      sourceAuthority: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceUrl'
       */
      sourceUrl: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VerifiedAt'
       */
      verifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.OfficeBalanceFloor';
    status: 'ACTIVE';
    titleProperty: 'floorId';
    type: 'object';
    visibility: undefined;
  };
}

export const OfficeBalanceFloor = {
  type: 'object',
  apiName: 'OfficeBalanceFloor',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'floorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.OfficeBalanceFloor',
  },
} satisfies OfficeBalanceFloor & { internalDoNotUseMetadata: { rid: string } } as OfficeBalanceFloor;
