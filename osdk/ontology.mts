import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-junkan under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCausalLoopFinding = defineObject({
  apiName: "CausalLoopFinding",
  displayName: "因果ループ発見",
  pluralDisplayName: "因果ループ発見s",
  description: "An append-only structured finding describing a reinforcing or balancing causal loop identified through systems-dynamics analysis.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    loopType: str(),
    loopState: str(),
    confidenceScore: dbl(),
    observedAt: ts(),
    isDisclosedHypothesis: bool(),
    eventId: str(),
    leverageId: str(),
    reviewId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocietalStockObservation = defineObject({
  apiName: "SocietalStockObservation",
  displayName: "社会在庫観測",
  pluralDisplayName: "社会在庫観測s",
  description: "An observation of a societal stock variable (e.g., population, waste accumulation, institutional capacity) derived from passive public aggregate data.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    stockName: str(),
    stockValue: dbl(),
    flowDirection: str(),
    observedAt: ts(),
    dataProvenance: str(),
    findingId: str(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegimeShiftEvent = defineObject({
  apiName: "RegimeShiftEvent",
  displayName: "体制転換イベント",
  pluralDisplayName: "体制転換イベントs",
  description: "A detected event indicating a transition in a societal feedback-loop regime, such as a shift from vicious to virtuous cycling.",
  primaryKeyPropertyApiName: "eventId",
  titlePropertyApiName: "eventId",
  implementsInterfaces: interfaceMapping,
  properties: {
    eventId: str(),
    previousState: str(),
    currentState: str(),
    triggerDescription: str(),
    detectedAt: ts(),
    isTransitioning: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeveragePointFinding = defineObject({
  apiName: "LeveragePointFinding",
  displayName: "レバレッジポイント発見",
  pluralDisplayName: "レバレッジポイント発見s",
  description: "A Meadows-style leverage-point candidate identified within a causal loop, indicating where minimal intervention could yield disproportionate systemic effect.",
  primaryKeyPropertyApiName: "leverageId",
  titlePropertyApiName: "leverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leverageId: str(),
    targetLoopId: str(),
    interventionDescription: str(),
    expectedEffectMagnitude: dbl(),
    identifiedAt: ts(),
    isDryRun: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenJunkanReview = defineObject({
  apiName: "SilenJunkanReview",
  displayName: "静寂循環レビュー",
  pluralDisplayName: "静寂循環レビューs",
  description: "An internal review record documenting the analysis-only observer's self-audit of its own findings, governance-asymmetry instruments, and disclosure status.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    reviewScope: str(),
    findingsReviewedCount: int(),
    governanceAsymmetryNoted: bool(),
    reviewedAt: ts(),
    signerStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryRegionActor = defineObject({
  apiName: "CountryRegionActor",
  displayName: "国・地域アクター",
  pluralDisplayName: "国・地域アクターs",
  description: "A country or region entity tracked within the junkan feedback-loop analysis, serving as a contextual actor in societal stock and loop observations.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    regionName: str(),
    isicSectorCode: str(),
    demographicProfile: str(),
    governanceLevel: int(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCausalLoopContainsFinding = defineLink({
  apiName: "causalLoopContainsFinding",
  one: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "stockObservations",
      displayName: "stockObservations",
      pluralDisplayName: "stockObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocietalStockObservation,
    metadata: {
      apiName: "containingFinding",
      displayName: "containingFinding",
      pluralDisplayName: "containingFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkRegimeShiftAffectsLoop = defineLink({
  apiName: "regimeShiftAffectsLoop",
  one: {
    object: objRegimeShiftEvent,
    metadata: {
      apiName: "affectedFindings",
      displayName: "affectedFindings",
      pluralDisplayName: "affectedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "triggeringEvent",
      displayName: "triggeringEvent",
      pluralDisplayName: "triggeringEvent",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "eventId",
});

export const linkLeveragePointTargetsLoop = defineLink({
  apiName: "leveragePointTargetsLoop",
  one: {
    object: objLeveragePointFinding,
    metadata: {
      apiName: "targetedFindings",
      displayName: "targetedFindings",
      pluralDisplayName: "targetedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "sourceLeveragePoint",
      displayName: "sourceLeveragePoint",
      pluralDisplayName: "sourceLeveragePoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "leverageId",
});

export const linkReviewCoversFinding = defineLink({
  apiName: "reviewCoversFinding",
  one: {
    object: objSilenJunkanReview,
    metadata: {
      apiName: "reviewedFindings",
      displayName: "reviewedFindings",
      pluralDisplayName: "reviewedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "reviewingRecord",
      displayName: "reviewingRecord",
      pluralDisplayName: "reviewingRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const linkActorParticipatesInLoop = defineLink({
  apiName: "actorParticipatesInLoop",
  one: {
    object: objCountryRegionActor,
    metadata: {
      apiName: "stockObservations",
      displayName: "stockObservations",
      pluralDisplayName: "stockObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSocietalStockObservation,
    metadata: {
      apiName: "participatingActor",
      displayName: "participatingActor",
      pluralDisplayName: "participatingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const actionRecordCausalLoopFinding = defineCreateObjectAction({
  objectType: objCausalLoopFinding,
  apiName: "record-causal-loop-finding",
  displayName: "記録因果ループ発見",
  description: "Appends a new causal-loop finding to the junkan observation record, classifying loop state and confidence.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    loopType: reqStr(),
    loopState: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDetectRegimeShift = defineCreateObjectAction({
  objectType: objRegimeShiftEvent,
  apiName: "detect-regime-shift",
  displayName: "検出体制転換",
  description: "Records a detected regime-shift event when a causal loop transitions between states.",
  status: "active",
  parameterConfiguration: {
    eventId: reqStr(),
    previousState: reqStr(),
    currentState: reqStr(),
    triggerDescription: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIdentifyLeveragePoint = defineCreateObjectAction({
  objectType: objLeveragePointFinding,
  apiName: "identify-leverage-point",
  displayName: "特定レバレッジポイント",
  description: "Identifies and records a Meadows-style leverage-point candidate within an existing causal loop.",
  status: "active",
  parameterConfiguration: {
    leverageId: reqStr(),
    targetLoopId: reqStr(),
    interventionDescription: reqStr(),
    expectedEffectMagnitude: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSilenReview = defineCreateObjectAction({
  objectType: objSilenJunkanReview,
  apiName: "conduct-silen-review",
  displayName: "実施静寂レビュー",
  description: "Initiates a self-audit review cycle for junkan's own findings and governance-asymmetry instruments.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    reviewScope: reqStr(),
    findingsReviewedCount: reqInt(),
    governanceAsymmetryNoted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateCountryRegionActor = defineCreateObjectAction({
  objectType: objCountryRegionActor,
  apiName: "update-country-region-actor",
  displayName: "更新国地域アクター",
  description: "Updates demographic, governance, or sector metadata for a tracked country-region actor.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    regionName: reqStr(),
    isicSectorCode: reqStr(),
    demographicProfile: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
