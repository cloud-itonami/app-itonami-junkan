import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace detectRegimeShift {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    currentState: {
      displayName: 'CurrentState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    detectedAt: {
      displayName: 'DetectedAt';
      multiplicity: false;
      nullable: true;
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
    isTransitioning: {
      displayName: 'IsTransitioning';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    previousState: {
      displayName: 'PreviousState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triggerDescription: {
      displayName: 'TriggerDescription';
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
   * Records a detected regime-shift event when a causal loop transitions between states.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly currentState: ActionParam.PrimitiveType<'string'>;

    readonly detectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isTransitioning?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly previousState: ActionParam.PrimitiveType<'string'>;

    readonly triggerDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a detected regime-shift event when a causal loop transitions between states.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: detectRegimeShift.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<detectRegimeShift.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a detected regime-shift event when a causal loop transitions between states.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} currentState
 * @param {ActionParam.PrimitiveType<"timestamp">} [detectedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} eventId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isTransitioning]
 * @param {ActionParam.PrimitiveType<"string">} previousState
 * @param {ActionParam.PrimitiveType<"string">} triggerDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface detectRegimeShift extends ActionDefinition<detectRegimeShift.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'detectRegimeShift';
    description: 'Records a detected regime-shift event when a causal loop transitions between states.';
    displayName: '検出体制転換';
    modifiedEntities: {
      RegimeShiftEvent: {
        created: true;
        modified: false;
      };
    };
    parameters: detectRegimeShift.ParamsDefinition;
    rid: 'ri.action.detect-regime-shift';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'detect-regime-shift';

    signatures: detectRegimeShift.Signatures;
  };
  apiName: 'detectRegimeShift';
  type: 'action';
  unsanitizedApiName: 'detect-regime-shift';
  osdkMetadata: typeof $osdkMetadata;
}

export const detectRegimeShift: detectRegimeShift = {
  apiName: 'detectRegimeShift',
  type: 'action',
  unsanitizedApiName: 'detect-regime-shift',
  osdkMetadata: $osdkMetadata,
};
