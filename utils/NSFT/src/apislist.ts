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
		url: "https://cbpfgms.github.io/pfbi-data/cbpf/results/MstBeneficiaryType.csv",
		name: "MstBeneficiaryTypes",
		type: "complete",
		extension: "csv",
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
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=GLB_INDIC_MST&GlobalIndicatorType=&$format=csv",
		name: "MstGlobalIndicators",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfgms.github.io/pfbi-data/mst/MstCountry.json",
		name: "MstRegions",
		type: "complete",
		extension: "json",
	},
	//
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiary/?group_name=US_Tranche_2026&$format=csv`,
		name: "TotalBeneficiaries",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiary/?group_name=US_Tranche1_2026&$format=csv`,
		name: "TotalBeneficiariesTranche1",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiary/?group_name=US_Tranche2_2026&$format=csv`,
		name: "TotalBeneficiariesTranche2",
		type: "complete",
		extension: "csv",
	},
	{
		url: `https://raw.githubusercontent.com/CBPFGMS/cbpfgms-data/refs/heads/main/FT/organizationIdsMap.json`,
		name: "OrganizationIdMap",
		type: "complete",
		extension: "json",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/templates/?includeProjectCode=1`,
		name: "TemplateMst",
		type: "complete",
		extension: "json",
	},
	{
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_PROJ_SUMMARY&PoolfundCodeAbbrv=&ShowAllPooledFunds=&FundTypeId=1",
		name: "ProjectSummary",
		type: "range",
		extension: "csv",
	},
	{
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_RPT_CLST_BENEF&PoolfundCodeAbbrv=&ShowAllPooledFunds=&FundTypeId=1",
		name: "SectorsData",
		type: "range",
		extension: "csv",
	},
	{
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_GLB_INDIC&PoolfundCodeAbbrv=&ShowAllPooledFunds=&AllocationYears=&IndicatorTypeId=&FundTypeId=1&$format=csv",
		name: "GlobalIndicators",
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
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=PF_ORG_SUMMARY&PoolfundCodeAbbrv=&FundTypeId=1&$format=csv",
		name: "MstOrganizations",
		type: "complete",
		extension: "csv",
	},
	{
		url: "https://cbpfapi.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=ALLOCATION_TOTAL_V3&PoolfundCodeAbbrv=&ShowAllPooledFunds=0&FundingType=3",
		name: "AllocationsLollipop",
		type: "startAndEnd",
		extension: "csv",
	},
];
