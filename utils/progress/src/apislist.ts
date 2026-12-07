type ApiFile = {
	url: string;
	name: string;
	type: "startAndEnd" | "range" | "complete";
	extension: "csv" | "json";
};

//true: production API, false: staging API
const isProdApi = true;

const prodApiUrl = "https://pfbi-eastus2-api-site.azurewebsites.net/",
	stagingApiUrl = "https://pfbi-eastus2-api-site-api-dev.azurewebsites.net/",
	bdtApiBaseUrl = isProdApi ? prodApiUrl : stagingApiUrl;

export const apiFiles: ApiFile[] = [
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=BENEF_TYPE_MST",
		name: "MstBeneficiaryTypes",
		type: "complete",
		extension: "json",
	},
	{
		url: "https://cbpfapi.unocha.org/vo2/odata/MstPooledFund?$format=csv",
		name: "MstPooledFund",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo2/odata/MstAllocationSource?$format=csv",
		name: "MstAllocationSource",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo2/odata/MstOrgType?$format=csv",
		name: "MstOrgType",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo2/odata/MstClusters?$format=csv",
		name: "MstClusters",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=GLB_INDIC_MST&GlobalIndicatorType=&$format=csv",
		name: "MstGlobalIndicators",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=EMERG_TYPE_MST&$format=csv",
		name: "MstEmergencies",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=MstCVAType",
		name: "MstCVA",
		type: "complete",
		extension: "json",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiary/?$format=csv`,
		name: "TotalBeneficiaries",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByPartnerType/?$format=csv`,
		name: "TotalBeneficiariesByPartner",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByCluster/?$format=csv`,
		name: "TotalBeneficiariesBySector",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByBenType/?$format=csv`,
		name: "TotalBeneficiariesByBenType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByDisabilities/?$format=csv`,
		name: "TotalBeneficiariesByDisability",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiary/?only_allocation=1&$format=csv`,
		name: "TotalBeneficiariesWithAllocType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByPartnerType/?only_allocation=1&$format=csv`,
		name: "TotalBeneficiariesByPartnerWithAllocType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByCluster/?only_allocation=1&$format=csv`,
		name: "TotalBeneficiariesBySectorWithAllocType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByBenType/?only_allocation=1&$format=csv`,
		name: "TotalBeneficiariesByBenTypeWithAllocType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByDisabilities/?only_allocation=1&$format=csv`,
		name: "TotalBeneficiariesByDisabilityWithAllocType",
		type: "complete",
		extension: "csv",
	},
	//
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_PROJ_SUMMARY_V4&PoolfundCodeAbbrv=&ShowAllPooledFunds=&FundTypeId=1",
		name: "ProjectSummary",
		type: "range",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_RPT_CLST_BENEF&PoolfundCodeAbbrv=&ShowAllPooledFunds=&FundTypeId=1",
		name: "SectorsData",
		type: "range",
		extension: "csv",
	},
	//
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_GLB_INDIC&PoolfundCodeAbbrv=&ShowAllPooledFunds=&AllocationYears=&IndicatorTypeId=&FundTypeId=1&$format=csv",
		name: "GlobalIndicatorsData",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PROJECT_EMERGENCY_OneGMS&PoolfundCodeAbbrv=&AllocationYear=&FundTypeId=1&$format=csv",
		name: "EmergenciesData",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo2/odata/AllocationTypes?PoolfundCodeAbbrv=",
		name: "MstAllocationsTypes",
		type: "range",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_ORG_SUMMARY&PoolfundCodeAbbrv=&FundTypeId=1&$format=csv",
		name: "MstOrganizations",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=APIDAT_CVA&PoolfundCodeAbbrv=&AllocationYear=&FundTypeId=1&$format=csv",
		name: "CVAData",
		type: "complete",
		extension: "csv",
	},
];
