export const EXPENSE_CATEGORIES = [
    { id: 'food', name: 'Food & Dining', icon: '🍔' },
    { id: 'groceries', name: 'Groceries', icon: '🛒' },
    { id: 'snacks', name: 'Snacks & Sweets', icon: '🍿' },
    { id: 'clothing', name: 'Shopping & Clothing', icon: '👕' },
    { id: 'travel', name: 'Travel & Transport', icon: '🚗' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬' },
    { id: 'recharge', name: 'Mobile & Recharge', icon: '📱' },
    { id: 'personal-care', name: 'Personal Care', icon: '🧴' },
    { id: 'household', name: 'Household', icon: '🏠' },
    { id: 'electronics', name: 'Electronics', icon: '🔌' },
    { id: 'beverages', name: 'Beverages', icon: '🥤' },
    { id: 'uncategorized', name: 'Uncategorized', icon: '❓' }
] as const;

export type ExpenseCategory =
    typeof EXPENSE_CATEGORIES[number]['id'];

const CATEGORY_RULES: {
    category: ExpenseCategory;
    keywords: string[];
}[] = [
        {
            category: 'food',
            keywords: [
                'paranthe', 'paratha', 'momo', 'momos',
                'chowmein', 'pizza', 'cheese', 'junk food',
                'fries'
            ]
        },
        {
            category: 'groceries',
            keywords: [
                'sauce', 'chilli powder', 'red chilli powder'
            ]
        },
        {
            category: 'snacks',
            keywords: ['laddoo', 'laddu', 'chips']
        },
        {
            category: 'clothing',
            keywords: [
                't-shirt', 'tshirt', 'kurti', 'cap'
            ]
        },
        {
            category: 'travel',
            keywords: ['return to home']
        },
        {
            category: 'entertainment',
            keywords: ['movie']
        },
        {
            category: 'recharge',
            keywords: ['airtel', 'recharge']
        },
        {
            category: 'personal-care',
            keywords: ['body wash', 'facewash']
        },
        {
            category: 'household',
            keywords: ['bathroom shelf', 'shelf']
        },
        {
            category: 'electronics',
            keywords: ['mobile case', 'charger']
        },
        {
            category: 'beverages',
            keywords: ['coconut water']
        }
    ];

export function suggestCategory(
    description: string
): ExpenseCategory | null {

    const text = description.toLowerCase().trim();

    if (!text) return null;

    const matches = new Set<ExpenseCategory>();

    CATEGORY_RULES.forEach(rule => {
        if (
            rule.keywords.some(keyword => text.includes(keyword))
        ) {
            matches.add(rule.category);
        }
    });

    // Assign automatically only when one category matches.
    // Mixed purchases must be reviewed manually.
    return matches.size === 1
        ? [...matches][0]
        : null;
}