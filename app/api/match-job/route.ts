import { NextRequest, NextResponse } from 'next/server';
import { calculateMatchScore } from '@/lib/ai/openai';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      jobDescription,
      jobRequiredSkills,
      candidateCV,
      candidateSkills,
      motivationLetter,
    } = body;

    // Validate required fields
    if (!jobDescription || !candidateCV) {
      return NextResponse.json(
        { error: 'Job description and candidate CV are required' },
        { status: 400 }
      );
    }

    // Calculate match score
    const result = await calculateMatchScore(
      jobDescription,
      jobRequiredSkills || [],
      candidateCV,
      candidateSkills || [],
      motivationLetter
    );

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error in match-job API:', error);
    return NextResponse.json(
      { error: 'Failed to calculate match score' },
      { status: 500 }
    );
  }
}
