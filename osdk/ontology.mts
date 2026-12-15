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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2164 under ADR-2608130100 and ADR-0093.",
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

export const objZoningScenario = defineObject({
  apiName: "ZoningScenario",
  displayName: "Zoning Scenario",
  pluralDisplayName: "Zoning Scenarios",
  description: "A robot-prepared zoning scenario draft for a town or district area, subject to governor approval before adoption.",
  primaryKeyPropertyApiName: "scenarioId",
  titlePropertyApiName: "scenarioId",
  implementsInterfaces: interfaceMapping,
  properties: {
    scenarioId: str(),
    districtName: str(),
    landUseRatio: dbl(),
    draftTimestamp: ts(),
    governorApproved: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrafficAnalysis = defineObject({
  apiName: "TrafficAnalysis",
  displayName: "Traffic Analysis",
  pluralDisplayName: "Traffic Analysises",
  description: "A robot-generated traffic flow analysis including congestion metrics, safety assessments, and capacity projections.",
  primaryKeyPropertyApiName: "analysisId",
  titlePropertyApiName: "analysisId",
  implementsInterfaces: interfaceMapping,
  properties: {
    analysisId: str(),
    congestionIndex: dbl(),
    peakHourVolume: int(),
    safetyScore: dbl(),
    analysisTimestamp: ts(),
    scenarioId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPublicConsultation = defineObject({
  apiName: "PublicConsultation",
  displayName: "Public Consultation",
  pluralDisplayName: "Public Consultations",
  description: "A public consultation event or logistics record for gathering community input on planning proposals.",
  primaryKeyPropertyApiName: "consultationId",
  titlePropertyApiName: "consultationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    consultationId: str(),
    venueName: str(),
    expectedAttendance: int(),
    consultationDate: ts(),
    materialsPrepared: bool(),
    analysisId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPlanningOperation = defineObject({
  apiName: "PlanningOperation",
  displayName: "Planning Operation",
  pluralDisplayName: "Planning Operations",
  description: "A discrete planning operation proposed by the actor and gated by the Traffic Governor before execution.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    proposedBy: str(),
    governorDecision: str(),
    decisionTimestamp: ts(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrafficLedgerEntry = defineObject({
  apiName: "TrafficLedgerEntry",
  displayName: "Traffic Ledger Entry",
  pluralDisplayName: "Traffic Ledger Entrys",
  description: "An immutable audit-ledger entry recording a planning action, decision, or state transition.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    immutable: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTrafficPhase = defineObject({
  apiName: "TrafficPhase",
  displayName: "Traffic Phase",
  pluralDisplayName: "Traffic Phases",
  description: "A named phase in the planning lifecycle (e.g., scoping, analysis, consultation, decision, implementation).",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStatus: str(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScenarioHasAnalysis = defineLink({
  apiName: "scenarioHasAnalysis",
  one: {
    object: objZoningScenario,
    metadata: {
      apiName: "analyses",
      displayName: "analyses",
      pluralDisplayName: "analyses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrafficAnalysis,
    metadata: {
      apiName: "scenario",
      displayName: "scenario",
      pluralDisplayName: "scenario",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "scenarioId",
});

export const linkAnalysisInformsConsultation = defineLink({
  apiName: "analysisInformsConsultation",
  one: {
    object: objTrafficAnalysis,
    metadata: {
      apiName: "consultations",
      displayName: "consultations",
      pluralDisplayName: "consultations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPublicConsultation,
    metadata: {
      apiName: "analysis",
      displayName: "analysis",
      pluralDisplayName: "analysis",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "analysisId",
});

export const linkOperationTargetsScenario = defineLink({
  apiName: "operationTargetsScenario",
  one: {
    object: objPlanningOperation,
    metadata: {
      apiName: "targetScenarios",
      displayName: "targetScenarios",
      pluralDisplayName: "targetScenarios",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objZoningScenario,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationRecordedInLedger = defineLink({
  apiName: "operationRecordedInLedger",
  one: {
    object: objPlanningOperation,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTrafficLedgerEntry,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkPhaseContainsOperations = defineLink({
  apiName: "phaseContainsOperations",
  one: {
    object: objTrafficPhase,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlanningOperation,
    metadata: {
      apiName: "phase",
      displayName: "phase",
      pluralDisplayName: "phase",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionProposeZoningScenario = defineCreateObjectAction({
  objectType: objZoningScenario,
  apiName: "propose-zoning-scenario",
  displayName: "Propose Zoning Scenario",
  description: "The planning-support robot proposes a new zoning scenario draft for governor review.",
  status: "active",
  parameterConfiguration: {
    scenarioId: reqStr(),
    districtName: reqStr(),
    landUseRatio: reqDbl(),
    draftTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorDecision = defineCreateObjectAction({
  objectType: objPlanningOperation,
  apiName: "approve-governor-decision",
  displayName: "Approve Governor Decision",
  description: "The Traffic Governor approves a pending planning operation, allowing it to proceed.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    proposedBy: reqStr(),
    governorDecision: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSchedulePublicConsultation = defineCreateObjectAction({
  objectType: objPublicConsultation,
  apiName: "schedule-public-consultation",
  displayName: "Schedule Public Consultation",
  description: "The robot schedules a public consultation event with venue and materials preparation.",
  status: "active",
  parameterConfiguration: {
    consultationId: reqStr(),
    venueName: reqStr(),
    expectedAttendance: reqInt(),
    consultationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordLedgerEntry = defineCreateObjectAction({
  objectType: objTrafficLedgerEntry,
  apiName: "record-ledger-entry",
  displayName: "Record Ledger Entry",
  description: "Appends an immutable audit entry to the traffic ledger for a planning action or decision.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceTrafficPhase = defineCreateObjectAction({
  objectType: objTrafficPhase,
  apiName: "advance-traffic-phase",
  displayName: "Advance Traffic Phase",
  description: "Transitions a traffic phase from active to completed, enabling the next phase.",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
