import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logSocietalStockObservation {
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
    dataSource: {
      displayName: 'DataSource';
      multiplicity: false;
      nullable: true;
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
    flowRate: {
      displayName: 'FlowRate';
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
    observationId: {
      displayName: 'ObservationId';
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
    stockValue: {
      displayName: 'StockValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stockVariableName: {
      displayName: 'StockVariableName';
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
   * Records a new societal stock observation with value, flow rate, and data provenance.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flowRate: ActionParam.PrimitiveType<'double'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly observationId: ActionParam.PrimitiveType<'string'>;

    readonly observedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly stockValue: ActionParam.PrimitiveType<'double'>;

    readonly stockVariableName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a new societal stock observation with value, flow rate, and data provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logSocietalStockObservation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logSocietalStockObservation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a new societal stock observation with value, flow rate, and data provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [dataSource]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"double">} flowRate
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} observationId
 * @param {ActionParam.PrimitiveType<"timestamp">} [observedAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} stockValue
 * @param {ActionParam.PrimitiveType<"string">} stockVariableName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logSocietalStockObservation extends ActionDefinition<logSocietalStockObservation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logSocietalStockObservation';
    description: 'Records a new societal stock observation with value, flow rate, and data provenance.';
    displayName: 'Log Societal Stock Observation';
    modifiedEntities: {
      SocietalStockObservation: {
        created: true;
        modified: false;
      };
    };
    parameters: logSocietalStockObservation.ParamsDefinition;
    rid: 'ri.action.log-societal-stock-observation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-societal-stock-observation';

    signatures: logSocietalStockObservation.Signatures;
  };
  apiName: 'logSocietalStockObservation';
  type: 'action';
  unsanitizedApiName: 'log-societal-stock-observation';
  osdkMetadata: typeof $osdkMetadata;
}

export const logSocietalStockObservation: logSocietalStockObservation = {
  apiName: 'logSocietalStockObservation',
  type: 'action',
  unsanitizedApiName: 'log-societal-stock-observation',
  osdkMetadata: $osdkMetadata,
};
