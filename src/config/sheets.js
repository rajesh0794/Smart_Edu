// Published public CSV feed containing student, attendance, marks, and report links
export const PARENT_DATA_CSV =
  'https://docs.google.com/spreadsheets/d/e/2PACX-1vTCtsCuwnN68tJPVELlvg_6ejDMfyHfekuBM_XCzq06sg8if5ce4znq9xImcWunQiiXbK9tdS48Rj3m/pub?output=csv';

// Per-teacher Google Sheet URLs for opening attendance registers
export const TEACHER_SHEETS_CONFIG = [
  {
    email: 'anitha@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/12miOQoez-oG15kNzYS21PmlbAyhACIFCHBS3PsptA68/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'lakshmi@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1U3fr6zEOf1QTSw5MuztgoAAMo6k2ovjIds6IcNSkV-A/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'suresh.gupta@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/17E6zOSiEXqIhpJllYl3Sk2-6g-RHF6-qDW17k1CFeXA/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'ananya.reddy@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1HFkNhquxehS96mxHUCvMhhLrHVdIq33b32EzmuHGC2o/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'aadhira@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1rWwEzramIGkompvfO8xvRteN8yx7umAJEmHhcJ1sAQ0/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'padma@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/16EdN9wrBvXzQPaVXBW0lWd5O66raCO2eWE2wK2pAM2w/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'agastya@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/11wC3rNN9SYRlXoz7r7X_0qe5-9cyDlwoPSLX6H6iey0/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'prasad.rao@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1a0HolevXmQK1PMpKM1Dv5eJP7Aebo-HM7d0vKKOLZl0/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'suraj.dev@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1Wn0MgmovE8UxJJXcZTEiHON_bnxg8SHvVCaZeED414I/edit?gid=1177191618#gid=1177191618',
  },
  {
    email: 'm.durga@smartedu.com',
    sheetUrl:
      'https://docs.google.com/spreadsheets/d/1YM4VhKm3NwV0uyYdNzk02LYaHVWZPyYKeaGM6P7GBVY/edit?gid=1177191618#gid=1177191618',
  },
];

export const normalizeSheetRow = (row) => {
  const normalized = {};
  Object.keys(row || {}).forEach((key) => {
    if (key) {
      normalized[key.trim().toLowerCase()] =
        typeof row[key] === 'string' ? row[key].trim() : row[key];
    }
  });
  return normalized;
};
