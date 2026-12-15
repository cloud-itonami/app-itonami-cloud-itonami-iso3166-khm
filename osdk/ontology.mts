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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-khm under ADR-2608130100 and ADR-0093.",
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

export const objOperatorEntity = defineObject({
  apiName: "OperatorEntity",
  displayName: "Operator Entity",
  pluralDisplayName: "Operator Entitys",
  description: "An already-incorporated operator (e.g. a cloud-itonami-cofog, isco, unspsc, or ISIC blueprint fork) seeking market-entry compliance support in Cambodia.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalName: str(),
    iso3166Code: str(),
    incorporationDate: ts(),
    isForeignEntity: bool(),
    annualRevenueUsd: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementRegistration = defineObject({
  apiName: "ProcurementRegistration",
  displayName: "Procurement Registration",
  pluralDisplayName: "Procurement Registrations",
  description: "A registration record for an operator on Cambodia's public-procurement portal (e.g. eProcurement or MoF procurement registry).",
  primaryKeyPropertyApiName: "registrationId",
  titlePropertyApiName: "registrationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    registrationId: str(),
    portalName: str(),
    registrationStatus: str(),
    submittedAt: ts(),
    expiryDate: ts(),
    isRenewal: bool(),
    entityId: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxRegistrationRecord = defineObject({
  apiName: "TaxRegistrationRecord",
  displayName: "Tax Registration Record",
  pluralDisplayName: "Tax Registration Records",
  description: "A local business/tax registration record in Cambodia (VAT, income tax, N/A registration with GDTA).",
  primaryKeyPropertyApiName: "taxRecordId",
  titlePropertyApiName: "taxRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taxRecordId: str(),
    taxType: str(),
    registrationNumber: str(),
    registrationDate: ts(),
    complianceScore: int(),
    hasOutstandingFiling: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalContentRule = defineObject({
  apiName: "LocalContentRule",
  displayName: "Local Content Rule",
  pluralDisplayName: "Local Content Rules",
  description: "A local-content regulation or rule applicable to government contracts in Cambodia.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleName: str(),
    applicableSector: str(),
    minimumLocalContentPercent: dbl(),
    effectiveDate: ts(),
    isEnforced: bool(),
    changeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceGovernor = defineObject({
  apiName: "ComplianceGovernor",
  displayName: "Compliance Governor",
  pluralDisplayName: "Compliance Governors",
  description: "An independent Market-Entry Compliance Governor instance that monitors regulatory changes and guides the operator through registration workflows.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorName: str(),
    monitoredRegulations: int(),
    lastSyncAt: ts(),
    isActive: bool(),
    alertThreshold: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryChange = defineObject({
  apiName: "RegulatoryChange",
  displayName: "Regulatory Change",
  pluralDisplayName: "Regulatory Changes",
  description: "A detected change in Cambodian regulation affecting market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "changeId",
  titlePropertyApiName: "changeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    changeId: str(),
    changeDescription: str(),
    affectedDomain: str(),
    detectedAt: ts(),
    severity: int(),
    requiresAction: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorProcurementRegistrations = defineLink({
  apiName: "operatorProcurementRegistrations",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "procurementRegistrations",
      displayName: "procurementRegistrations",
      pluralDisplayName: "procurementRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorTaxRegistrations = defineLink({
  apiName: "operatorTaxRegistrations",
  one: {
    object: objOperatorEntity,
    metadata: {
      apiName: "taxRegistrations",
      displayName: "taxRegistrations",
      pluralDisplayName: "taxRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxRegistrationRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorMonitorsRegulatoryChanges = defineLink({
  apiName: "governorMonitorsRegulatoryChanges",
  one: {
    object: objComplianceGovernor,
    metadata: {
      apiName: "monitoredChanges",
      displayName: "monitoredChanges",
      pluralDisplayName: "monitoredChanges",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkRegulatoryChangeAffectsLocalContentRules = defineLink({
  apiName: "regulatoryChangeAffectsLocalContentRules",
  one: {
    object: objRegulatoryChange,
    metadata: {
      apiName: "affectedRules",
      displayName: "affectedRules",
      pluralDisplayName: "affectedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalContentRule,
    metadata: {
      apiName: "regulatoryChange",
      displayName: "regulatoryChange",
      pluralDisplayName: "regulatoryChange",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "changeId",
});

export const linkLocalContentRulesApplyToProcurementRegistrations = defineLink({
  apiName: "localContentRulesApplyToProcurementRegistrations",
  one: {
    object: objLocalContentRule,
    metadata: {
      apiName: "applicableRegistrations",
      displayName: "applicableRegistrations",
      pluralDisplayName: "applicableRegistrations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementRegistration,
    metadata: {
      apiName: "localContentRule",
      displayName: "localContentRule",
      pluralDisplayName: "localContentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionRegisterOperatorForProcurement = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "register-operator-for-procurement",
  displayName: "Register Operator for Procurement",
  description: "Initiate a new procurement registration for an operator on the Cambodian government procurement portal.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    portalName: reqStr(),
    registrationStatus: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileTaxRegistration = defineCreateObjectAction({
  objectType: objTaxRegistrationRecord,
  apiName: "file-tax-registration",
  displayName: "File Tax Registration",
  description: "Submit a new tax registration filing with the General Department of Taxation for an operator.",
  status: "active",
  parameterConfiguration: {
    taxRecordId: reqStr(),
    taxType: reqStr(),
    registrationNumber: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateComplianceGovernor = defineCreateObjectAction({
  objectType: objComplianceGovernor,
  apiName: "activate-compliance-governor",
  displayName: "Activate Compliance Governor",
  description: "Activate a compliance governor instance to begin monitoring regulatory changes for an operator.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorName: reqStr(),
    monitoredRegulations: reqInt(),
    lastSyncAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRegulatoryChange = defineCreateObjectAction({
  objectType: objRegulatoryChange,
  apiName: "flag-regulatory-change",
  displayName: "Flag Regulatory Change",
  description: "Record a newly detected regulatory change and set its severity and action requirement.",
  status: "active",
  parameterConfiguration: {
    changeId: reqStr(),
    changeDescription: reqStr(),
    affectedDomain: reqStr(),
    detectedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewProcurementRegistration = defineCreateObjectAction({
  objectType: objProcurementRegistration,
  apiName: "renew-procurement-registration",
  displayName: "Renew Procurement Registration",
  description: "Renew an expiring procurement registration for an operator.",
  status: "active",
  parameterConfiguration: {
    registrationId: reqStr(),
    portalName: reqStr(),
    registrationStatus: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
