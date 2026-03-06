# LegacyMind Email Verification Pages - Design Guidelines

## Design Approach

**System Foundation**: Material Design principles for dark interfaces with custom therapeutic aesthetic
**Visual Strategy**: Centered, focused layouts emphasizing status clarity with gradient accents providing emotional warmth against the dark foundation

## Typography System

**Primary Font**: Inter (Google Fonts) - clean, modern, highly legible
**Secondary Font**: Playfair Display (Google Fonts) - elegant serif for emotional moments

**Hierarchy**:
- Page Titles: Playfair Display, 3xl (mobile) to 5xl (desktop), font-medium
- Status Messages: Inter, xl to 2xl, font-semibold
- Body Text: Inter, base to lg, font-normal, reduced opacity (80%)
- Action Text/Buttons: Inter, base to lg, font-medium
- Helper Text: Inter, sm, font-normal, reduced opacity (60%)

## Layout System

**Spacing Primitives**: Tailwind units of 4, 6, 8, 12, 16, 20, 24
**Container Strategy**: max-w-md centered with px-6 for mobile comfort

**Vertical Rhythm**:
- Page padding: py-12 (mobile), py-20 (desktop)
- Section spacing: space-y-8 for primary content groups
- Component spacing: space-y-4 within sections
- Micro-spacing: space-y-2 for related elements

## Core Components

### Email Verification Pending Page

**Layout Structure**:
- Full-height centered container (min-h-screen with flex centering)
- Max-width: max-w-md
- Vertical stack with generous spacing (space-y-12)

**Header Section**:
- LegacyMind logo/wordmark at top (h-12)
- Verification icon (large envelope/mail icon from Heroicons, w-20 h-20)
- Icon container with gradient background (subtle glow effect using gradient as background)
- Main heading: "Check Your Email"
- Subheading with user's email address displayed in reduced opacity

**Content Section**:
- Informative body text explaining verification process
- Two-column list of next steps (grid-cols-2 gap-4)
- Each step as a card with icon, number, and instruction
- Expected time frame ("Usually arrives within 5 minutes")

**Action Section**:
- Primary gradient button: "Resend Verification Email" (full width on mobile, auto on desktop)
- Timer countdown display showing when resend becomes available
- Secondary text link: "Wrong email? Update it here"
- Return to login link styled as tertiary action

**Footer Element**:
- Help text with support email link
- Positioned at bottom with mt-auto

### Email Verification Success Page

**Layout Structure**:
- Identical container strategy as pending page
- More celebratory visual treatment

**Header Section**:
- Success icon (checkmark in circle from Heroicons, w-24 h-24)
- Icon with animated gradient pulse effect (subtle)
- Gradient container providing warm glow
- Main heading: "Email Verified!"
- Success message: "Your account is ready to preserve your legacy"

**Content Section**:
- Confirmation message with personalized touch
- Feature preview cards (2-column grid on desktop, stack on mobile)
  - "Start Recording Memories"
  - "Build Your Legacy Timeline"
  - "Share With Loved Ones"
- Each card with icon, title, and brief description

**Action Section**:
- Large primary gradient button: "Continue to LegacyMind" (prominent, full-width mobile)
- Auto-redirect countdown timer display ("Redirecting in 5 seconds...")
- Skip redirect link for immediate access

### Email Verification Error Page

**Layout Structure**:
- Same container system as other pages
- Supportive, non-alarming visual approach

**Header Section**:
- Error icon (alert triangle or x-circle from Heroicons, w-20 h-20)
- Softer treatment than harsh red errors
- Main heading: "Verification Link Issue"
- Error explanation without blame language

**Content Section**:
- Common reasons list (expired link, already used, invalid token)
- Solution-oriented messaging
- Clear next steps in numbered format

**Action Section**:
- Primary gradient button: "Send New Verification Email"
- Secondary button: "Contact Support" (outlined style with gradient border)
- Tertiary link: "Return to Login"
- All actions stacked with space-y-4

## Shared Design Elements

### Gradient Button Treatment
- Gradient from purple-600 to blue-600 to cyan-600
- Rounded corners: rounded-xl
- Padding: px-8 py-4
- White text with font-medium
- Shadow: subtle elevated shadow (shadow-lg)
- Full-width on mobile (w-full sm:w-auto)

### Icon Containers
- Centered with margin-bottom: mb-8
- Background: gradient background with low opacity or subtle glow
- Rounded: rounded-2xl or rounded-full
- Padding: p-6
- Icons in white or gradient fill

### Card Components
- Background: subtle lighter shade against dark (bg-white/5 or bg-gray-800/50)
- Border: thin border with reduced opacity (border border-white/10)
- Rounded: rounded-xl
- Padding: p-6
- Hover state: subtle brightness increase (hover:bg-white/10)

### Text Link Styling
- Gradient text effect for important links
- Underline on hover: hover:underline
- Transition: transition-all duration-200

### Email Display
- Monospace font for email addresses (font-mono)
- Highlighted with subtle background (bg-white/10)
- Padding: px-3 py-1
- Rounded: rounded-md
- Inline-block display

## Animation Principles

**Minimal Motion Strategy**:
- Success icon: single subtle scale-up animation on page load (animate-in)
- Loading states: gentle pulse for resend timer countdown
- Redirect countdown: number fade transitions only
- No scroll-triggered animations
- No background movements

## Accessibility Implementation

- All interactive elements meet WCAG 2.1 AA contrast ratios
- Focus visible states using gradient ring (ring-2 ring-purple-500)
- Skip link for keyboard navigation
- Descriptive aria-labels for all icons
- Screen reader announcements for status changes
- Error messages programmatically associated with forms

## Images

**No hero images required** - These are functional transactional pages where clarity and focus are paramount. The gradient accents and icon treatments provide sufficient visual interest while maintaining usability.