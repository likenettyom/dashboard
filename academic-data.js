const bundledAcademicFiles = false;
const academicDocuments = [
  {
    "id": 0,
    "name": "Maquettes_Finances_2026-2027",
    "category": "plans",
    "faculty": "finance",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Finances_2026-2027.pdf"
  },
  {
    "id": 1,
    "name": "Maquettes_Finances_rectif_2026-2027",
    "category": "plans",
    "faculty": "finance",
    "year": "",
    "week": "",
    "corrected": true,
    "url": "moodle-files/01_Curricula/Maquettes_Finances_rectif_2026-2027.pdf"
  },
  {
    "id": 2,
    "name": "Maquettes_Gestion_2026-2027",
    "category": "plans",
    "faculty": "management",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Gestion_2026-2027.pdf"
  },
  {
    "id": 3,
    "name": "Maquettes_Gestion_rectif_2026-2027",
    "category": "plans",
    "faculty": "management",
    "year": "",
    "week": "",
    "corrected": true,
    "url": "moodle-files/01_Curricula/Maquettes_Gestion_rectif_2026-2027.pdf"
  },
  {
    "id": 4,
    "name": "Maquettes_IMA_2026-2027",
    "category": "plans",
    "faculty": "informatics",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_IMA_2026-2027.pdf"
  },
  {
    "id": 5,
    "name": "Maquettes_Licence_Droit_2026-2027",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Licence_Droit_2026-2027.pdf"
  },
  {
    "id": 6,
    "name": "Maquettes_Licence_Droit_2026-2030",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Licence_Droit_2026-2030.pdf"
  },
  {
    "id": 7,
    "name": "Maquettes_Marketing_2026-2027",
    "category": "plans",
    "faculty": "marketing",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Marketing_2026-2027.pdf"
  },
  {
    "id": 8,
    "name": "Maquettes_Master 1,2_Droit_IntI PRIVE_2026-2027",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Master%201%2C2_Droit_IntI%20PRIVE_2026-2027.pdf"
  },
  {
    "id": 9,
    "name": "Maquettes_Master 1,2_Droit_IntI PUBLIC et PENAL",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Master%201%2C2_Droit_IntI%20PUBLIC%20et%20PENAL.pdf"
  },
  {
    "id": 10,
    "name": "Régime des études et examens_2026-2027_Lyon 3",
    "category": "rules",
    "faculty": "all",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/02_Exam_rules/R%C3%A9gime%20des%20%C3%A9tudes%20et%20examens_2026-2027_Lyon%203.pdf"
  },
  {
    "id": 11,
    "name": "Régime des études et examens_2026-2027_Toulouse",
    "category": "rules",
    "faculty": "informatics",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/02_Exam_rules/R%C3%A9gime%20des%20%C3%A9tudes%20et%20examens_2026-2027_Toulouse.pdf"
  },
  {
    "id": 12,
    "name": "Coefficients_2026-2027_Marketing 2_rectif",
    "category": "weights",
    "faculty": "marketing",
    "year": "2",
    "week": "",
    "corrected": true,
    "url": "moodle-files/03_Assessment_weights/Coefficients_2026-2027_Marketing%202_rectif.pdf"
  },
  {
    "id": 13,
    "name": "Droit 1",
    "category": "weights",
    "faculty": "law",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Droit%201.pdf"
  },
  {
    "id": 14,
    "name": "Droit 2",
    "category": "weights",
    "faculty": "law",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Droit%202.pdf"
  },
  {
    "id": 15,
    "name": "Finances 1",
    "category": "weights",
    "faculty": "finance",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Finances%201.pdf"
  },
  {
    "id": 16,
    "name": "Finances 2",
    "category": "weights",
    "faculty": "finance",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Finances%202.pdf"
  },
  {
    "id": 17,
    "name": "Gestion 1",
    "category": "weights",
    "faculty": "management",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Gestion%201.pdf"
  },
  {
    "id": 18,
    "name": "Gestion 2",
    "category": "weights",
    "faculty": "management",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Gestion%202.pdf"
  },
  {
    "id": 19,
    "name": "IMA 1",
    "category": "weights",
    "faculty": "informatics",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/IMA%201.pdf"
  },
  {
    "id": 20,
    "name": "IMA 2",
    "category": "weights",
    "faculty": "informatics",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/IMA%202.pdf"
  },
  {
    "id": 21,
    "name": "Marketing 1",
    "category": "weights",
    "faculty": "marketing",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Marketing%201.pdf"
  },
  {
    "id": 22,
    "name": "Marketing 2",
    "category": "weights",
    "faculty": "marketing",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Marketing%202.pdf"
  },
  {
    "id": 23,
    "name": "1_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/1_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 24,
    "name": "2_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/2_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 25,
    "name": "3_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/3_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 26,
    "name": "4_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/4_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 27,
    "name": "5_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/5_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 28,
    "name": "6_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/6_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 29,
    "name": "1_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/1_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 30,
    "name": "2_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/2_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 31,
    "name": "3_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/3_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 32,
    "name": "4_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/4_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 33,
    "name": "5_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/5_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 34,
    "name": "6_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/6_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 35,
    "name": "1_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/1_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 36,
    "name": "2_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/2_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 37,
    "name": "3_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/3_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 38,
    "name": "4_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/4_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 39,
    "name": "5_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/5_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 40,
    "name": "6_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/6_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 41,
    "name": "Annee1_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee1_07.09.26-12.09.26.pdf"
  },
  {
    "id": 42,
    "name": "Annee2_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee2_07.09.26-12.09.26.pdf"
  },
  {
    "id": 43,
    "name": "Annee3_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee3_07.09.26-12.09.26.pdf"
  },
  {
    "id": 44,
    "name": "Annee4_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee4_07.09.26-12.09.26.pdf"
  },
  {
    "id": 45,
    "name": "Master1_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Master1_07.09.26-12.09.26.pdf"
  },
  {
    "id": 46,
    "name": "Master2_07.09.26-12.09-26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Master2_07.09.26-12.09-26.pdf"
  },
  {
    "id": 47,
    "name": "1_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/1_07.12.26-12.12.26.pdf"
  },
  {
    "id": 48,
    "name": "2_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/2_07.12.26-12.12.26.pdf"
  },
  {
    "id": 49,
    "name": "3_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/3_07.12.26-12.12.26.pdf"
  },
  {
    "id": 50,
    "name": "5_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/5_07.12.26-12.12.26.pdf"
  },
  {
    "id": 51,
    "name": "6_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/6_07.12.26-12.12.26.pdf"
  },
  {
    "id": 52,
    "name": "IMA4_07.12.2026-12.12.26",
    "category": "schedule",
    "faculty": "informatics",
    "year": "4",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/IMA4_07.12.2026-12.12.26.pdf"
  },
  {
    "id": 53,
    "name": "1_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/1_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 54,
    "name": "2_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/2_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 55,
    "name": "3_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/3_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 56,
    "name": "4_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/4_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 57,
    "name": "5_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/5_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 58,
    "name": "6_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/6_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 59,
    "name": "1_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/1_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 60,
    "name": "2_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/2_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 61,
    "name": "3_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/3_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 62,
    "name": "4_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/4_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 63,
    "name": "5_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/5_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 64,
    "name": "6_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/6_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 65,
    "name": "1_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/1_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 66,
    "name": "2_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/2_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 67,
    "name": "3_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/3_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 68,
    "name": "4_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/4_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 69,
    "name": "5_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/5_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 70,
    "name": "6_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/6_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 71,
    "name": "1_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/1_14.09.26-19.09.26.pdf"
  },
  {
    "id": 72,
    "name": "2_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/2_14.09.26-19.09.26.pdf"
  },
  {
    "id": 73,
    "name": "3_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/3_14.09.26-19.09.26.pdf"
  },
  {
    "id": 74,
    "name": "4_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/4_14.09.26-19.09.26.pdf"
  },
  {
    "id": 75,
    "name": "Master 1_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/Master%201_14.09.26-19.09.26.pdf"
  },
  {
    "id": 76,
    "name": "Master 2_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/Master%202_14.09.26-19.09.26.pdf"
  },
  {
    "id": 77,
    "name": "1_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/1_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 78,
    "name": "2_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/2_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 79,
    "name": "3_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/3_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 80,
    "name": "4_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/4_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 81,
    "name": "5_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/5_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 82,
    "name": "6_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/6_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 83,
    "name": "PREMS_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/PREMS_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 84,
    "name": "1_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/1_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 85,
    "name": "2_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/2_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 86,
    "name": "3_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/3_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 87,
    "name": "4_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/4_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 88,
    "name": "5_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/5_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 89,
    "name": "6_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/6_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 90,
    "name": "1_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/1_21.09.26-26.09.26.pdf"
  },
  {
    "id": 91,
    "name": "2_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/2_21.09.26-26.09.26.pdf"
  },
  {
    "id": 92,
    "name": "3_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/3_21.09.26-26.09.26.pdf"
  },
  {
    "id": 93,
    "name": "4_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/4_21.09.26-26.09.26.pdf"
  },
  {
    "id": 94,
    "name": "5_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/5_21.09.26-26.09.26.pdf"
  },
  {
    "id": 95,
    "name": "6_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/6_21.09.26-26.09.26.pdf"
  },
  {
    "id": 96,
    "name": "1_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/1_23.11.26-28.11.26.pdf"
  },
  {
    "id": 97,
    "name": "2_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/2_23.11.26-28.11.26.pdf"
  },
  {
    "id": 98,
    "name": "3_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/3_23.11.26-28.11.26.pdf"
  },
  {
    "id": 99,
    "name": "4_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/4_23.11.26-28.11.26.pdf"
  },
  {
    "id": 100,
    "name": "5_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/5_23.11.26-28.11.26.pdf"
  },
  {
    "id": 101,
    "name": "6_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/6_23.11.26-28.11.26.pdf"
  },
  {
    "id": 102,
    "name": "1_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/1_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 103,
    "name": "2_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/2_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 104,
    "name": "3_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/3_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 105,
    "name": "4_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/4_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 106,
    "name": "5_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/5_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 107,
    "name": "6_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/6_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 108,
    "name": "1_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/1_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 109,
    "name": "2_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/2_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 110,
    "name": "3_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/3_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 111,
    "name": "4_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/4_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 112,
    "name": "4_28.09.2026-03.10.2026_rectif",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "28.09.2026-03.10.2026",
    "corrected": true,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/4_28.09.2026-03.10.2026_rectif.pdf"
  },
  {
    "id": 113,
    "name": "5_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/5_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 114,
    "name": "6_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/6_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 115,
    "name": "1_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/1_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 116,
    "name": "2_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/2_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 117,
    "name": "3_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/3_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 118,
    "name": "4_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/4_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 119,
    "name": "5_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/5_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 120,
    "name": "6_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/6_30.11.2026-05.12.2026.pdf"
  }
];
