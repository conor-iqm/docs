import type { EnumValue } from '@site/src/components/EnumWidget';

// Source: planner-api TargetingTypeEnum.java (all values, returned by the
// political "Get targeting types" endpoint). Labels are the enum display names.
export const targetingTypes: EnumValue[] = [
  { id: 1, label: 'Location' },
  { id: 2, label: 'Audience' },
  { id: 3, label: 'Creative' },
  { id: 4, label: 'Device' },
  { id: 5, label: 'Inventory' },
  { id: 6, label: 'Advanced' },
  { id: 7, label: 'Country' },
  { id: 8, label: 'State' },
  { id: 9, label: 'City' },
  { id: 10, label: 'County' },
  { id: 11, label: 'Congressional District' },
  { id: 12, label: 'DMA' },
  { id: 13, label: 'State Senate District' },
  { id: 14, label: 'State House District' },
  { id: 15, label: 'Zip Code' },
  { id: 16, label: 'Custom Voter Audience From Planner' },
  { id: 17, label: 'Matched Audience' },
  { id: 18, label: 'Segmented Audience' },
  { id: 19, label: 'Retargeted Audience' },
  { id: 20, label: 'Geo-Farmed Audience' },
  { id: 21, label: 'Contextual Audience' },
  { id: 22, label: 'Look-Alike Audience' },
  { id: 23, label: 'Campaign Audience' },
  { id: 24, label: 'Pre-Bid Audience' },
  { id: 25, label: 'Custom Voter Audience' },
  { id: 26, label: 'Third-Party Audience-Segments' },
  { id: 27, label: 'Pre-bid Audience-Segments' },
  { id: 28, label: 'Creative Targeting' },
  { id: 29, label: 'Device Targeting' },
  { id: 30, label: 'Channel Targeting' },
  { id: 31, label: 'IAB Category Targeting' },
  { id: 32, label: 'Ad Exchange Targeting' },
  { id: 33, label: 'Inventory Group Targeting' },
  { id: 34, label: 'Advanced Location Targeting' },
  { id: 35, label: 'Advanced Audience Targeting' },
  { id: 36, label: 'Advanced Creative Targeting' },
  { id: 37, label: 'Advanced Device Targeting' },
  { id: 38, label: 'Advanced Inventory Targeting' },
  { id: 39, label: 'Age-Group' },
  { id: 40, label: 'Gender' },
  { id: 41, label: 'Income Range' },
  { id: 42, label: 'Ethnicity' },
  { id: 43, label: 'Party Affiliation' },
  { id: 44, label: 'Power Segment Audience' },
];

// Location targeting types a plan can be split by (advanced location targeting).
// Country (7) is excluded: it has no split values.
export const locationTargetingTypes: EnumValue[] = targetingTypes.filter(
  (v) => v.id >= 8 && v.id <= 15,
);

// Audience targeting types (parent: Audience) a plan can be split by
// (advanced audience targeting).
export const audienceTargetingTypes: EnumValue[] = targetingTypes.filter(
  (v) => (v.id >= 16 && v.id <= 27) || v.id === 44,
);
