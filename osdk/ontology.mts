import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCausalLoopFinding = defineObject({
  apiName: "CausalLoopFinding",
  displayName: "Causal Loop Finding",
  pluralDisplayName: "Causal Loop Findings",
  description: "An append-only structured finding describing a reinforcing or balancing causal loop detected in societal system-dynamics data.",
  primaryKeyPropertyApiName: "findingId",
  titlePropertyApiName: "findingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    findingId: str(),
    loopType: str(),
    loopPolarity: str(),
    confidenceScore: dbl(),
    observedAt: ts(),
    isDisclosedHypothesis: bool(),
    actorId: str(),
    reviewId: str(),
    observationId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCountryRegionActor = defineObject({
  apiName: "CountryRegionActor",
  displayName: "Country-Region Actor",
  pluralDisplayName: "Country-Region Actors",
  description: "A country or region tracked as an actor within the societal feedback-loop model, with demographic and governance context.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    regionCode: str(),
    populationEstimate: int(),
    governanceAsymmetryIndex: dbl(),
    lastUpdated: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLeveragePointFinding = defineObject({
  apiName: "LeveragePointFinding",
  displayName: "Leverage Point Finding",
  pluralDisplayName: "Leverage Point Findings",
  description: "An append-only finding identifying a Meadows-style leverage point candidate within a societal system.",
  primaryKeyPropertyApiName: "leverageId",
  titlePropertyApiName: "leverageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    leverageId: str(),
    leverageTier: str(),
    interventionDescription: str(),
    expectedImpactScore: dbl(),
    identifiedAt: ts(),
    requiresGovernanceReview: bool(),
    findingId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegimeShiftEvent = defineObject({
  apiName: "RegimeShiftEvent",
  displayName: "Regime Shift Event",
  pluralDisplayName: "Regime Shift Events",
  description: "An append-only event recording a detected regime shift or transition in a societal feedback-loop system.",
  primaryKeyPropertyApiName: "shiftId",
  titlePropertyApiName: "shiftId",
  implementsInterfaces: interfaceMapping,
  properties: {
    shiftId: str(),
    shiftDirection: str(),
    triggerDescription: str(),
    severityIndex: dbl(),
    detectedAt: ts(),
    isReversible: bool(),
    actorId: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSilenJunkanReview = defineObject({
  apiName: "SilenJunkanReview",
  displayName: "Silent Junkan Review",
  pluralDisplayName: "Silent Junkan Reviews",
  description: "An append-only governance-asymmetry instrument recording who observed, when, and what was found, without broadcasting or actuating.",
  primaryKeyPropertyApiName: "reviewId",
  titlePropertyApiName: "reviewId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewId: str(),
    observerActorId: str(),
    reviewScope: str(),
    findingsCount: int(),
    reviewedAt: ts(),
    isDryRun: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSocietalStockObservation = defineObject({
  apiName: "SocietalStockObservation",
  displayName: "Societal Stock Observation",
  pluralDisplayName: "Societal Stock Observations",
  description: "An append-only observation of a societal stock variable (e.g., population, waste accumulation, cultural capital) at a given point in time.",
  primaryKeyPropertyApiName: "observationId",
  titlePropertyApiName: "observationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    observationId: str(),
    stockVariableName: str(),
    stockValue: dbl(),
    flowRate: dbl(),
    observedAt: ts(),
    dataSource: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorProducesFinding = defineLink({
  apiName: "actorProducesFinding",
  one: {
    object: objCountryRegionActor,
    metadata: {
      apiName: "producedFindings",
      displayName: "producedFindings",
      pluralDisplayName: "producedFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "producingActor",
      displayName: "producingActor",
      pluralDisplayName: "producingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkFindingIdentifiesLeverage = defineLink({
  apiName: "findingIdentifiesLeverage",
  one: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "identifiedLeveragePoints",
      displayName: "identifiedLeveragePoints",
      pluralDisplayName: "identifiedLeveragePoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLeveragePointFinding,
    metadata: {
      apiName: "identifyingFinding",
      displayName: "identifyingFinding",
      pluralDisplayName: "identifyingFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "findingId",
});

export const linkActorExperiencesShift = defineLink({
  apiName: "actorExperiencesShift",
  one: {
    object: objCountryRegionActor,
    metadata: {
      apiName: "experiencedShifts",
      displayName: "experiencedShifts",
      pluralDisplayName: "experiencedShifts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegimeShiftEvent,
    metadata: {
      apiName: "experiencingActor",
      displayName: "experiencingActor",
      pluralDisplayName: "experiencingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkReviewCoversFindings = defineLink({
  apiName: "reviewCoversFindings",
  one: {
    object: objSilenJunkanReview,
    metadata: {
      apiName: "coveredFindings",
      displayName: "coveredFindings",
      pluralDisplayName: "coveredFindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "coveringReview",
      displayName: "coveringReview",
      pluralDisplayName: "coveringReview",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewId",
});

export const linkObservationFeedsLoop = defineLink({
  apiName: "observationFeedsLoop",
  one: {
    object: objSocietalStockObservation,
    metadata: {
      apiName: "feedingObservations",
      displayName: "feedingObservations",
      pluralDisplayName: "feedingObservations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "fedLoopFinding",
      displayName: "fedLoopFinding",
      pluralDisplayName: "fedLoopFinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "observationId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "junkanSocietalFeedbackLoopToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "junkanSocietalFeedbackLoopGovernedRecords",
      displayName: "junkanSocietalFeedbackLoopGovernedRecords",
      pluralDisplayName: "junkanSocietalFeedbackLoopGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "junkanSocietalFeedbackLoopToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "junkanSocietalFeedbackLoopDomainItems",
      displayName: "junkanSocietalFeedbackLoopDomainItems",
      pluralDisplayName: "junkanSocietalFeedbackLoopDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCausalLoopFinding,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRecordCausalLoopFinding = defineCreateObjectAction({
  objectType: objCausalLoopFinding,
  apiName: "record-causal-loop-finding",
  displayName: "Record Causal Loop Finding",
  description: "Appends a new causal-loop finding to the ontology, classifying loop type, polarity, and confidence.",
  status: "active",
  parameterConfiguration: {
    findingId: reqStr(),
    loopType: reqStr(),
    loopPolarity: reqStr(),
    confidenceScore: reqDbl(),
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
  displayName: "Update Country-Region Actor",
  description: "Updates demographic estimates, governance-asymmetry index, or activity status for a tracked actor.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    regionCode: reqStr(),
    populationEstimate: reqInt(),
    governanceAsymmetryIndex: reqDbl(),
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
  displayName: "Identify Leverage Point",
  description: "Records a Meadows-style leverage-point candidate linked to an existing causal-loop finding.",
  status: "active",
  parameterConfiguration: {
    leverageId: reqStr(),
    leverageTier: reqStr(),
    interventionDescription: reqStr(),
    expectedImpactScore: reqDbl(),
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
  displayName: "Detect Regime Shift",
  description: "Logs a detected regime shift event with direction, trigger, severity, and reversibility assessment.",
  status: "active",
  parameterConfiguration: {
    shiftId: reqStr(),
    shiftDirection: reqStr(),
    triggerDescription: reqStr(),
    severityIndex: reqDbl(),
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
  displayName: "Conduct Silent Junkan Review",
  description: "Creates an append-only governance-asymmetry review instrument covering specified findings and scope.",
  status: "active",
  parameterConfiguration: {
    reviewId: reqStr(),
    observerActorId: reqStr(),
    reviewScope: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSocietalStockObservation = defineCreateObjectAction({
  objectType: objSocietalStockObservation,
  apiName: "log-societal-stock-observation",
  displayName: "Log Societal Stock Observation",
  description: "Records a new societal stock observation with value, flow rate, and data provenance.",
  status: "active",
  parameterConfiguration: {
    observationId: reqStr(),
    stockVariableName: reqStr(),
    stockValue: reqDbl(),
    flowRate: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
