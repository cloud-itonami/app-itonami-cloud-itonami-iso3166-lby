export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-lby" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.lbymarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Lby" as const;
export const ONTOLOGY_DISPLAY_NAME = "Libya Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for Libya's public-sector market-entry and procurement compliance pipeline, grounded in Law No. 9 of 2010 and the Ministry of Economy and Trade's Commercial Registry procedures." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/lby-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "InvestmentPromotionStatute": "statuteId",
  "MarketEntryApplication": "applicationId",
  "GovernorCheckResult": "checkResultId",
  "OfficeBalanceFloor": "floorId",
  "AuditLedgerEntry": "ledgerEntryId",
  "CommercialRegistryProcedure": "procedureId"
} as const;
export const ACTION_BINDINGS = {
  "submit-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "applicationId"
  },
  "evaluate-governor-check": {
    "objectType": "GovernorCheckResult",
    "primaryKey": "checkResultId"
  },
  "approve-market-entry": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "applicationId"
  },
  "hold-market-entry-application": {
    "objectType": "MarketEntryApplication",
    "primaryKey": "applicationId"
  },
  "verify-office-balance-floor": {
    "objectType": "OfficeBalanceFloor",
    "primaryKey": "floorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
