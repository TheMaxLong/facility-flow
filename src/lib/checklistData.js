export const DAYS = ['M', 'T', 'W', 'TH', 'FR', 'SAT', 'SUN'];

const FLOWER_ITEMS = [
  'NO MAIN BREAKERS TRIPPED',
  'CHECK HYDRO X ALARM BELL',
  'FILLED OUT ENVIRONMENT LOG',
  'TEMP CORRECT',
  'HUM CORRECT',
  // ⚠️ Items 6–33 not visible in file preview — add remaining here
];

const VEG_ITEMS = [
  'CHECK HYDRO X ALARM BELL',
  'FILLED OUT ENVIRONMENT LOG',
  'TEMP CORRECT',
  'HUM CORRECT',
  'CO2 CORRECT',
  // ⚠️ Items 6–26 not visible in file preview — add remaining here
];

const PRODUCT_ITEMS = [
  'TEMP CORRECT',
  'HUM CORRECT',
  'BINS OPEN / CLOSE BASED ON MOISTURE',
  'PRODUCT BURPED',
];

const DRY_ITEMS = [
  'CHECK DRY ROOM LOG',
  'TEMP CORRECT',
  'HUM CORRECT',
  'FAN ON IF WET OFF IF TOO DRY',
  'NO PLANTS ON FLOOR',
];

const WATER_ITEMS = [
  'CHECK PREVIOUS RUNS — PH / EC / GPM',
  'COMPARE PREVIOUS RUNS TO RUN OFF LOG',
  'NO FLOODS',
  'FRESH WATER TANK FULL',
  'RO TANK FULL',
  // ⚠️ Items 6–44 not visible in file preview — add remaining here
];

const CLONE_ITEMS = [
  'CHECK CLONE LOG',
  'TEMP CORRECT',
  'HUM CORRECT',
  'HUMIDIFIER FULL AND WORKING',
  'FRESH AIR EXCHANGE DONE 8AM',
  // ⚠️ Item 6 not visible in file preview — add here
];

const MOM_ITEMS = [
  'CHECK HYDRO X ALARM BELL',
  'TEMP CORRECT',
  'HUM CORRECT',
  'CO2 CORRECT',
  'NO PLANTS THIRSTY OR TOO WET',
  // ⚠️ Items 6–7 not visible in file preview — add remaining here
];

export const ROOMS = [
  { id: 'F8', label: 'F8', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F7', label: 'F7', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F6', label: 'F6', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F5', label: 'F5', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F4', label: 'F4', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F3', label: 'F3', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F2', label: 'F2', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'F1', label: 'F1', group: 'FLOWER', items: FLOWER_ITEMS },
  { id: 'VEG1', label: 'VEG1', group: 'VEG', items: VEG_ITEMS },
  { id: 'VEG2', label: 'VEG2', group: 'VEG', items: VEG_ITEMS },
  { id: 'PRODUCT', label: 'PRODUCT', group: 'OTHER', items: PRODUCT_ITEMS },
  { id: 'DRY1', label: 'DRY1', group: 'DRY', items: DRY_ITEMS },
  { id: 'DRY2', label: 'DRY2', group: 'DRY', items: DRY_ITEMS },
  { id: 'WATER', label: 'WATER', group: 'OTHER', items: WATER_ITEMS },
  { id: 'CLONE', label: 'CLONE', group: 'OTHER', items: CLONE_ITEMS },
  { id: 'MOM', label: 'MOM', group: 'OTHER', items: MOM_ITEMS },
];

export const GROUPS = [
  { key: 'FLOWER', label: 'FLOWER', ids: ['F8','F7','F6','F5','F4','F3','F2','F1'] },
  { key: 'VEG',    label: 'VEG',    ids: ['VEG1','VEG2'] },
  { key: 'OTHER',  label: 'OTHER',  ids: ['PRODUCT','WATER','CLONE','MOM'] },
  { key: 'DRY',    label: 'DRY',    ids: ['DRY1','DRY2'] },
];