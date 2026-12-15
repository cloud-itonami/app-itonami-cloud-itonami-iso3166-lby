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

export namespace InvestmentPromotionStatute {
  export type PropertyKeys =
    | 'articleNumber'
    | 'checkResultId'
    | 'createdAt'
    | 'egressPermitted'
    | 'enactmentDate'
    | 'exclusionFlag'
    | 'executionMode'
    | 'governanceStatus'
    | 'provisionText'
    | 'statuteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly governorCheck: $SingleLinkAccessor<GovernorCheckResult>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ArticleNumber'
     */
    readonly articleNumber: $PropType['integer'] | undefined;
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
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EnactmentDate'
     */
    readonly enactmentDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExclusionFlag'
     */
    readonly exclusionFlag: $PropType['boolean'] | undefined;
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
     *   display name: 'ProvisionText'
     */
    readonly provisionText: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<InvestmentPromotionStatute, InvestmentPromotionStatute.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvestmentPromotionStatute.Props = keyof InvestmentPromotionStatute.Props,
  > = $Osdk.Instance<InvestmentPromotionStatute, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof InvestmentPromotionStatute.Props = keyof InvestmentPromotionStatute.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface InvestmentPromotionStatute extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'InvestmentPromotionStatute';
  primaryKeyApiName: 'statuteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: InvestmentPromotionStatute.ObjectSet;
    props: InvestmentPromotionStatute.Props;
    linksType: InvestmentPromotionStatute.Links;
    strictProps: InvestmentPromotionStatute.StrictProps;
    requiredProps: 'statuteId';
    apiName: 'InvestmentPromotionStatute';
    description: 'A statutory provision from Law No. 9 of 2010 on Investment Promotion or related national legislation governing foreign market entry into Libya.';
    displayName: 'Investment Promotion Statute';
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
    primaryKeyApiName: 'statuteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ArticleNumber'
       */
      articleNumber: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EnactmentDate'
       */
      enactmentDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExclusionFlag'
       */
      exclusionFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'ProvisionText'
       */
      provisionText: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.InvestmentPromotionStatute';
    status: 'ACTIVE';
    titleProperty: 'statuteId';
    type: 'object';
    visibility: undefined;
  };
}

export const InvestmentPromotionStatute = {
  type: 'object',
  apiName: 'InvestmentPromotionStatute',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'statuteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.InvestmentPromotionStatute',
  },
} satisfies InvestmentPromotionStatute & { internalDoNotUseMetadata: { rid: string } } as InvestmentPromotionStatute;
