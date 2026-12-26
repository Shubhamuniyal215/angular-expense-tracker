import { ExpenseCategory } from './expense-categories';

export interface AugustExpense {
    id: string;
    amount: number;
    description: string;
    category: ExpenseCategory | null;
    month: string;
    sourceRow: number;
}

export const AUGUST_2026_EXPENSES: AugustExpense[] = [
    { id: 'aug-01', amount: -545, description: '', category: null, month: '2026-08', sourceRow: 1 },
    { id: 'aug-02', amount: -565, description: '', category: null, month: '2026-08', sourceRow: 2 },
    { id: 'aug-03', amount: -295, description: 'in Chandigarh', category: null, month: '2026-08', sourceRow: 3 },
    { id: 'aug-04', amount: -256, description: '', category: null, month: '2026-08', sourceRow: 4 },
    { id: 'aug-05', amount: -160, description: '', category: null, month: '2026-08', sourceRow: 5 },
    { id: 'aug-06', amount: -220, description: '', category: null, month: '2026-08', sourceRow: 6 },
    { id: 'aug-07', amount: -230, description: '', category: null, month: '2026-08', sourceRow: 7 },
    { id: 'aug-08', amount: -788, description: 'shankar paranthe, body wash', category: null, month: '2026-08', sourceRow: 8 },
    { id: 'aug-09', amount: -335, description: '', category: null, month: '2026-08', sourceRow: 9 },
    { id: 'aug-10', amount: -948, description: 'red tshirt for me and for shiksha didi', category: 'clothing', month: '2026-08', sourceRow: 10 },
    { id: 'aug-11', amount: -250, description: '', category: null, month: '2026-08', sourceRow: 11 },
    { id: 'aug-12', amount: -305, description: '', category: null, month: '2026-08', sourceRow: 12 },
    { id: 'aug-13', amount: -1390, description: 'return to home', category: 'travel', month: '2026-08', sourceRow: 13 },
    { id: 'aug-14', amount: -555, description: 'besan laddoo', category: 'snacks', month: '2026-08', sourceRow: 14 },
    { id: 'aug-15', amount: -400, description: 'cheese safale momo chowmin for home', category: 'food', month: '2026-08', sourceRow: 15 },
    { id: 'aug-16', amount: -1927, description: 'movie batwara 1947', category: 'entertainment', month: '2026-08', sourceRow: 16 },
    { id: 'aug-17', amount: -120, description: '', category: null, month: '2026-08', sourceRow: 17 },
    { id: 'aug-18', amount: -344, description: '', category: null, month: '2026-08', sourceRow: 18 },
    { id: 'aug-19', amount: -1741, description: 'blinkit sauce facewash fresh fries', category: null, month: '2026-08', sourceRow: 19 },
    { id: 'aug-20', amount: 0, description: '', category: null, month: '2026-08', sourceRow: 20 },
    { id: 'aug-21', amount: -1134, description: 'mummy airtel recharge', category: 'recharge', month: '2026-08', sourceRow: 21 },
    { id: 'aug-22', amount: -1511, description: 'junk food for wife and sisters', category: 'food', month: '2026-08', sourceRow: 22 },
    { id: 'aug-23', amount: -437, description: 'sharad cap for tehrwi and red chilli powder', category: null, month: '2026-08', sourceRow: 23 },
    { id: 'aug-24', amount: 0, description: '', category: null, month: '2026-08', sourceRow: 24 },
    { id: 'aug-25', amount: -359, description: 'blinkit chips', category: 'snacks', month: '2026-08', sourceRow: 25 },
    { id: 'aug-26', amount: -120, description: '', category: null, month: '2026-08', sourceRow: 26 },
    { id: 'aug-27', amount: -570, description: 'coconut water for papa', category: 'beverages', month: '2026-08', sourceRow: 27 },
    { id: 'aug-28', amount: -1732, description: 'cap, mobile cases, mobile charger, bathroom shelf', category: null, month: '2026-08', sourceRow: 28 },
    { id: 'aug-29', amount: -375, description: 'kurti for wife', category: 'clothing', month: '2026-08', sourceRow: 29 },
    { id: 'aug-30', amount: -140, description: '', category: null, month: '2026-08', sourceRow: 30 }
];