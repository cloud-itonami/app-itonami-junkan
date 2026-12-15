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

export namespace RegimeShiftEvent {
  export type PropertyKeys =
    | 'createdAt'
    | 'currentState'
    | 'detectedAt'
    | 'egressPermitted'
    | 'eventId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isTransitioning'
    | 'previousState'
    | 'triggerDescription'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly affectedFindings: CausalLoopFinding.ObjectSet;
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
     *   display name: 'CurrentState'
     */
    readonly currentState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DetectedAt'
     */
    readonly detectedAt: $PropType['timestamp'] | undefined;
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
    readonly eventId: $PropType['string'];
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
     *   display name: 'IsTransitioning'
     */
    readonly isTransitioning: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreviousState'
     */
    readonly previousState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriggerDescription'
     */
    readonly triggerDescription: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RegimeShiftEvent, RegimeShiftEvent.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegimeShiftEvent.Props = keyof RegimeShiftEvent.Props,
  > = $Osdk.Instance<RegimeShiftEvent, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RegimeShiftEvent.Props = keyof RegimeShiftEvent.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RegimeShiftEvent extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RegimeShiftEvent';
  primaryKeyApiName: 'eventId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RegimeShiftEvent.ObjectSet;
    props: RegimeShiftEvent.Props;
    linksType: RegimeShiftEvent.Links;
    strictProps: RegimeShiftEvent.StrictProps;
    requiredProps: 'eventId';
    apiName: 'RegimeShiftEvent';
    description: 'A detected event indicating a transition in a societal feedback-loop regime, such as a shift from vicious to virtuous cycling.';
    displayName: '体制転換イベント';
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
      affectedFindings: $ObjectMetadata.Link<CausalLoopFinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'eventId';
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
       *   display name: 'CurrentState'
       */
      currentState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DetectedAt'
       */
      detectedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
      eventId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsTransitioning'
       */
      isTransitioning: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreviousState'
       */
      previousState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriggerDescription'
       */
      triggerDescription: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RegimeShiftEvent';
    status: 'ACTIVE';
    titleProperty: 'eventId';
    type: 'object';
    visibility: undefined;
  };
}

export const RegimeShiftEvent = {
  type: 'object',
  apiName: 'RegimeShiftEvent',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'eventId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RegimeShiftEvent',
  },
} satisfies RegimeShiftEvent & { internalDoNotUseMetadata: { rid: string } } as RegimeShiftEvent;
