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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-lby under ADR-2608130100 and ADR-0093.",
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

export const objInvestmentPromotionStatute = defineObject({
  apiName: "InvestmentPromotionStatute",
  displayName: "Investment Promotion Statute",
  pluralDisplayName: "Investment Promotion Statutes",
  description: "A statutory provision from Law No. 9 of 2010 on Investment Promotion or related national legislation governing foreign market entry into Libya.",
  primaryKeyPropertyApiName: "statuteId",
  titlePropertyApiName: "statuteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    statuteId: str(),
    articleNumber: int(),
    provisionText: str(),
    exclusionFlag: bool(),
    enactmentDate: ts(),
    checkResultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryApplication = defineObject({
  apiName: "MarketEntryApplication",
  displayName: "Market-Entry Application",
  pluralDisplayName: "Market-Entry Applications",
  description: "An application filed by a foreign entity seeking to establish a representative office or business presence in Libya under the Ministry of Economy and Trade procedures.",
  primaryKeyPropertyApiName: "applicationId",
  titlePropertyApiName: "applicationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    applicationId: str(),
    applicantName: str(),
    applicantCountry: str(),
    entryType: str(),
    submittedAt: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheckResult = defineObject({
  apiName: "GovernorCheckResult",
  displayName: "Governor Check Result",
  pluralDisplayName: "Governor Check Results",
  description: "The outcome of one of the five priority-ordered governor checks against a market-entry application, including pass/fail determination and evidence citations.",
  primaryKeyPropertyApiName: "checkResultId",
  titlePropertyApiName: "checkResultId",
  implementsInterfaces: interfaceMapping,
  properties: {
    checkResultId: str(),
    checkPriority: int(),
    checkName: str(),
    passed: bool(),
    hardViolation: bool(),
    evidenceCitations: str(),
    evaluatedAt: ts(),
    applicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOfficeBalanceFloor = defineObject({
  apiName: "OfficeBalanceFloor",
  displayName: "Office Balance Floor",
  pluralDisplayName: "Office Balance Floors",
  description: "A documented minimum bank-account-balance requirement for a foreign company representative office, maintained by the Ministry of Economy and Trade.",
  primaryKeyPropertyApiName: "floorId",
  titlePropertyApiName: "floorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    floorId: str(),
    minimumAmountLyd: dbl(),
    currencyCode: str(),
    sourceAuthority: str(),
    sourceUrl: str(),
    verifiedAt: ts(),
    checkResultId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only record in the compliance audit ledger capturing state transitions, decisions, and approvals within the market-entry pipeline.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    applicationId: str(),
    stateTransition: str(),
    actorId: str(),
    decision: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCommercialRegistryProcedure = defineObject({
  apiName: "CommercialRegistryProcedure",
  displayName: "Commercial Registry Procedure",
  pluralDisplayName: "Commercial Registry Procedures",
  description: "A documented procedure from the Ministry of Economy and Trade's Commercial Registry for company or business registration in Libya.",
  primaryKeyPropertyApiName: "procedureId",
  titlePropertyApiName: "procedureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procedureId: str(),
    procedureName: str(),
    requiredDocuments: str(),
    processingDays: int(),
    applicableEntryType: str(),
    lastUpdated: ts(),
    applicationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkApplicationHasGovernorChecks = defineLink({
  apiName: "applicationHasGovernorChecks",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkGovernorCheckReferencesStatute = defineLink({
  apiName: "governorCheckReferencesStatute",
  one: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "referencedStatutes",
      displayName: "referencedStatutes",
      pluralDisplayName: "referencedStatutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInvestmentPromotionStatute,
    metadata: {
      apiName: "governorCheck",
      displayName: "governorCheck",
      pluralDisplayName: "governorCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkResultId",
});

export const linkGovernorCheckValidatesAgainstFloor = defineLink({
  apiName: "governorCheckValidatesAgainstFloor",
  one: {
    object: objGovernorCheckResult,
    metadata: {
      apiName: "validatedFloors",
      displayName: "validatedFloors",
      pluralDisplayName: "validatedFloors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOfficeBalanceFloor,
    metadata: {
      apiName: "governorCheck",
      displayName: "governorCheck",
      pluralDisplayName: "governorCheck",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "checkResultId",
});

export const linkApplicationHasLedgerEntries = defineLink({
  apiName: "applicationHasLedgerEntries",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const linkApplicationFollowsProcedure = defineLink({
  apiName: "applicationFollowsProcedure",
  one: {
    object: objMarketEntryApplication,
    metadata: {
      apiName: "followedProcedures",
      displayName: "followedProcedures",
      pluralDisplayName: "followedProcedures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCommercialRegistryProcedure,
    metadata: {
      apiName: "application",
      displayName: "application",
      pluralDisplayName: "application",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "applicationId",
});

export const actionSubmitMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "submit-market-entry-application",
  displayName: "Submit Market-Entry Application",
  description: "Creates a new market-entry application record and initiates the StateGraph pipeline from the intake node.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantName: reqStr(),
    applicantCountry: reqStr(),
    entryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheckResult,
  apiName: "evaluate-governor-check",
  displayName: "Evaluate Governor Check",
  description: "Runs a single governor check against an application and records the pass/fail result with evidence citations.",
  status: "active",
  parameterConfiguration: {
    checkResultId: reqStr(),
    checkPriority: reqInt(),
    checkName: reqStr(),
    passed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMarketEntry = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "approve-market-entry",
  displayName: "Approve Market Entry",
  description: "Records a human approver decision to commit a market-entry application after all governor checks pass.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantName: reqStr(),
    applicantCountry: reqStr(),
    entryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldMarketEntryApplication = defineCreateObjectAction({
  objectType: objMarketEntryApplication,
  apiName: "hold-market-entry-application",
  displayName: "Hold Market-Entry Application",
  description: "Places a market-entry application on hold pending additional evidence or approval resolution.",
  status: "active",
  parameterConfiguration: {
    applicationId: reqStr(),
    applicantName: reqStr(),
    applicantCountry: reqStr(),
    entryType: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyOfficeBalanceFloor = defineCreateObjectAction({
  objectType: objOfficeBalanceFloor,
  apiName: "verify-office-balance-floor",
  displayName: "Verify Office Balance Floor",
  description: "Re-verifies the minimum bank-account-balance floor against the authoritative source and updates the verification timestamp.",
  status: "active",
  parameterConfiguration: {
    floorId: reqStr(),
    minimumAmountLyd: reqDbl(),
    currencyCode: reqStr(),
    sourceAuthority: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
