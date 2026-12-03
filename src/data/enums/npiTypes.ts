import type { EnumValue } from '@site/src/components/EnumWidget';

// Source: PlannerNpiTypeEnum.java (planner-api release/33.0.0) and the
// "NPI type list" response in hcp.mdx. 3 and 4 apply to HCP and ICT plans;
// 5 (RN) applies to ICT plans only.
export const npiTypes: EnumValue[] = [
  { id: 3, label: 'HCP' },
  { id: 4, label: 'NP/PA' },
  { id: 5, label: 'RN' },
];
