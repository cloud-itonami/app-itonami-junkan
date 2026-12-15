import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SocietalStockObservation } from './SocietalStockObservation.js';
import type { RegimeShiftEvent } from './RegimeShiftEvent.js';
import type { LeveragePointFinding } from './LeveragePointFinding.js';
import type { SilenJunkanReview } from './SilenJunkanReview.js';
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

export namespace CausalLoopFinding {
  export type PropertyKeys =
    | 'confidenceScore'
    | 'createdAt'
    | 'egressPermitted'
    | 'eventId'
    | 'executionMode'
    | 'findingId'
    | 'governanceStatus'
    | 'isDisclosedHypothesis'
    | 'leverageId'
    | 'loopState'
    | 'loopType'
    | 'observedAt'
    | 'reviewId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewingRecord: $SingleLinkAccessor<SilenJunkanReview>;
    readonly sourceLeveragePoint: $SingleLinkAccessor<LeveragePointFinding>;
    readonly stockObservations: SocietalStockObservation.ObjectSet;
    readonly triggeringEvent: $SingleLinkAccessor<RegimeShiftEvent>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidenceScore'
     */
    readonly confidenceScore: $PropType['double'] | undefined;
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
     *   display name: 'EventId'
     */
    readonly eventId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsDisclosedHypothesis'
     */
    readonly isDisclosedHypothesis: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LeverageId'
     */
    readonly leverageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopState'
     */
    readonly loopState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopType'
     */
    readonly loopType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObservedAt'
     */
    readonly observedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<CausalLoopFinding, CausalLoopFinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CausalLoopFinding.Props = keyof CausalLoopFinding.Props,
  > = $Osdk.Instance<CausalLoopFinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CausalLoopFinding.Props = keyof CausalLoopFinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CausalLoopFinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CausalLoopFinding';
  primaryKeyApiName: 'findingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CausalLoopFinding.ObjectSet;
    props: CausalLoopFinding.Props;
    linksType: CausalLoopFinding.Links;
    strictProps: CausalLoopFinding.StrictProps;
    requiredProps: 'findingId';
    apiName: 'CausalLoopFinding';
    description: 'An append-only structured finding describing a reinforcing or balancing causal loop identified through systems-dynamics analysis.';
    displayName: '因果ループ発見';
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
      reviewingRecord: $ObjectMetadata.Link<SilenJunkanReview, false>;
      sourceLeveragePoint: $ObjectMetadata.Link<LeveragePointFinding, false>;
      stockObservations: $ObjectMetadata.Link<SocietalStockObservation, true>;
      triggeringEvent: $ObjectMetadata.Link<RegimeShiftEvent, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'findingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidenceScore'
       */
      confidenceScore: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EventId'
       */
      eventId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsDisclosedHypothesis'
       */
      isDisclosedHypothesis: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeverageId'
       */
      leverageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopState'
       */
      loopState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopType'
       */
      loopType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObservedAt'
       */
      observedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.CausalLoopFinding';
    status: 'ACTIVE';
    titleProperty: 'findingId';
    type: 'object';
    visibility: undefined;
  };
}

export const CausalLoopFinding = {
  type: 'object',
  apiName: 'CausalLoopFinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'findingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CausalLoopFinding',
  },
} satisfies CausalLoopFinding & { internalDoNotUseMetadata: { rid: string } } as CausalLoopFinding;
