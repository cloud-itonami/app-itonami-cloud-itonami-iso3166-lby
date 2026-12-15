import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateGovernorCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicationId: {
      displayName: 'ApplicationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    checkName: {
      displayName: 'CheckName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    checkPriority: {
      displayName: 'CheckPriority';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checkResultId: {
      displayName: 'CheckResultId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    evaluatedAt: {
      displayName: 'EvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    evidenceCitations: {
      displayName: 'EvidenceCitations';
      multiplicity: false;
      nullable: true;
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
    hardViolation: {
      displayName: 'HardViolation';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Runs a single governor check against an application and records the pass/fail result with evidence citations.
   */
  export interface Params {
    readonly applicationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly checkName: ActionParam.PrimitiveType<'string'>;

    readonly checkPriority: ActionParam.PrimitiveType<'integer'>;

    readonly checkResultId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly evaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly evidenceCitations?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hardViolation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly passed: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs a single governor check against an application and records the pass/fail result with evidence citations.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateGovernorCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateGovernorCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Runs a single governor check against an application and records the pass/fail result with evidence citations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [applicationId]
 * @param {ActionParam.PrimitiveType<"string">} checkName
 * @param {ActionParam.PrimitiveType<"integer">} checkPriority
 * @param {ActionParam.PrimitiveType<"string">} checkResultId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [evaluatedAt]
 * @param {ActionParam.PrimitiveType<"string">} [evidenceCitations]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hardViolation]
 * @param {ActionParam.PrimitiveType<"boolean">} passed
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateGovernorCheck extends ActionDefinition<evaluateGovernorCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateGovernorCheck';
    description: 'Runs a single governor check against an application and records the pass/fail result with evidence citations.';
    displayName: 'Evaluate Governor Check';
    modifiedEntities: {
      GovernorCheckResult: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateGovernorCheck.ParamsDefinition;
    rid: 'ri.action.evaluate-governor-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-governor-check';

    signatures: evaluateGovernorCheck.Signatures;
  };
  apiName: 'evaluateGovernorCheck';
  type: 'action';
  unsanitizedApiName: 'evaluate-governor-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateGovernorCheck: evaluateGovernorCheck = {
  apiName: 'evaluateGovernorCheck',
  type: 'action',
  unsanitizedApiName: 'evaluate-governor-check',
  osdkMetadata: $osdkMetadata,
};
