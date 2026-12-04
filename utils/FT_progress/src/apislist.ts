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
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=MstCVAType",
		name: "MstCVA",
		type: "complete",
		extension: "json",
	},
	//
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
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByPartnerType/?group_name=US_Tranche_2026&$format=csv`,
		name: "TotalBeneficiariesByPartner",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByPartnerType/?group_name=US_Tranche1_2026&$format=csv`,
		name: "TotalBeneficiariesByPartnerTranche1",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByPartnerType/?group_name=US_Tranche2_2026&$format=csv`,
		name: "TotalBeneficiariesByPartnerTranche2",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByCluster/?group_name=US_Tranche_2026&$format=csv`,
		name: "TotalBeneficiariesBySector",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByCluster/?group_name=US_Tranche1_2026&$format=csv`,
		name: "TotalBeneficiariesBySectorTranche1",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByCluster/?group_name=US_Tranche2_2026&$format=csv`,
		name: "TotalBeneficiariesBySectorTranche2",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByBenType/?group_name=US_Tranche_2026&$format=csv`,
		name: "TotalBeneficiariesByBenType",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByBenType/?group_name=US_Tranche1_2026&$format=csv`,
		name: "TotalBeneficiariesByBenTypeTranche1",
		type: "complete",
		extension: "csv",
	},
	{
		url: `${bdtApiBaseUrl}bdt2/api/public/v1/beneficiaryByBenType/?group_name=US_Tranche2_2026&$format=csv`,
		name: "TotalBeneficiariesByBenTypeTranche2",
		type: "complete",
		extension: "csv",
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
		url: "https://cbpfapib.unocha.org/vo3/odata/GlobalGenericDataExtract?SPCode=APIDAT_CVA&PoolfundCodeAbbrv=&AllocationYear=&FundTypeId=1&$format=csv",
		name: "CVAData",
		type: "complete",
		extension: "csv",
	},
];
