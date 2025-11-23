import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { RegenerateSectionRequest } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const sectionGuidelines: Record<string, string> = {
  overview: 'Include feature name, document metadata, and a 2-3 paragraph executive summary.',
  problemStatement: 'Elaborate on user pain, current state limitations, and evidence. Be specific and data-driven.',
  goalsAndMetrics: 'Define primary goal, secondary goals, specific measurable success criteria, and explicit non-goals.',
  personasAndUseCases: 'Detail target personas and describe 3-4 key use cases with user flows.',
  proposedSolution: 'Provide comprehensive solution overview, key capabilities, and user experience details.',
  requirements: 'List functional requirements (P0/P1/P2), non-functional requirements, edge cases, and error handling.',
  technicalConsiderations: 'Discuss architecture, dependencies, data requirements, APIs, and scalability.',
  launchPlan: 'Define rollout strategy, experiments, success criteria for full launch, and documentation needs.',
  risksAndMitigations: 'Identify 4-6 key risks with specific mitigation strategies across technical, adoption, and business dimensions.',
  timeline: 'Outline key milestones with timeframes, dependencies, sequencing, and critical path items.',
};

function buildRegeneratePrompt(request: RegenerateSectionRequest): string {
  const { sectionName, additionalContext, currentPRD, originalFormData } = request;
  const guidelines = sectionGuidelines[sectionName] || '';

  return `You are an experienced Senior Product Manager revising a section of a PRD.

**Original Feature Context:**
- Feature Name: ${originalFormData.featureName}
- Problem: ${originalFormData.problemStatement}
- Target Persona: ${originalFormData.targetPersona}
- Solution: ${originalFormData.proposedSolution}
- Success Metrics: ${originalFormData.successMetrics}
- Constraints: ${originalFormData.constraints}

**Current PRD Overview (for context):**
${currentPRD.overview}

**Section to Regenerate:** ${sectionName}

**Current Version:**
${currentPRD[sectionName]}

${additionalContext ? `**Additional Context/Requirements:**\n${additionalContext}` : '**Task:** Improve and expand this section with more detail and clarity.'}

**Guidelines for this section:**
${guidelines}

Generate an improved version of this section that:
1. Incorporates any additional context provided
2. Maintains consistency with the rest of the PRD
3. Provides appropriate detail and specificity
4. Uses markdown formatting (bullet points, bold text, tables where appropriate)
5. Is professional yet conversational in tone

Return ONLY the markdown text for this section, no JSON wrapper, no section title, just the content.`;
}

export async function POST(request: NextRequest) {
  try {
    const data: RegenerateSectionRequest = await request.json();

    if (!data.sectionName || !data.currentPRD || !data.originalFormData) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const prompt = buildRegeneratePrompt(data);

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'system',
          content: 'You are an expert Product Manager who writes clear, comprehensive PRD sections. You respond with markdown-formatted content only.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    });

    const section = completion.choices[0].message.content?.trim() || '';

    return NextResponse.json({
      section,
      tokensUsed: completion.usage?.total_tokens,
    });
  } catch (error: any) {
    console.error('Error regenerating section:', error);
    
    if (error?.status === 401) {
      return NextResponse.json(
        { error: 'Invalid API key' },
        { status: 401 }
      );
    }
    
    if (error?.status === 429) {
      return NextResponse.json(
        { error: 'Rate limit exceeded' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to regenerate section' },
      { status: 500 }
    );
  }
}

