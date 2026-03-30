import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const openai = new OpenAI({ baseURL: "https://api.deepseek.com/v1", apiKey: process.env.OPENAI_API_KEY });
    const { monthlyIncome, expenseCategories, receiptData, timePeriod, housing, transportation, food, utilities, notes } = await req.json();

    const income = Number(monthlyIncome) || 0;
    const hous = Number(housing) || 0;
    const trans = Number(transportation) || 0;
    const fd = Number(food) || 0;
    const util = Number(utilities) || 0;
    const totalKnown = hous + trans + fd + util;
    const monthlySurplus = income - totalKnown;

    const prompt = `You are an expert forensic accountant and personal finance analyst. Generate a comprehensive expense audit report.

**Financial Profile:**
${monthlyIncome ? `Monthly Income: $${Number(monthlyIncome).toLocaleString()}` : "Monthly Income: Not specified"}
Audit Period: ${timePeriod || "Last 3 Months"}
${housing ? `Housing: $${Number(housing).toLocaleString()}/mo` : "Housing: Not specified"}
${transportation ? `Transportation: $${Number(transportation).toLocaleString()}/mo` : "Transportation: Not specified"}
${food ? `Food & Groceries: $${Number(food).toLocaleString()}/mo` : "Food: Not specified"}
${utilities ? `Utilities: $${Number(utilities).toLocaleString()}/mo` : "Utilities: Not specified"}
${expenseCategories ? `Additional Categories:\n${expenseCategories}` : ""}
${receiptData ? `Receipt / Transaction Data:\n${receiptData}` : ""}
${notes ? `Notes: ${notes}` : ""}

${income > 0 ? `Total Known Expenses: $${totalKnown.toLocaleString()}/mo` : ""}
${income > 0 ? `Known Monthly Surplus: $${monthlySurplus.toLocaleString()}` : ""}
${income > 0 ? `Savings Rate (known expenses only): ${((monthlySurplus/income)*100).toFixed(1)}%` : ""}

Generate a comprehensive expense audit report in markdown:

## Expense Audit Report

### 1. Spending Summary
- Total monthly income
- Breakdown of all expense categories
- 50/30/20 rule compliance assessment
- Housing affordability check (target: &lt;28% of gross income)

### 2. Expense Category Deep Dive
- Housing: Reasonableness vs. market rates
- Transportation: Cost per mile analysis
- Food: Restaurant vs. grocery split
- Utilities: Above/below average assessment
- Subscriptions: Audit of recurring charges
- Discretionary spending patterns

### 3. Red Flag Detection
- Unexplained spending gaps
- Duplicate subscriptions
- Hidden fees and charges
- Overspending indicators
- Lifestyle creep signals

### 4. Receipt & Transaction Analysis
- ${receiptData ? "Anomalies identified from transaction data" : "No transaction data provided for deep analysis"}
- Recurring vs. one-time expenses
- Seasonal spending patterns

### 5. Savings Opportunities
- Top 5 categories where you can cut
- Specific actionable recommendations
- Estimated monthly savings potential
- Annual savings projection

### 6. Budget Framework
- Recommended budget allocation
- Envelope budgeting suggestions
- Zero-based budgeting approach
- Guardrails and triggers

### 7. Financial Health Score
- Overall spending health rating
- Emergency fund adequacy
- Debt-to-income assessment
- Spending discipline score

### 8. Action Items
- Top 10 immediate actions
- Category-specific optimization tips
- Subscription audit checklist
- Monthly tracking system setup

Format as clean markdown with tables and bullet points. Be specific with dollar amounts.`;

    const completion = await openai.chat.completions.create({ model: "deepseek-chat", messages: [{ role: "user", content: prompt }], temperature: 0.7, max_tokens: 2800 });
    return NextResponse.json({ output: completion.choices[0].message.content });
  } catch (error: unknown) {
    console.error("Error:", error);
    return NextResponse.json({ error: "Generation failed" }, { status: 500 });
  }
}
