import { Job, User, Education, Experience, Skill, Language, Application } from '../data/types';

/**
 * AI Job Matching Agent
 * This simulates an intelligent system that matches candidates with jobs
 * and provides detailed feedback on applications
 */

interface MatchResult {
  score: number;
  strengths: string[];
  gaps: string[];
  recommendations: string[];
}

/**
 * Calculate match score between candidate profile and job requirements
 */
export function calculateMatchScore(
  job: Job,
  profile: {
    skills: Skill[];
    languages: Language[];
    experience: Experience[];
    education: Education[];
  }
): MatchResult {
  let score = 0;
  const strengths: string[] = [];
  const gaps: string[] = [];
  const recommendations: string[] = [];

  // Skills matching (40% weight)
  const candidateSkills = profile.skills.map(s => s.name.toLowerCase());
  const requiredSkills = job.requiredSkills.map(s => s.toLowerCase());
  const matchedSkills = requiredSkills.filter(skill =>
    candidateSkills.some(cs => cs.includes(skill) || skill.includes(cs))
  );

  const skillScore = (matchedSkills.length / requiredSkills.length) * 40;
  score += skillScore;

  if (matchedSkills.length > 0) {
    strengths.push(`Strong alignment with required technical skills (${matchedSkills.join(', ')})`);
  }

  const missingSkills = requiredSkills.filter(skill =>
    !candidateSkills.some(cs => cs.includes(skill) || skill.includes(cs))
  );

  if (missingSkills.length > 0) {
    gaps.push(`Missing some required skills: ${missingSkills.join(', ')}`);
    recommendations.push(`Consider learning ${missingSkills.slice(0, 2).join(' and ')} to strengthen your profile`);
  }

  // Language matching (20% weight)
  const candidateLanguages = profile.languages.map(l => ({
    name: l.language.toLowerCase(),
    proficiency: l.proficiency
  }));

  let languageScore = 0;
  job.requiredLanguages.forEach(reqLang => {
    const match = candidateLanguages.find(cl =>
      cl.name.includes(reqLang.language.toLowerCase()) ||
      reqLang.language.toLowerCase().includes(cl.name)
    );

    if (match) {
      const proficiencyLevels = ['basic', 'intermediate', 'fluent', 'native'];
      const reqLevel = proficiencyLevels.indexOf(reqLang.proficiency.toLowerCase());
      const candLevel = proficiencyLevels.indexOf(match.proficiency);

      if (candLevel >= reqLevel) {
        languageScore += 20 / job.requiredLanguages.length;
        strengths.push(`${reqLang.language} proficiency meets requirements`);
      } else {
        languageScore += 10 / job.requiredLanguages.length;
        gaps.push(`${reqLang.language} proficiency could be improved`);
      }
    } else {
      gaps.push(`Missing required language: ${reqLang.language}`);
    }
  });
  score += languageScore;

  // Experience matching (30% weight)
  const hasRelevantExperience = profile.experience.some(exp =>
    exp.skills.some(skill => requiredSkills.includes(skill.toLowerCase()))
  );

  if (hasRelevantExperience) {
    score += 25;
    strengths.push('Previous experience demonstrates practical knowledge');
  } else if (profile.experience.length > 0) {
    score += 15;
    strengths.push('Has professional experience, though not directly related');
    recommendations.push('Highlight transferable skills from your previous roles');
  } else {
    score += 5;
    gaps.push('Limited professional experience');
    recommendations.push('Consider internships or personal projects to build experience');
  }

  // Education matching (10% weight)
  const hasRelevantEducation = profile.education.some(edu => {
    const field = edu.fieldOfStudy.toLowerCase();
    return job.title.toLowerCase().split(' ').some(word => field.includes(word));
  });

  if (hasRelevantEducation) {
    score += 10;
    strengths.push('Educational background aligns with the role');
  } else if (profile.education.length > 0) {
    score += 5;
  }

  return {
    score: Math.round(score),
    strengths,
    gaps,
    recommendations
  };
}

/**
 * Analyze application and generate feedback
 */
export async function analyzeApplication(
  application: Partial<Application>,
  job: Job,
  profile: {
    skills: Skill[];
    languages: Language[];
    experience: Experience[];
    education: Education[];
  }
): Promise<{
  status: Application['status'];
  matchScore: number;
  feedback: Application['feedback'];
}> {
  // Simulate AI processing time
  await new Promise(resolve => setTimeout(resolve, 1500));

  const matchResult = calculateMatchScore(job, profile);

  // Analyze motivation letter quality
  const motivationQuality = analyzeMotivation(application.motivation || '');

  // Combine all factors for final decision
  let status: Application['status'];
  const finalScore = matchResult.score;

  if (finalScore >= 75) {
    status = 'matched';
  } else if (finalScore >= 60) {
    status = 'reviewing';
  } else {
    status = 'not-matched';
  }

  // Generate feedback
  const feedback: Application['feedback'] = {
    strengths: [...matchResult.strengths],
    areasForImprovement: [...matchResult.gaps],
    recommendations: [...matchResult.recommendations],
    nextSteps: ''
  };

  if (motivationQuality.isGood) {
    feedback.strengths.push('Clear motivation and enthusiasm for the role');
  } else {
    feedback.areasForImprovement.push('Motivation letter could be more specific about why you\'re interested in this role');
  }

  if (application.availability) {
    feedback.strengths.push('Clear about availability');
  }

  // Set next steps based on status
  if (status === 'matched') {
    feedback.nextSteps = 'Congratulations! Your profile is a great match. The hiring manager will contact you within 3 business days to schedule an interview.';
  } else if (status === 'reviewing') {
    feedback.nextSteps = 'Your application is under review. We will get back to you within 48 hours with a decision.';
  } else {
    feedback.nextSteps = 'Unfortunately, we are looking for candidates with more experience in the required areas for this role. We encourage you to keep developing your skills and apply again in the future.';
  }

  return {
    status,
    matchScore: finalScore,
    feedback
  };
}

/**
 * Analyze motivation letter quality
 */
function analyzeMotivation(motivation: string): { isGood: boolean; reasons: string[] } {
  const reasons: string[] = [];
  let isGood = true;

  if (!motivation || motivation.length < 100) {
    isGood = false;
    reasons.push('Too short');
  }

  if (motivation.length > 1000) {
    reasons.push('Could be more concise');
  }

  // Check for key elements
  const hasCompanyMention = motivation.toLowerCase().includes('company') ||
                            motivation.toLowerCase().includes('team');
  const hasSkillMention = motivation.toLowerCase().includes('skill') ||
                          motivation.toLowerCase().includes('experience');
  const hasEnthusiasm = motivation.toLowerCase().includes('excited') ||
                        motivation.toLowerCase().includes('passionate');

  if (!hasCompanyMention) {
    isGood = false;
    reasons.push('Missing reference to the company or team');
  }

  if (!hasSkillMention) {
    isGood = false;
    reasons.push('Should mention relevant skills or experience');
  }

  if (hasEnthusiasm) {
    reasons.push('Shows enthusiasm');
  }

  return { isGood, reasons };
}

/**
 * Get recommended jobs for a candidate
 */
export function getRecommendedJobs(
  allJobs: Job[],
  profile: {
    skills: Skill[];
    languages: Language[];
    experience: Experience[];
    education: Education[];
  },
  limit: number = 5
): Array<Job & { matchScore: number }> {
  const jobsWithScores = allJobs.map(job => ({
    ...job,
    matchScore: calculateMatchScore(job, profile).score
  }));

  return jobsWithScores
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, limit);
}
