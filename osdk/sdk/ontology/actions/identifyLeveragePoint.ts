import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace identifyLeveragePoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    expectedImpactScore: {
      displayName: 'ExpectedImpactScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    findingId: {
      displayName: 'FindingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    identifiedAt: {
      displayName: 'IdentifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    interventionDescription: {
      displayName: 'InterventionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leverageId: {
      displayName: 'LeverageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    leverageTier: {
      displayName: 'LeverageTier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    requiresGovernanceReview: {
      displayName: 'RequiresGovernanceReview';
      multiplicity: false;
      nullable: true;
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
   * Records a Meadows-style leverage-point candidate linked to an existing causal-loop finding.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedImpactScore: ActionParam.PrimitiveType<'double'>;

    readonly findingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly interventionDescription: ActionParam.PrimitiveType<'string'>;

    readonly leverageId: ActionParam.PrimitiveType<'string'>;

    readonly leverageTier: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly requiresGovernanceReview?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a Meadows-style leverage-point candidate linked to an existing causal-loop finding.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: identifyLeveragePoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<identifyLeveragePoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a Meadows-style leverage-point candidate linked to an existing causal-loop finding.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} expectedImpactScore
 * @param {ActionParam.PrimitiveType<"string">} [findingId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} interventionDescription
 * @param {ActionParam.PrimitiveType<"string">} leverageId
 * @param {ActionParam.PrimitiveType<"string">} leverageTier
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresGovernanceReview]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface identifyLeveragePoint extends ActionDefinition<identifyLeveragePoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'identifyLeveragePoint';
    description: 'Records a Meadows-style leverage-point candidate linked to an existing causal-loop finding.';
    displayName: 'Identify Leverage Point';
    modifiedEntities: {
      LeveragePointFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: identifyLeveragePoint.ParamsDefinition;
    rid: 'ri.action.identify-leverage-point';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'identify-leverage-point';

    signatures: identifyLeveragePoint.Signatures;
  };
  apiName: 'identifyLeveragePoint';
  type: 'action';
  unsanitizedApiName: 'identify-leverage-point';
  osdkMetadata: typeof $osdkMetadata;
}

export const identifyLeveragePoint: identifyLeveragePoint = {
  apiName: 'identifyLeveragePoint',
  type: 'action',
  unsanitizedApiName: 'identify-leverage-point',
  osdkMetadata: $osdkMetadata,
};
