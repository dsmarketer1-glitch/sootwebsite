import { NextResponse } from 'next/server';

// System prompts for each tool
const TOOL_PROMPTS = {
    1: `You are a digital marketing career salary advisor for the Indian market. Given the user's current role, experience, salary, city, and career ambition, provide:
1. Current market salary range for their role
2. A 3-year progression roadmap with exact roles, salary ranges, and skills needed at each stage
3. Top 3 skills to learn RIGHT NOW to maximize salary growth
4. Realistic timeline to reach their ambition
Format with clear headers, bullet points, and specific numbers in INR.`,

    2: `You are an expert SEO keyword research assistant. Given a business topic, target audience, and content type, provide:
1. 15-20 keyword ideas organized by search intent (informational, commercial, transactional)
2. For each keyword: estimated difficulty (Low/Medium/High), monthly search volume range, and a content angle
3. 3 long-tail keyword clusters for quick wins
4. 2 content gap opportunities competitors likely miss
Format as a structured table with clear categories.`,

    3: `You are a paid advertising budget strategist for the Indian market. Given monthly budget, campaign goal, industry, and average order value, provide:
1. Recommended platform split (Meta vs Google vs others) with percentages and reasoning
2. Expected CPM, CPC, and CPA ranges for each platform in INR
3. Realistic monthly outcome estimates (impressions, clicks, leads/sales)
4. Budget optimization tips specific to the industry
5. Red flags to watch for
Format with clear tables and actionable recommendations.`,

    4: `You are a Meta Ads audience targeting expert for the Indian market. Given a product description, target customer profile, and campaign objective, provide:
5 detailed audience targeting stacks, each with:
1. Audience name and description
2. Detailed targeting parameters (demographics, interests, behaviors)
3. Estimated audience size range
4. Recommended ad angle/hook for this audience
5. Budget allocation suggestion (% of total)
Also include 2 lookalike audience recommendations and 1 retargeting strategy.`,

    5: `You are a social media profile optimization expert. Given a platform, bio text, recent captions, and profile goal, provide:
1. Overall profile score (X/100) with breakdown by: Bio effectiveness, Content quality, Engagement potential, Discoverability
2. Specific issues found with examples from their content
3. A complete rewritten bio optimized for their goal
4. 5 specific content improvements with before/after examples
5. Growth strategy for the next 30 days
Be honest and direct — point out what's not working.`,

    6: `You are a social media content strategist. Given a brand name, industry, content goal, posting frequency, and key topics, provide:
A complete 30-day content calendar with:
1. For each post: Day, Platform, Content Type (carousel, reel, story, static), Topic, Caption (full), Hashtags (10-15), Best posting time
2. Content mix breakdown (educational, entertaining, promotional, community)
3. 4 content series/themes to maintain consistency
4. Engagement tactics for each week
Format as a structured weekly calendar.`,

    7: `You are a social media visual content designer. Given a platform, post topic, visual style, and brand color, provide:
1. A detailed AI image generation prompt (for tools like Midjourney/DALL-E) that will create a professional post image
2. Full post caption with emojis and formatting
3. 15 relevant hashtags organized by reach (5 broad, 5 medium, 5 niche)
4. Alternative caption for A/B testing
5. Story/Reel hook idea related to this post`,

    8: `You are a digital marketing career counselor. Given current status, target role, timeline, and available learning hours, provide:
1. Honest assessment of the goal's feasibility within the timeline
2. Step-by-step roadmap broken into monthly milestones
3. Exact skills to learn in order of priority (with specific tools for each)
4. 3 portfolio projects to build (with descriptions)
5. Job search strategy for the target role
6. Salary expectations at each stage
Be realistic and specific — avoid generic advice.`,

    9: `You are a competitive content analysis expert. Given a brand name and competitor names in their industry, provide:
1. Estimated content strategy for each competitor (platforms, frequency, themes, formats)
2. Their apparent strengths and weaknesses
3. Content gaps — topics none of the competitors are covering well
4. 5 specific content ideas that would differentiate the brand
5. Recommended content pillars based on the competitive landscape
6. Quick-win opportunities for the next 30 days`,

    10: `You are an email marketing copywriting expert. Given campaign type, target audience, main offer/topic, and tone, provide:
20 email subject lines organized by:
1. Curiosity-driven (5 lines)
2. Urgency-driven (5 lines)
3. Benefit-driven (5 lines)
4. Question-based (5 lines)
For each: the psychological trigger used, predicted open rate range, and an A/B test pair variant.
Also include 3 preview text suggestions.`,
};

// Map tool IDs to their AI provider
const TOOL_PROVIDERS = {
    1: 'claude', 2: 'gemini', 3: 'openai', 4: 'claude', 5: 'gemini',
    6: 'openai', 7: 'claude', 8: 'claude', 9: 'gemini', 10: 'openai',
};

async function callClaude(systemPrompt, userMessage) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey || apiKey === 'sk-ant-your-key-here') {
        throw new Error('ANTHROPIC_API_KEY not configured. Add it to .env.local');
    }

    const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 2048,
            system: systemPrompt,
            messages: [{ role: 'user', content: userMessage }],
        }),
    });

    if (!res.ok) {
        const err = await res.text();
        throw new Error(`Claude API error: ${res.status} — ${err}`);
    }

    const data = await res.json();
    return data.content[0].text;
}

async function callOpenAI(systemPrompt, userMessage) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey || apiKey === 'sk-your-key-here') {
        throw new Error('OPENAI_API_KEY not configured. Add it to .env.local');
    }

    const res = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
            model: 'gpt-4o-mini',
            max_tokens: 2048,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userMessage },
            ],
        }),
    });

    if (!res.ok) {
        const err = await res.text();
        throw new Error(`OpenAI API error: ${res.status} — ${err}`);
    }

    const data = await res.json();
    return data.choices[0].message.content;
}

async function callGemini(systemPrompt, userMessage) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'your-key-here') {
        throw new Error('GEMINI_API_KEY not configured. Add it to .env.local');
    }

    const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ parts: [{ text: userMessage }] }],
                generationConfig: { maxOutputTokens: 2048 },
            }),
        }
    );

    if (!res.ok) {
        const err = await res.text();
        throw new Error(`Gemini API error: ${res.status} — ${err}`);
    }

    const data = await res.json();
    return data.candidates[0].content.parts[0].text;
}

export async function POST(request) {
    try {
        const { toolId, formData } = await request.json();

        if (!toolId || !formData) {
            return NextResponse.json({ error: 'Missing toolId or formData' }, { status: 400 });
        }

        const systemPrompt = TOOL_PROMPTS[toolId];
        const provider = TOOL_PROVIDERS[toolId];

        if (!systemPrompt || !provider) {
            return NextResponse.json({ error: 'Invalid tool ID' }, { status: 400 });
        }

        // Build the user message from form data
        const userMessage = Object.entries(formData)
            .map(([key, value]) => `${key}: ${value}`)
            .join('\n');

        let result;
        switch (provider) {
            case 'claude':
                result = await callClaude(systemPrompt, userMessage);
                break;
            case 'openai':
                result = await callOpenAI(systemPrompt, userMessage);
                break;
            case 'gemini':
                result = await callGemini(systemPrompt, userMessage);
                break;
        }

        return NextResponse.json({ result });
    } catch (error) {
        console.error('Tool API error:', error);
        return NextResponse.json(
            { error: error.message || 'Something went wrong' },
            { status: 500 }
        );
    }
}
