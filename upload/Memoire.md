Purpose & context
Mbaruku is building a professional English language training platform for a startup called Innova Leaply Startup, operating under the brand LEA (Learning English Academy) with the proprietary "Speak First™" methodology. The platform is called LEA Speak First.

Target audience: Absolute beginners (A0 level), in groups of 20–30 learners
Program structure: 3 months, 36 sessions total, 3 sessions/week, 2 hours each
Pedagogical approach: 70% practice / 30% theory; total immersion in English; focus on general/social English for travel and conversation
Curriculum phases:

Month 1 (Sessions 1–12): Speak First Foundations
Month 2 (Sessions 13–24): Connecting and Deepening
Month 3 (Sessions 25–36): Pure Oral Practice (no new theory)


Session templates: 7-step template for Months 1–2 (Warm-Up → Key Vocabulary → Key Expressions → Mini-Lesson → Guided Practice → Real-Life Simulation → Reflection → WhatsApp Challenge); 5-step template for Month 3
Daily homework mechanism: WhatsApp group challenges
Brand identity: Navy/gold color scheme; bilingual French/English platform

Key source materials include a LEA Speak First Workbook, a BLC English program document, and a CECRL levels reference — all stored as project files. A large "All in one" comprehensive PDF resource (~30MB) is stored on Google Drive but is not reliably readable via MCP export in its current form.

Current state
A four-deliverable project is underway. The first deliverable — a comprehensive React single-page application — has been partially or fully produced across two sessions:

Data layer (/home/claude/platform/data.js): Complete. Contains all 36 sessions with full minute-by-minute schedules, two admin accounts (Formateur Alpha and Formateur Beta), four mock student profiles, and one pending dual-approval admin request.
React component layer: Was not yet started as of the earlier session; the more recent session indicates a full React SPA was produced with the following features:

Enrollment form: Two-step flow (personal info + learning profile)
Admin portal: Four tabs — overview statistics, student roster with individual dossiers and editable notes, full program viewer with session detail modals, team management with dual-admin approval system
Student portal: Four tabs — program progress tracker, personal profile, reference manual of key expressions by session, study tips and recommended resources
Demo credentials embedded for both admin and student roles



Remaining deliverables (planned, not yet started):

Detailed Word canevas document
Student and teacher syllabi
Gamma.app launch presentation


On the horizon

Completing the three remaining deliverables in subsequent sessions
Potentially setting up GitHub for version control and heavy file storage
Using Gamma.app for the launch presentation deliverable
If full content of the large Drive PDF is needed in a future session: Mbaruku should share a Google Doc version or a smaller extracted excerpt, as large binary PDFs are not reliably readable via MCP


Key learnings & principles

Compartmentalization is critical: Each deliverable must be independently usable and complete, so that context limit interruptions don't leave incomplete work
Session coherence: Each session should explicitly connect to future sessions to demonstrate curriculum continuity
Google Drive MCP limitations: get_file_metadata works reliably; read_file_content and download_file_content with exportMimeType: text/plain do not reliably return full content for large binary PDFs. Workaround: use metadata snippets and available project files to reconstruct context
ZIP-as-PDF pattern: Project files stored as ZIP archives with .pdf extensions can be handled by copying with a .zip extension and extracting with unzip, then reading resulting .txt page files — this pattern works reliably


Approach & patterns

Mbaruku prefers professional-grade, complete outputs rather than drafts or scaffolds
Open to platform/design choices when preferences aren't specified ("surprise me" approach), trusting Claude to make informed decisions
Emphasizes continuity across sessions — connecting curriculum elements explicitly and structuring work so each piece stands alone
Willing to use external tools (GitHub, Gamma.app) as part of the broader project ecosystem


Tools & resources

React — primary platform for the web application
Google Drive (with MCP integration) — storage for large resource files
GitHub — planned for version control and file storage
Gamma.app — planned for the launch presentation
WhatsApp — used as a learner engagement/homework channel
Source documents: LEA Speak First Workbook, BLC English program doc, CECRL levels reference, large "All in one" PDF on Google Drive