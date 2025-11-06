import { NextRequest, NextResponse } from 'next/server';
import { extractLinkedInProfile, validateLinkedInUrl } from '@/lib/linkedin-scraper';
import { enhanceResumeContent } from '@/lib/ai-processor';
import { GenerateResumeRequest, ResumeData } from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body: GenerateResumeRequest = await request.json();
    const { linkedinUrl, template, useAI = true } = body;

    if (!linkedinUrl) {
      return NextResponse.json(
        { success: false, error: 'LinkedIn URL is required' },
        { status: 400 }
      );
    }

    if (!validateLinkedInUrl(linkedinUrl)) {
      return NextResponse.json(
        { success: false, error: 'Invalid LinkedIn URL format' },
        { status: 400 }
      );
    }

    // Extract LinkedIn profile
    const profile = await extractLinkedInProfile(linkedinUrl);

    // Enhance content with AI if requested
    let enhancedContent;
    if (useAI) {
      try {
        enhancedContent = await enhanceResumeContent(profile);
      } catch (error) {
        console.error('AI enhancement failed, using original content:', error);
        enhancedContent = {
          summary: profile.about || '',
          experiences: profile.experience
        };
      }
    }

    const resumeData: ResumeData = {
      profile,
      template: template || 'professional',
      enhancedContent
    };

    return NextResponse.json({
      success: true,
      data: resumeData
    });
  } catch (error) {
    console.error('Error in generate-resume API:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to generate resume' 
      },
      { status: 500 }
    );
  }
}
