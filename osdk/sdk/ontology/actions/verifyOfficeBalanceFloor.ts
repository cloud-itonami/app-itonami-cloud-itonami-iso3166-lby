import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyOfficeBalanceFloor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checkResultId: {
      displayName: 'CheckResultId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currencyCode: {
      displayName: 'CurrencyCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    floorId: {
      displayName: 'FloorId';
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
    minimumAmountLyd: {
      displayName: 'MinimumAmountLyd';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    sourceAuthority: {
      displayName: 'SourceAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sourceUrl: {
      displayName: 'SourceUrl';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Re-verifies the minimum bank-account-balance floor against the authoritative source and updates the verification timestamp.
   */
  export interface Params {
    readonly checkResultId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currencyCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly floorId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly minimumAmountLyd: ActionParam.PrimitiveType<'double'>;

    readonly sourceAuthority: ActionParam.PrimitiveType<'string'>;

    readonly sourceUrl?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies the minimum bank-account-balance floor against the authoritative source and updates the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyOfficeBalanceFloor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyOfficeBalanceFloor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies the minimum bank-account-balance floor against the authoritative source and updates the verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [checkResultId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currencyCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} floorId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} minimumAmountLyd
 * @param {ActionParam.PrimitiveType<"string">} sourceAuthority
 * @param {ActionParam.PrimitiveType<"string">} [sourceUrl]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface verifyOfficeBalanceFloor extends ActionDefinition<verifyOfficeBalanceFloor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyOfficeBalanceFloor';
    description: 'Re-verifies the minimum bank-account-balance floor against the authoritative source and updates the verification timestamp.';
    displayName: 'Verify Office Balance Floor';
    modifiedEntities: {
      OfficeBalanceFloor: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyOfficeBalanceFloor.ParamsDefinition;
    rid: 'ri.action.verify-office-balance-floor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-office-balance-floor';

    signatures: verifyOfficeBalanceFloor.Signatures;
  };
  apiName: 'verifyOfficeBalanceFloor';
  type: 'action';
  unsanitizedApiName: 'verify-office-balance-floor';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyOfficeBalanceFloor: verifyOfficeBalanceFloor = {
  apiName: 'verifyOfficeBalanceFloor',
  type: 'action',
  unsanitizedApiName: 'verify-office-balance-floor',
  osdkMetadata: $osdkMetadata,
};
