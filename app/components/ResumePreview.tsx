'use client';

import { ResumeData } from '@/types';
import { formatDate, calculateDuration } from '@/lib/pdf-generator';
import jsPDF from 'jspdf';

interface ResumePreviewProps {
  resumeData: ResumeData;
}

export default function ResumePreview({ resumeData }: ResumePreviewProps) {
  const { profile, enhancedContent, template } = resumeData;

  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 20;
    let yPosition = margin;

    // Helper function to add text with word wrap
    const addText = (text: string, fontSize: number, isBold: boolean = false, color: string = '#000000') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', isBold ? 'bold' : 'normal');
      doc.setTextColor(color);
      
      const lines = doc.splitTextToSize(text, pageWidth - 2 * margin);
      
      // Check if we need a new page
      if (yPosition + (lines.length * fontSize * 0.5) > pageHeight - margin) {
        doc.addPage();
        yPosition = margin;
      }
      
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * fontSize * 0.5 + 3;
    };

    const addSpace = (space: number) => {
      yPosition += space;
    };

    // Header - Name and Contact
    doc.setFontSize(24);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor('#1e40af');
    doc.text(profile.name, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(12);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor('#4b5563');
    doc.text(profile.headline, margin, yPosition);
    yPosition += 6;

    if (profile.location) {
      doc.setFontSize(10);
      doc.text(profile.location, margin, yPosition);
      yPosition += 8;
    }

    // Line separator
    doc.setDrawColor('#e5e7eb');
    doc.line(margin, yPosition, pageWidth - margin, yPosition);
    yPosition += 8;

    // Professional Summary
    if (enhancedContent?.summary) {
      addText('PROFESSIONAL SUMMARY', 14, true, '#1e40af');
      addSpace(2);
      addText(enhancedContent.summary, 10, false, '#374151');
      addSpace(6);
    }

    // Experience
    if (profile.experience && profile.experience.length > 0) {
      addText('EXPERIENCE', 14, true, '#1e40af');
      addSpace(2);

      const experiences = enhancedContent?.experiences || profile.experience;
      
      experiences.forEach((exp, index) => {
        // Check if we need a new page
        if (yPosition > pageHeight - 60) {
          doc.addPage();
          yPosition = margin;
        }

        addText(exp.title, 11, true, '#000000');
        yPosition -= 2;
        
        const companyLine = `${exp.company}${exp.location ? ` | ${exp.location}` : ''}`;
        addText(companyLine, 10, false, '#4b5563');
        yPosition -= 2;
        
        const dateRange = `${formatDate(exp.startDate)} - ${exp.current ? 'Present' : formatDate(exp.endDate)}`;
        addText(dateRange, 9, false, '#6b7280');
        yPosition -= 1;

        if (exp.achievements && exp.achievements.length > 0) {
          exp.achievements.forEach((achievement) => {
            if (yPosition > pageHeight - margin - 10) {
              doc.addPage();
              yPosition = margin;
            }
            
            doc.setFontSize(9);
            doc.setFont('helvetica', 'normal');
            doc.setTextColor('#374151');
            
            const bulletText = `• ${achievement}`;
            const lines = doc.splitTextToSize(bulletText, pageWidth - 2 * margin - 5);
            doc.text(lines, margin + 5, yPosition);
            yPosition += lines.length * 4.5 + 1;
          });
        }

        if (index < experiences.length - 1) {
          addSpace(4);
        }
      });

      addSpace(6);
    }

    // Education
    if (profile.education && profile.education.length > 0) {
      if (yPosition > pageHeight - 60) {
        doc.addPage();
        yPosition = margin;
      }

      addText('EDUCATION', 14, true, '#1e40af');
      addSpace(2);

      profile.education.forEach((edu) => {
        addText(edu.school, 11, true, '#000000');
        yPosition -= 2;
        
        const degreeText = edu.field ? `${edu.degree} in ${edu.field}` : edu.degree;
        addText(degreeText, 10, false, '#4b5563');
        yPosition -= 2;
        
        if (edu.startDate || edu.endDate) {
          const dateRange = `${edu.startDate || ''} - ${edu.endDate || ''}`;
          addText(dateRange, 9, false, '#6b7280');
        }
        
        addSpace(3);
      });

      addSpace(4);
    }

    // Skills
    if (profile.skills && profile.skills.length > 0) {
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = margin;
      }

      addText('SKILLS', 14, true, '#1e40af');
      addSpace(2);
      
      const skillsText = profile.skills.join(' • ');
      addText(skillsText, 9, false, '#374151');
      addSpace(4);
    }

    // Certifications
    if (profile.certifications && profile.certifications.length > 0) {
      if (yPosition > pageHeight - 40) {
        doc.addPage();
        yPosition = margin;
      }

      addText('CERTIFICATIONS', 14, true, '#1e40af');
      addSpace(2);

      profile.certifications.forEach((cert) => {
        const certText = `${cert.name} - ${cert.issuer}${cert.date ? ` (${cert.date})` : ''}`;
        addText(certText, 9, false, '#374151');
        yPosition -= 1;
      });
    }

    // Save the PDF
    doc.save(`${profile.name.replace(/\s+/g, '_')}_Resume.pdf`);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
      {/* Preview Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Resume Preview</h2>
        <button
          onClick={handleDownloadPDF}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-all font-medium"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Download PDF
        </button>
      </div>

      {/* Resume Content */}
      <div className="p-8 max-h-[800px] overflow-y-auto">
        {/* Header */}
        <div className="mb-6 pb-6 border-b-2 border-gray-200">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
          <p className="text-lg text-gray-700 mb-2">{profile.headline}</p>
          {profile.location && (
            <p className="text-sm text-gray-600">{profile.location}</p>
          )}
        </div>

        {/* Professional Summary */}
        {enhancedContent?.summary && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{enhancedContent.summary}</p>
          </div>
        )}

        {/* Experience */}
        {profile.experience && profile.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4 uppercase tracking-wide">
              Experience
            </h2>
            <div className="space-y-5">
              {(enhancedContent?.experiences || profile.experience).map((exp, index) => (
                <div key={index} className="border-l-2 border-blue-200 pl-4">
                  <h3 className="text-lg font-semibold text-gray-900">{exp.title}</h3>
                  <p className="text-gray-700 font-medium">
                    {exp.company}
                    {exp.location && ` | ${exp.location}`}
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    {formatDate(exp.startDate)} - {exp.current ? 'Present' : formatDate(exp.endDate)}
                    {' '}({calculateDuration(exp.startDate, exp.endDate)})
                  </p>
                  {exp.achievements && exp.achievements.length > 0 && (
                    <ul className="list-disc list-inside space-y-1 text-gray-700">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="text-sm leading-relaxed">{achievement}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {profile.education && profile.education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-4 uppercase tracking-wide">
              Education
            </h2>
            <div className="space-y-4">
              {profile.education.map((edu, index) => (
                <div key={index}>
                  <h3 className="text-lg font-semibold text-gray-900">{edu.school}</h3>
                  <p className="text-gray-700">
                    {edu.degree}
                    {edu.field && ` in ${edu.field}`}
                  </p>
                  {(edu.startDate || edu.endDate) && (
                    <p className="text-sm text-gray-600">
                      {edu.startDate} - {edu.endDate}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {profile.skills && profile.skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {profile.certifications && profile.certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-blue-900 mb-3 uppercase tracking-wide">
              Certifications
            </h2>
            <div className="space-y-2">
              {profile.certifications.map((cert, index) => (
                <div key={index}>
                  <p className="text-gray-900 font-medium">{cert.name}</p>
                  <p className="text-sm text-gray-600">
                    {cert.issuer}
                    {cert.date && ` • ${cert.date}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
