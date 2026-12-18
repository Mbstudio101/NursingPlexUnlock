// Combined questions from all scraped exams
import { questions as hesiQuestions } from './questions';
import { atiFundamentals2026 } from './ati-fundamentals-2026';
import { atiMedSurg2026 } from './ati-med-surg-2026';
import { atiPharmacology2026 } from './ati-pharmacology-2026';
import { sp26AdvancedMedSurg } from './sp26-advanced-med-surg';
import { advancedMedSurgHealthWellness } from './advanced-med-surg-health-wellness';
import { advancedMedSurgMCHPS } from './advanced-med-surg-mchps';
import { atiDosageCalculation } from './ati-dosage-calculation';
import { atiDosageCalculation2 } from './ati-dosage-calculation-v2';
import { atiDosageCalculationMaternalNewborn } from './ati-dosage-calculation-maternal-newborn';
import { teasAcademySet20 } from './teas-academy-set20';
import { nur404wObstetricsMaternity } from './nur404w-obstetrics-maternity';
import { adultHealthMedSurg } from './adult-health-med-surg';
import { nclexRnReadinessTest1 } from './nclex-rn-readiness-test-1';
import { nclexRnReadinessTest2 } from './nclex-rn-readiness-test-2';
import { nclexRnReadinessTest3 } from './nclex-rn-readiness-test-3';
import { nclexRnReadinessTest18 } from './nclex-rn-readiness-test-18';

export interface ExamInfo {
  id: string;
  title: string;
  category: string;
  subcategory: string;
  totalQuestions: number;
  scrapedDate: string;
  questions: any[];
  notes?: string;
}

// Debug: Log what we're loading
console.log('Loading exams...');
console.log('HESI questions:', hesiQuestions?.length || 0);
console.log('ATI Fundamentals questions:', atiFundamentals2026?.questions?.length || 0);
console.log('ATI Med-Surg questions:', atiMedSurg2026?.questions?.length || 0);
console.log('ATI Pharmacology questions:', atiPharmacology2026?.questions?.length || 0);
console.log('SP26 Advanced Med-Surg questions:', sp26AdvancedMedSurg?.questions?.length || 0);
console.log('Advanced Med-Surg Health Wellness questions:', advancedMedSurgHealthWellness?.questions?.length || 0);
console.log('Advanced Med-Surg MCHPS questions:', advancedMedSurgMCHPS?.questions?.length || 0);
console.log('ATI Dosage Calculation questions:', atiDosageCalculation?.questions?.length || 0);
console.log('ATI Dosage Calculation V2 questions:', atiDosageCalculation2?.questions?.length || 0);
console.log('ATI Dosage Calculation Maternal Newborn questions:', atiDosageCalculationMaternalNewborn?.questions?.length || 0);
console.log('TEAS Academy Set 20 questions:', teasAcademySet20?.questions?.length || 0);
console.log('NUR404W Obstetrics Maternity questions:', nur404wObstetricsMaternity?.questions?.length || 0);
console.log('Adult Health Med-Surg questions:', adultHealthMedSurg?.questions?.length || 0);
console.log('NCLEX-RN Readiness Test 1 questions:', nclexRnReadinessTest1?.questions?.length || 0);
console.log('NCLEX-RN Readiness Test 2 questions:', nclexRnReadinessTest2?.questions?.length || 0);
console.log('NCLEX-RN Readiness Test 3 questions:', nclexRnReadinessTest3?.questions?.length || 0);
console.log('NCLEX-RN Readiness Test 18 questions:', nclexRnReadinessTest18?.questions?.length || 0);

export const allScrapedExams: ExamInfo[] = [
  {
    id: 'rn-hesi-exit-mcphs',
    title: 'RN HESI Exit Exam - MCPHS',
    category: 'RN Exit',
    subcategory: 'HESI',
    totalQuestions: 127,
    scrapedDate: '2024-01-15',
    questions: hesiQuestions || []
  },
  {
    id: 'rn-ati-fundamentals-2026',
    title: 'ATI RN Fundamentals 2026',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 69,
    scrapedDate: '2024-01-15',
    questions: atiFundamentals2026?.questions || []
  },
  {
    id: 'rn-ati-med-surg-2026',
    title: 'ATI RN Adult Medical Surgical 2026',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 97,
    scrapedDate: '2024-01-15',
    questions: atiMedSurg2026?.questions || []
  },
  {
    id: 'rn-ati-pharmacology-2026',
    title: 'ATI RN Pharmacology 2026',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 70,
    scrapedDate: '2024-01-15',
    questions: atiPharmacology2026?.questions || []
  },
  {
    id: 'rn-sp26-advanced-med-surg',
    title: 'SP26 504W Advanced Med-Surg Proctored Exam (Massachusetts College)',
    category: 'RN',
    subcategory: 'Regular',
    totalQuestions: 40,
    scrapedDate: '2024-01-15',
    questions: sp26AdvancedMedSurg?.questions || []
  },
  {
    id: 'rn-advanced-med-surg-health-wellness',
    title: 'Advanced Med-Surg/Health And Wellness Proctored Exam (MCPHS)',
    category: 'RN',
    subcategory: 'Regular',
    totalQuestions: 50,
    scrapedDate: '2024-01-15',
    questions: advancedMedSurgHealthWellness?.questions || []
  },
  {
    id: 'rn-advanced-med-surg-mchps',
    title: 'Advanced Med Surg Proctored Exam (MCHPS)',
    category: 'RN',
    subcategory: 'Regular',
    totalQuestions: 50,
    scrapedDate: '2024-01-15',
    questions: advancedMedSurgMCHPS?.questions || []
  },
  {
    id: 'rn-ati-dosage-calculation-20240115',
    title: 'ATI Dosage Calculation RN Fundamentals Proctored Assessment 3.2 (2024-01-15)',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 35,
    scrapedDate: '2024-01-15',
    questions: atiDosageCalculation?.questions || []
  },
  {
    id: 'rn-ati-dosage-calculation-20240115-v2',
    title: 'ATI Dosage Calculation RN Fundamentals Assessment 3.2 (2024-01-15 V2)',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 35,
    scrapedDate: '2024-01-15',
    questions: atiDosageCalculation2?.questions || []
  },
  {
    id: 'rn-ati-dosage-calculation-maternal-newborn-20240115',
    title: 'ATI RN Dosage Calculation Maternal Newborn Proctored Assessment 3.2 (2024-01-15)',
    category: 'RN',
    subcategory: 'ATI',
    totalQuestions: 35,
    scrapedDate: '2024-01-15',
    questions: atiDosageCalculationMaternalNewborn?.questions || []
  },
  {
    id: 'rn-nur404w-obstetrics-maternity-20240115',
    title: 'NUR404W MCPHS Obstetrics Maternity Proctored Exam (2024-01-15)',
    category: 'RN',
    subcategory: 'Regular',
    totalQuestions: 54,
    scrapedDate: '2024-01-15',
    questions: nur404wObstetricsMaternity?.questions || []
  },
  {
    id: 'teas-academy-set20-20240115',
    title: 'TEAS Academy Practice Set 20 (2024-01-15)',
    category: 'TEAS',
    subcategory: 'Practice',
    totalQuestions: 15,
    scrapedDate: '2024-01-15',
    questions: teasAcademySet20?.questions || [],
    notes: 'Only 15 of 170 questions are real. Questions 16-170 are scrambled/obfuscated word salad on the source page.'
  },
  {
    id: 'rn-adult-health-med-surg-examplify-20240115',
    title: 'Adult Health Med-Surg Proctored Exam (Examplify) (2024-01-15)',
    category: 'RN',
    subcategory: 'Regular',
    totalQuestions: 49,
    scrapedDate: '2024-01-15',
    questions: adultHealthMedSurg?.questions || []
  },
  {
    id: 'nclex-rn-readiness-test-1-20240115',
    title: 'NCLEX-RN Readiness Test 1 (2024-01-15)',
    category: 'NCLEX',
    subcategory: 'Practice',
    totalQuestions: 150,
    scrapedDate: '2024-01-15',
    questions: nclexRnReadinessTest1?.questions || []
  },
  {
    id: 'nclex-rn-readiness-test-2-20240115',
    title: 'NCLEX-RN Readiness Test 2 (2024-01-15)',
    category: 'NCLEX',
    subcategory: 'Practice',
    totalQuestions: 150,
    scrapedDate: '2024-01-15',
    questions: nclexRnReadinessTest2?.questions || []
  },
  {
    id: 'nclex-rn-readiness-test-3-20240115',
    title: 'NCLEX-RN Readiness Test 3 (2024-01-15)',
    category: 'NCLEX',
    subcategory: 'Practice',
    totalQuestions: 150,
    scrapedDate: '2024-01-15',
    questions: nclexRnReadinessTest3?.questions || []
  },
  {
    id: 'nclex-rn-readiness-test-18-20240115',
    title: 'NCLEX-RN Readiness Test 18 (2024-01-15)',
    category: 'NCLEX',
    subcategory: 'Practice',
    totalQuestions: 208,
    scrapedDate: '2024-01-15',
    questions: nclexRnReadinessTest18?.questions || []
  }
];

console.log('Total exams loaded:', allScrapedExams.length);
console.log('Exams:', allScrapedExams.map(e => `${e.title}: ${e.questions.length} questions`));

export const totalScrapedQuestions = allScrapedExams.reduce((sum, exam) => sum + exam.totalQuestions, 0);
