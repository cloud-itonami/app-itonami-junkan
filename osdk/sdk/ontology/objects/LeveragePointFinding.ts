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
    | 'canonicalTargetId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedImpactScore'
    | 'findingId'
    | 'governanceStatus'
    | 'identifiedAt'
    | 'interventionDescription'
    | 'leverageId'
    | 'leverageTier'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'requiresGovernanceReview'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly identifyingFinding: $SingleLinkAccessor<CausalLoopFinding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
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
     *   display name: 'ExpectedImpactScore'
     */
    readonly expectedImpactScore: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FindingId'
     */
    readonly findingId: $PropType['string'] | undefined;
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
     *   display name: 'LeverageId'
     */
    readonly leverageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LeverageTier'
     */
    readonly leverageTier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RequiresGovernanceReview'
     */
    readonly requiresGovernanceReview: $PropType['boolean'] | undefined;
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
    description: 'An append-only finding identifying a Meadows-style leverage point candidate within a societal system.';
    displayName: 'Leverage Point Finding';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      identifyingFinding: $ObjectMetadata.Link<CausalLoopFinding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'leverageId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpectedImpactScore'
       */
      expectedImpactScore: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FindingId'
       */
      findingId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LeverageId'
       */
      leverageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LeverageTier'
       */
      leverageTier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RequiresGovernanceReview'
       */
      requiresGovernanceReview: $PropertyDef<'boolean', 'nullable', 'single'>;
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
