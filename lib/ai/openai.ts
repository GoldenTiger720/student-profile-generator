import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Generate embedding vector for text using OpenAI's text-embedding-3-small model
 */
export async function generateEmbedding(text: string): Promise<number[]> {
  try {
    const response = await openai.embeddings.create({
      model: 'text-embedding-3-small',
      input: text,
    });
    return response.data[0].embedding;
  } catch (error) {
    console.error('Error generating embedding:', error);
    throw error;
  }
}

/**
 * Calculate cosine similarity between two embedding vectors
 * Returns a value between 0 and 1, where 1 means identical
 */
export function cosineSimilarity(vecA: number[], vecB: number[]): number {
  if (vecA.length !== vecB.length) {
    throw new Error('Vectors must have the same length');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  const magnitude = Math.sqrt(normA) * Math.sqrt(normB);
  if (magnitude === 0) return 0;

  return dotProduct / magnitude;
}

/**
 * Calculate match score between job description and candidate profile
 * Returns percentage (0-100)
 */
export async function calculateMatchScore(
  jobDescription: string,
  jobRequiredSkills: string[],
  candidateCV: string,
  candidateSkills: string[],
  motivationLetter?: string
): Promise<{
  totalScore: number;
  embeddingScore: number;
  skillScore: number;
  feedback: string;
}> {
  // Combine job information
  const jobText = `${jobDescription}\n\nRequired Skills: ${jobRequiredSkills.join(', ')}`;

  // Combine candidate information
  let candidateText = `${candidateCV}\n\nSkills: ${candidateSkills.join(', ')}`;
  if (motivationLetter) {
    candidateText += `\n\nMotivation Letter: ${motivationLetter}`;
  }

  // Generate embeddings
  const [jobEmbedding, candidateEmbedding] = await Promise.all([
    generateEmbedding(jobText),
    generateEmbedding(candidateText),
  ]);

  // Calculate embedding similarity (0-100 scale)
  const similarity = cosineSimilarity(jobEmbedding, candidateEmbedding);
  const embeddingScore = Math.round(similarity * 100);

  // Calculate rule-based skill matching score
  const matchedSkills = candidateSkills.filter(skill =>
    jobRequiredSkills.some(reqSkill =>
      reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(reqSkill.toLowerCase())
    )
  );
  const skillScore = jobRequiredSkills.length > 0
    ? Math.round((matchedSkills.length / jobRequiredSkills.length) * 100)
    : 0;

  // Combined score: 60% embedding + 40% skill matching
  const totalScore = Math.round(embeddingScore * 0.6 + skillScore * 0.4);

  // Generate feedback using OpenAI
  const feedback = await generateFeedback(
    totalScore,
    embeddingScore,
    skillScore,
    matchedSkills,
    jobRequiredSkills,
    candidateSkills
  );

  return {
    totalScore,
    embeddingScore,
    skillScore,
    feedback,
  };
}

/**
 * Generate personalized feedback for candidate using OpenAI
 */
async function generateFeedback(
  totalScore: number,
  embeddingScore: number,
  skillScore: number,
  matchedSkills: string[],
  requiredSkills: string[],
  candidateSkills: string[]
): Promise<string> {
  const missingSkills = requiredSkills.filter(
    skill => !matchedSkills.some(matched =>
      matched.toLowerCase().includes(skill.toLowerCase()) ||
      skill.toLowerCase().includes(matched.toLowerCase())
    )
  );

  const prompt = `Generate a concise, professional feedback message for a job applicant based on their application analysis:

Total Match Score: ${totalScore}%
Profile Similarity Score: ${embeddingScore}%
Required Skills Match: ${skillScore}%

Matched Skills: ${matchedSkills.join(', ') || 'None'}
Missing Required Skills: ${missingSkills.join(', ') || 'None'}
Candidate Skills: ${candidateSkills.join(', ')}

Provide a 2-3 sentence feedback that:
1. Acknowledges their application
2. Highlights their strengths if score >= 60, or areas for improvement if score < 60
3. Is encouraging and professional

Keep it brief and actionable.`;

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a professional HR assistant providing constructive feedback to job applicants.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 200,
    });

    return response.choices[0].message.content || 'Thank you for your application. We will review it carefully.';
  } catch (error) {
    console.error('Error generating feedback:', error);
    // Fallback feedback
    if (totalScore >= 80) {
      return 'Your profile shows excellent alignment with this position. Your skills and experience match our requirements very well.';
    } else if (totalScore >= 60) {
      return 'Your profile shows good potential for this role. While you meet many of our requirements, consider highlighting relevant experience in the missing areas.';
    } else {
      return 'Thank you for your interest. We recommend gaining more experience in the required skills to strengthen your application for similar positions.';
    }
  }
}
