import { NextRequest, NextResponse } from 'next/server';
import { extractLinkedInProfile, validateLinkedInUrl } from '@/lib/linkedin-scraper';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { linkedinUrl } = body;

    if (!linkedinUrl) {
      return NextResponse.json(
        { success: false, error: 'LinkedIn URL is required' },
        { status: 400 }
      );
    }

    if (!validateLinkedInUrl(linkedinUrl)) {
      return NextResponse.json(
        { success: false, error: 'Invalid LinkedIn URL format. Please use format: https://www.linkedin.com/in/username' },
        { status: 400 }
      );
    }

    const profile = await extractLinkedInProfile(linkedinUrl);

    return NextResponse.json({
      success: true,
      data: profile
    });
  } catch (error) {
    console.error('Error in extract-profile API:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: error instanceof Error ? error.message : 'Failed to extract profile' 
      },
      { status: 500 }
    );
  }
}
