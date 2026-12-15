export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2164" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-216-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.towntrafficplanningpractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2164" as const;
export const ONTOLOGY_DISPLAY_NAME = "Town and Traffic Planning Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 2164 (Town and Traffic Planners) covering zoning scenarios, traffic analyses, public consultation logistics, and governor-gated planning actions." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/town-traffic-planning-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ZoningScenario": "scenarioId",
  "TrafficAnalysis": "analysisId",
  "PublicConsultation": "consultationId",
  "PlanningOperation": "operationId",
  "TrafficLedgerEntry": "ledgerEntryId",
  "TrafficPhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "propose-zoning-scenario": {
    "objectType": "ZoningScenario",
    "primaryKey": "scenarioId"
  },
  "approve-governor-decision": {
    "objectType": "PlanningOperation",
    "primaryKey": "operationId"
  },
  "schedule-public-consultation": {
    "objectType": "PublicConsultation",
    "primaryKey": "consultationId"
  },
  "record-ledger-entry": {
    "objectType": "TrafficLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "advance-traffic-phase": {
    "objectType": "TrafficPhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
