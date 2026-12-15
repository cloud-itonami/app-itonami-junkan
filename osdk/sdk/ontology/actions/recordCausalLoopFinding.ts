import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCausalLoopFinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    eventId: {
      displayName: 'EventId';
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
    findingId: {
      displayName: 'FindingId';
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
    isDisclosedHypothesis: {
      displayName: 'IsDisclosedHypothesis';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    leverageId: {
      displayName: 'LeverageId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    loopState: {
      displayName: 'LoopState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loopType: {
      displayName: 'LoopType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    observedAt: {
      displayName: 'ObservedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    reviewId: {
      displayName: 'ReviewId';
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
  };

  /**
   * Appends a new causal-loop finding to the junkan observation record, classifying loop state and confidence.
   */
  export interface Params {
    readonly confidenceScore: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDisclosedHypothesis?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly leverageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly loopState: ActionParam.PrimitiveType<'string'>;

    readonly loopType: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly reviewId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new causal-loop finding to the junkan observation record, classifying loop state and confidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCausalLoopFinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCausalLoopFinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new causal-loop finding to the junkan observation record, classifying loop state and confidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidenceScore
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [eventId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} findingId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDisclosedHypothesis]
 * @param {ActionParam.PrimitiveType<"string">} [leverageId]
 * @param {ActionParam.PrimitiveType<"string">} loopState
 * @param {ActionParam.PrimitiveType<"string">} loopType
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} [reviewId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordCausalLoopFinding extends ActionDefinition<recordCausalLoopFinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCausalLoopFinding';
    description: 'Appends a new causal-loop finding to the junkan observation record, classifying loop state and confidence.';
    displayName: '記録因果ループ発見';
    modifiedEntities: {
      CausalLoopFinding: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCausalLoopFinding.ParamsDefinition;
    rid: 'ri.action.record-causal-loop-finding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-causal-loop-finding';

    signatures: recordCausalLoopFinding.Signatures;
  };
  apiName: 'recordCausalLoopFinding';
  type: 'action';
  unsanitizedApiName: 'record-causal-loop-finding';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCausalLoopFinding: recordCausalLoopFinding = {
  apiName: 'recordCausalLoopFinding',
  type: 'action',
  unsanitizedApiName: 'record-causal-loop-finding',
  osdkMetadata: $osdkMetadata,
};
