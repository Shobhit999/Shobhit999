import OpenAI from 'openai';
import { LinkedInProfile, Experience } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function enhanceResumeContent(profile: LinkedInProfile): Promise<{
  summary: string;
  experiences: Experience[];
}> {
  try {
    // If no API key, return original content
    if (!process.env.OPENAI_API_KEY) {
      return {
        summary: profile.about || generateDefaultSummary(profile),
        experiences: profile.experience
      };
    }

    // Generate enhanced professional summary
    const summaryPrompt = `Based on this professional profile, create a compelling 3-4 sentence professional summary for a resume:
    
Name: ${profile.name}
Headline: ${profile.headline}
About: ${profile.about || 'Not provided'}
Experience: ${profile.experience.map(exp => `${exp.title} at ${exp.company}`).join(', ')}
Skills: ${profile.skills.join(', ')}

Write a professional, impactful summary that highlights key strengths and career achievements. Make it ATS-friendly and compelling.`;

    const summaryResponse = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a professional resume writer with expertise in creating compelling, ATS-optimized resume content.'
        },
        {
          role: 'user',
          content: summaryPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 200
    });

    const enhancedSummary = summaryResponse.choices[0]?.message?.content || profile.about || generateDefaultSummary(profile);

    // Enhance experience descriptions
    const enhancedExperiences = await Promise.all(
      profile.experience.map(async (exp) => {
        if (!exp.description && (!exp.achievements || exp.achievements.length === 0)) {
          return exp;
        }

        const expPrompt = `Enhance this job experience for a resume. Make it more impactful and achievement-focused:

Title: ${exp.title}
Company: ${exp.company}
Description: ${exp.description || 'Not provided'}
Achievements: ${exp.achievements?.join(', ') || 'Not provided'}

Provide 3-4 bullet points that are:
- Action-oriented (start with strong verbs)
- Quantified where possible
- Achievement-focused
- ATS-friendly

Return only the bullet points, one per line, starting with a dash.`;

        try {
          const expResponse = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: 'You are a professional resume writer. Create impactful, achievement-focused bullet points.'
              },
              {
                role: 'user',
                content: expPrompt
              }
            ],
            temperature: 0.7,
            max_tokens: 250
          });

          const enhancedAchievements = expResponse.choices[0]?.message?.content
            ?.split('\n')
            .filter(line => line.trim().startsWith('-'))
            .map(line => line.trim().substring(1).trim()) || exp.achievements;

          return {
            ...exp,
            achievements: enhancedAchievements
          };
        } catch (error) {
          console.error('Error enhancing experience:', error);
          return exp;
        }
      })
    );

    return {
      summary: enhancedSummary,
      experiences: enhancedExperiences
    };
  } catch (error) {
    console.error('Error enhancing resume content:', error);
    // Return original content if AI enhancement fails
    return {
      summary: profile.about || generateDefaultSummary(profile),
      experiences: profile.experience
    };
  }
}

function generateDefaultSummary(profile: LinkedInProfile): string {
  const yearsOfExp = profile.experience.length > 0 ? 
    `${profile.experience.length}+ years` : 'Experienced';
  
  return `${yearsOfExp} professional with expertise in ${profile.skills.slice(0, 3).join(', ')}. ${profile.headline}`;
}
