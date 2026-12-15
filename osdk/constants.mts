export const REPO_FULL_NAME = "cloud-itonami/app-itonami-junkan" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-junkan-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.junkansocietalfeedbackloop" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiJunkan" as const;
export const ONTOLOGY_DISPLAY_NAME = "Junkan Feedback-Loop Ontology" as const;
export const ONTOLOGY_SUMMARY = "An analysis-only ontology for observing societal feedback loops, stocks, flows, and leverage points within the Tamaki artificial organism governance framework." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/junkan-societal-feedback-loop-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CausalLoopFinding": "findingId",
  "SocietalStockObservation": "observationId",
  "RegimeShiftEvent": "eventId",
  "LeveragePointFinding": "leverageId",
  "SilenJunkanReview": "reviewId",
  "CountryRegionActor": "actorId"
} as const;
export const ACTION_BINDINGS = {
  "record-causal-loop-finding": {
    "objectType": "CausalLoopFinding",
    "primaryKey": "findingId"
  },
  "detect-regime-shift": {
    "objectType": "RegimeShiftEvent",
    "primaryKey": "eventId"
  },
  "identify-leverage-point": {
    "objectType": "LeveragePointFinding",
    "primaryKey": "leverageId"
  },
  "conduct-silen-review": {
    "objectType": "SilenJunkanReview",
    "primaryKey": "reviewId"
  },
  "update-country-region-actor": {
    "objectType": "CountryRegionActor",
    "primaryKey": "actorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
