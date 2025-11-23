import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { PRDFormData } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const templatePrompts = {
  feature_launch: `You are generating a PRD for a new feature launch. This is for new product capabilities, feature enhancements, or user-facing functionality.

Focus on:
- User experience and adoption strategy
- Clear functional requirements prioritized as P0/P1/P2
- Specific, measurable success metrics
- User personas with relevant context
- Key use cases with step-by-step flows
- Technical architecture implications
- Phased rollout strategy
- Identified risks with mitigation strategies`,

  platform_capability: `You are generating a PRD for a platform capability (API, SDK, infrastructure, or developer tool).

Focus on:
- Developer experience and API design
- Technical specifications and contracts
- Authentication and security model
- Reliability mechanisms (retries, idempotency)
- Integration patterns and examples
- Rate limiting and scalability
- Developer documentation needs
- API versioning and backwards compatibility`,

  integration: `You are generating a PRD for a third-party integration, connector, or partnership feature.

Focus on:
- Integration architecture (API-based, native, middleware)
- Data sync strategy and frequency
- Authentication method (OAuth, API keys)
- Field mapping and data transformation
- Error handling and retry logic
- Setup and configuration workflow
- Bidirectional sync considerations
- Third-party API limitations and quotas`,

  experiment: `You are generating a PRD for an experiment or A/B test to validate a hypothesis.

Focus on:
- Clear hypothesis being tested
- Control vs treatment description
- Primary metric with baseline and target
- Secondary and guardrail metrics
- Statistical significance threshold
- Randomization strategy and sample size
- Instrumentation requirements
- Decision criteria based on results`,
};

function buildPrompt(data: PRDFormData): string {
  const templateContext = templatePrompts[data.templateType];
  
  return `You are an experienced Senior Product Manager with expertise in writing comprehensive, well-structured Product Requirements Documents (PRDs). ${templateContext}

Generate a complete PRD based on the following information:

**Feature Name:** ${data.featureName}

**Problem Statement:**
${data.problemStatement}

**Target User Persona:**
${data.targetPersona}

**Proposed Solution:**
${data.proposedSolution}

**Success Metrics:**
${data.successMetrics}

**Constraints:**
${data.constraints}

${data.competitiveContext ? `**Competitive Context:**\n${data.competitiveContext}\n` : ''}
${data.userResearch ? `**User Research:**\n${data.userResearch}\n` : ''}
${data.technicalConsiderations ? `**Technical Considerations:**\n${data.technicalConsiderations}\n` : ''}
${data.dependencies ? `**Dependencies:**\n${data.dependencies}\n` : ''}
${data.openQuestions ? `**Open Questions:**\n${data.openQuestions}\n` : ''}

Generate a comprehensive PRD with the following 10 sections. Return ONLY valid JSON in this exact format:

{
  "overview": "Section content here",
  "problemStatement": "Section content here",
  "goalsAndMetrics": "Section content here",
  "personasAndUseCases": "Section content here",
  "proposedSolution": "Section content here",
  "requirements": "Section content here",
  "technicalConsiderations": "Section content here",
  "launchPlan": "Section content here",
  "risksAndMitigations": "Section content here",
  "timeline": "Section content here"
}

Guidelines for each section:

1. **Overview**: Include feature name, document metadata, and a 2-3 paragraph executive summary that captures the essence of the feature.

2. **Problem Statement**: Elaborate on the user pain, current state limitations, and evidence supporting this problem. Be specific and data-driven where possible.

3. **Goals and Success Metrics**: Define the primary goal, 2-3 secondary goals, specific measurable success criteria with targets, and explicit non-goals (what's out of scope).

4. **User Personas and Use Cases**: Detail the target personas with relevant context, and describe 3-4 key use cases with user flows showing how they'll interact with the feature.

5. **Proposed Solution**: Provide a comprehensive overview of the solution, list key capabilities in detail, and describe the user experience with specific interaction patterns.

6. **Requirements**: List functional requirements prioritized as P0 (must-have), P1 (should-have), and P2 (nice-to-have). Include non-functional requirements (performance, scalability, security). Cover edge cases and error handling.

7. **Technical Considerations**: Discuss architecture implications, system dependencies, data requirements and schemas, API contracts if relevant, and scalability considerations.

8. **Launch Plan**: Define the rollout strategy (phased launch, feature flags, etc.), describe any planned experiments, set success criteria for full launch, and outline training or documentation needs.

9. **Risks and Mitigations**: Identify 4-6 key risks across technical, user adoption, and business dimensions. For each risk, provide specific mitigation strategies.

10. **Timeline and Milestones**: Outline key milestones with estimated timeframes, identify dependencies and sequencing, and note any critical path items.

Write in a professional yet conversational tone. Use markdown formatting (bullet points, bold text, tables where appropriate). Be specific and actionable. Each section should be substantial (100-300 words depending on complexity).

Return ONLY the JSON object with no additional text or explanation.`;
}

export async function POST(request: NextRequest) {
  const startTime = Date.now();

  try {
    const data: PRDFormData = await request.json();

    // Validate required fields
    if (!data.featureName || !data.problemStatement || !data.targetPersona || 
        !data.proposedSolution || !data.successMetrics || !data.constraints) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = buildPrompt(data);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert Product Manager who writes clear, comprehensive PRDs. You always respond with valid JSON only, no additional text.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 4000,
    });

    const responseText = completion.choices[0].message.content?.trim() || '{}';
    
    // Parse the JSON response (handle markdown code fences if present)
    let prd;
    try {
      // Remove markdown code fences if present
      let jsonText = responseText;
      if (jsonText.startsWith('```')) {
        jsonText = jsonText.replace(/^```json?\n?/, '').replace(/\n?```$/, '');
      }
      prd = JSON.parse(jsonText);
    } catch (parseError) {
      console.error('Failed to parse OpenAI response:', responseText);
      return NextResponse.json(
        { error: 'Failed to parse AI response. Please try again.' },
        { status: 500 }
      );
    }

    const generationTimeMs = Date.now() - startTime;

    return NextResponse.json({
      prd,
      generationTimeMs,
      tokensUsed: completion.usage?.total_tokens,
    });
  } catch (error: any) {
    console.error('Error generating PRD:', error);
    
    if (error?.status === 401) {
      return NextResponse.json(
        { error: 'Invalid API key. Please check your OpenAI API configuration.' },
        { status: 401 }
      );
    }
    
    if (error?.status === 429) {
      return NextResponse.json(
        { error: 'Rate limit exceeded. Please try again in a moment.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate PRD. Please try again.' },
      { status: 500 }
    );
  }
}

