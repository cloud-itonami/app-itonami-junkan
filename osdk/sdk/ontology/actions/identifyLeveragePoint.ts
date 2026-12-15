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
    expectedEffectMagnitude: {
      displayName: 'ExpectedEffectMagnitude';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    isDryRun: {
      displayName: 'IsDryRun';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leverageId: {
      displayName: 'LeverageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetLoopId: {
      displayName: 'TargetLoopId';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Identifies and records a Meadows-style leverage-point candidate within an existing causal loop.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expectedEffectMagnitude: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly identifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly interventionDescription: ActionParam.PrimitiveType<'string'>;

    readonly isDryRun?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leverageId: ActionParam.PrimitiveType<'string'>;

    readonly targetLoopId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Identifies and records a Meadows-style leverage-point candidate within an existing causal loop.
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
 * Identifies and records a Meadows-style leverage-point candidate within an existing causal loop.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} expectedEffectMagnitude
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [identifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} interventionDescription
 * @param {ActionParam.PrimitiveType<"boolean">} [isDryRun]
 * @param {ActionParam.PrimitiveType<"string">} leverageId
 * @param {ActionParam.PrimitiveType<"string">} targetLoopId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface identifyLeveragePoint extends ActionDefinition<identifyLeveragePoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'identifyLeveragePoint';
    description: 'Identifies and records a Meadows-style leverage-point candidate within an existing causal loop.';
    displayName: '特定レバレッジポイント';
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
