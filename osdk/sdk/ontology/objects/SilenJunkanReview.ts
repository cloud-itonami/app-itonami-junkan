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

export namespace SilenJunkanReview {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'findingsReviewedCount'
    | 'governanceAsymmetryNoted'
    | 'governanceStatus'
    | 'reviewedAt'
    | 'reviewId'
    | 'reviewScope'
    | 'signerStatus'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewedFindings: CausalLoopFinding.ObjectSet;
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
     *   display name: 'FindingsReviewedCount'
     */
    readonly findingsReviewedCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceAsymmetryNoted'
     */
    readonly governanceAsymmetryNoted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewedAt'
     */
    readonly reviewedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewId'
     */
    readonly reviewId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ReviewScope'
     */
    readonly reviewScope: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SignerStatus'
     */
    readonly signerStatus: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<SilenJunkanReview, SilenJunkanReview.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenJunkanReview.Props = keyof SilenJunkanReview.Props,
  > = $Osdk.Instance<SilenJunkanReview, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SilenJunkanReview.Props = keyof SilenJunkanReview.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SilenJunkanReview extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SilenJunkanReview';
  primaryKeyApiName: 'reviewId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SilenJunkanReview.ObjectSet;
    props: SilenJunkanReview.Props;
    linksType: SilenJunkanReview.Links;
    strictProps: SilenJunkanReview.StrictProps;
    requiredProps: 'reviewId';
    apiName: 'SilenJunkanReview';
    description: "An internal review record documenting the analysis-only observer's self-audit of its own findings, governance-asymmetry instruments, and disclosure status.";
    displayName: '静寂循環レビュー';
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
      reviewedFindings: $ObjectMetadata.Link<CausalLoopFinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reviewId';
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
       *   display name: 'FindingsReviewedCount'
       */
      findingsReviewedCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceAsymmetryNoted'
       */
      governanceAsymmetryNoted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewedAt'
       */
      reviewedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewId'
       */
      reviewId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewScope'
       */
      reviewScope: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SignerStatus'
       */
      signerStatus: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.SilenJunkanReview';
    status: 'ACTIVE';
    titleProperty: 'reviewId';
    type: 'object';
    visibility: undefined;
  };
}

export const SilenJunkanReview = {
  type: 'object',
  apiName: 'SilenJunkanReview',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reviewId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SilenJunkanReview',
  },
} satisfies SilenJunkanReview & { internalDoNotUseMetadata: { rid: string } } as SilenJunkanReview;
