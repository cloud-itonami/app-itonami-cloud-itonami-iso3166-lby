import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MarketEntryApplication } from './MarketEntryApplication.js';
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

export namespace CommercialRegistryProcedure {
  export type PropertyKeys =
    | 'applicableEntryType'
    | 'applicationId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastUpdated'
    | 'procedureId'
    | 'procedureName'
    | 'processingDays'
    | 'requiredDocuments'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly application: $SingleLinkAccessor<MarketEntryApplication>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApplicableEntryType'
     */
    readonly applicableEntryType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApplicationId'
     */
    readonly applicationId: $PropType['string'] | undefined;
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
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcedureId'
     */
    readonly procedureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProcedureName'
     */
    readonly procedureName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProcessingDays'
     */
    readonly processingDays: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiredDocuments'
     */
    readonly requiredDocuments: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CommercialRegistryProcedure, CommercialRegistryProcedure.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommercialRegistryProcedure.Props = keyof CommercialRegistryProcedure.Props,
  > = $Osdk.Instance<CommercialRegistryProcedure, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CommercialRegistryProcedure.Props = keyof CommercialRegistryProcedure.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CommercialRegistryProcedure extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CommercialRegistryProcedure';
  primaryKeyApiName: 'procedureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CommercialRegistryProcedure.ObjectSet;
    props: CommercialRegistryProcedure.Props;
    linksType: CommercialRegistryProcedure.Links;
    strictProps: CommercialRegistryProcedure.StrictProps;
    requiredProps: 'procedureId';
    apiName: 'CommercialRegistryProcedure';
    description: "A documented procedure from the Ministry of Economy and Trade's Commercial Registry for company or business registration in Libya.";
    displayName: 'Commercial Registry Procedure';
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
      application: $ObjectMetadata.Link<MarketEntryApplication, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'procedureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApplicableEntryType'
       */
      applicableEntryType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApplicationId'
       */
      applicationId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureId'
       */
      procedureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcedureName'
       */
      procedureName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProcessingDays'
       */
      processingDays: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiredDocuments'
       */
      requiredDocuments: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CommercialRegistryProcedure';
    status: 'ACTIVE';
    titleProperty: 'procedureId';
    type: 'object';
    visibility: undefined;
  };
}

export const CommercialRegistryProcedure = {
  type: 'object',
  apiName: 'CommercialRegistryProcedure',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'procedureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CommercialRegistryProcedure',
  },
} satisfies CommercialRegistryProcedure & { internalDoNotUseMetadata: { rid: string } } as CommercialRegistryProcedure;
