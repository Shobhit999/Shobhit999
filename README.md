# LinkedIn Resume Maker 🚀

An AI-powered web application that transforms your LinkedIn profile into a professional resume. Built with Next.js, TypeScript, and OpenAI.

![LinkedIn Resume Maker](https://img.shields.io/badge/Next.js-14+-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3+-38B2AC?style=for-the-badge&logo=tailwind-css)

## ✨ Features

- 🤖 **AI-Powered Enhancement** - Uses OpenAI GPT-4 to optimize resume content
- 🎨 **Multiple Templates** - Choose from Professional, Modern, Minimal, and Creative designs
- 📄 **PDF Export** - Download your resume as a professionally formatted PDF
- ⚡ **Real-time Preview** - See your resume as it's being generated
- 🎯 **ATS-Friendly** - Optimized formatting for Applicant Tracking Systems
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- (Optional) OpenAI API key for AI enhancement features

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd linkedin-resume-maker
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your OpenAI API key (optional):
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   > **Note:** The app works without an API key, but AI enhancement features will be disabled.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

1. **Enter LinkedIn URL**
   - Paste your LinkedIn profile URL (format: `https://www.linkedin.com/in/username`)

2. **Choose Template**
   - Select from 4 professional templates:
     - **Professional** - Classic and clean design
     - **Modern** - Contemporary with accent colors
     - **Minimal** - Simple and elegant
     - **Creative** - Bold and unique layout

3. **Enable AI Enhancement** (Optional)
   - Toggle AI enhancement to optimize your resume content
   - AI will improve descriptions and make them more impactful

4. **Generate Resume**
   - Click "Generate Resume" button
   - Wait for the AI to process your profile

5. **Download PDF**
   - Preview your resume
   - Click "Download PDF" to save it

## 🛠️ Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **AI:** OpenAI GPT-4
- **PDF Generation:** jsPDF
- **HTTP Client:** Axios
- **Web Scraping:** Cheerio

## 📁 Project Structure

```
├── app/
│   ├── api/
│   │   ├── extract-profile/    # LinkedIn profile extraction endpoint
│   │   └── generate-resume/    # Resume generation endpoint
│   ├── components/
│   │   ├── ProfileInput.tsx    # Input form component
│   │   └── ResumePreview.tsx   # Resume preview component
│   └── page.tsx                # Main page
├── lib/
│   ├── linkedin-scraper.ts     # LinkedIn profile extraction logic
│   ├── ai-processor.ts         # AI content enhancement
│   └── pdf-generator.ts        # PDF generation utilities
├── types/
│   └── index.ts                # TypeScript type definitions
└── public/                     # Static assets
```

## 🔑 API Keys

### OpenAI API Key (Optional)

To enable AI enhancement features:

1. Sign up at [OpenAI Platform](https://platform.openai.com/)
2. Navigate to [API Keys](https://platform.openai.com/api-keys)
3. Create a new API key
4. Add it to your `.env.local` file

**Cost:** OpenAI charges per token. Typical resume generation costs $0.01-0.05 per resume.

## 🚧 Important Notes

### LinkedIn Scraping

This demo uses mock data for LinkedIn profiles. In production, you should:

1. **Use LinkedIn API** - Requires OAuth authentication
2. **Use Third-party Services** - Services like ProxyCurl, ScraperAPI
3. **Manual Input** - Allow users to manually enter their information

LinkedIn has strict anti-scraping policies. Always respect their Terms of Service.

## 🎨 Customization

### Adding New Templates

1. Add template type to `types/index.ts`:
   ```typescript
   export type ResumeTemplate = 'professional' | 'modern' | 'minimal' | 'creative' | 'your-template';
   ```

2. Update template selector in `ProfileInput.tsx`

3. Implement template styling in `ResumePreview.tsx`

### Modifying AI Prompts

Edit prompts in `lib/ai-processor.ts` to customize AI behavior:
- Professional summary generation
- Experience bullet point enhancement
- Tone and style preferences

## 🧪 Testing

```bash
# Run type checking
npm run type-check

# Run linting
npm run lint

# Build for production
npm run build
```

## 📦 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Add environment variables
4. Deploy

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- AI powered by [OpenAI](https://openai.com/)

## 📧 Contact

For questions or feedback, please contact: shobhitsaini640@gmail.com

---

Made with ❤️ by Shobhit
