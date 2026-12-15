import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { CausalLoopFinding } from './CausalLoopFinding.js';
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

export namespace LeveragePointFinding {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedEffectMagnitude'
    | 'governanceStatus'
    | 'identifiedAt'
    | 'interventionDescription'
    | 'isDryRun'
    | 'leverageId'
    | 'targetLoopId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly targetedFindings: CausalLoopFinding.ObjectSet;
  }

  export interface Props {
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
     *   display name: 'ExpectedEffectMagnitude'
     */
    readonly expectedEffectMagnitude: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IdentifiedAt'
     */
    readonly identifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'InterventionDescription'
     */
    readonly interventionDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDryRun'
     */
    readonly isDryRun: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeverageId'
     */
    readonly leverageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetLoopId'
     */
    readonly targetLoopId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<LeveragePointFinding, LeveragePointFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeveragePointFinding.Props = keyof LeveragePointFinding.Props,
  > = $Osdk.Instance<LeveragePointFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof LeveragePointFinding.Props = keyof LeveragePointFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface LeveragePointFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'LeveragePointFinding';
  primaryKeyApiName: 'leverageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: LeveragePointFinding.ObjectSet;
    props: LeveragePointFinding.Props;
    linksType: LeveragePointFinding.Links;
    strictProps: LeveragePointFinding.StrictProps;
    requiredProps: 'leverageId';
    apiName: 'LeveragePointFinding';
    description: 'A Meadows-style leverage-point candidate identified within a causal loop, indicating where minimal intervention could yield disproportionate systemic effect.';
    displayName: 'レバレッジポイント発見';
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
      targetedFindings: $ObjectMetadata.Link<CausalLoopFinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'leverageId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExpectedEffectMagnitude'
       */
      expectedEffectMagnitude: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IdentifiedAt'
       */
      identifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'InterventionDescription'
       */
      interventionDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDryRun'
       */
      isDryRun: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeverageId'
       */
      leverageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetLoopId'
       */
      targetLoopId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.LeveragePointFinding';
    status: 'ACTIVE';
    titleProperty: 'leverageId';
    type: 'object';
    visibility: undefined;
  };
}

export const LeveragePointFinding = {
  type: 'object',
  apiName: 'LeveragePointFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'leverageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.LeveragePointFinding',
  },
} satisfies LeveragePointFinding & { internalDoNotUseMetadata: { rid: string } } as LeveragePointFinding;
