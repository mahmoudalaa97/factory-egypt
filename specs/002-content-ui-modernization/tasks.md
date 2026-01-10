# Task Breakdown: Content Loading & UI Modernization

**Feature ID**: 002-content-ui-modernization  
**Created**: January 10, 2026  
**Total Estimated Hours**: 40-51 hours (1-2 weeks)

---

## Task Overview

| Phase | Tasks | Hours | Status |
|-------|-------|-------|--------|
| Phase 1: Content Loading | 7 | 8-10h | ⬜ Not Started |
| Phase 2: UI Foundation | 6 | 8-10h | ⬜ Not Started |
| Phase 3: Component Modernization | 9 | 12-15h | ⬜ Not Started |
| Phase 4: Accessibility | 6 | 6-8h | ⬜ Not Started |
| Phase 5: Testing & Validation | 6 | 6-8h | ⬜ Not Started |
| **Total** | **34** | **40-51h** | |

---

## Phase 1: Content Loading

### P1-001: Enter Service Offerings

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: None

**Description**: Manually enter 4+ service offerings with complete content via admin dashboard.

**Tasks**:

- [ ] Login to admin dashboard at http://localhost:3002
- [ ] Navigate to Services management
- [ ] Create "Civil Construction" service with description, features, icon
- [ ] Create "MEP (Mechanical, Electrical, Plumbing)" service
- [ ] Create "Interior Design & Fit-out" service
- [ ] Create "General Contracting" service
- [ ] Set all services to "Published" status
- [ ] Verify services display on public site

**Content Required**:
- Service title (10-50 characters)
- Service description (150-300 words)
- Key features list (5-8 bullet points)
- Service icon identifier
- Hero image (optional)

**Acceptance Criteria**:
- 4+ services visible on public services page
- Each service has complete description and features
- Service detail pages render correctly

---

### P1-002: Enter Project Portfolio

**Priority**: 🔴 High | **Estimate**: 3h | **Dependencies**: P1-001

**Description**: Enter 8+ completed projects with images and metadata.

**Tasks**:

- [ ] Prepare project images (optimize for web, WebP format)
- [ ] Navigate to Projects management in admin
- [ ] Create Project 1: [Name] with 3+ images, description, metadata
- [ ] Create Project 2: [Name] with 3+ images, description, metadata
- [ ] Create Project 3: [Name] with 3+ images, description, metadata
- [ ] Create Project 4: [Name] with 3+ images, description, metadata
- [ ] Create Project 5: [Name] with 3+ images, description, metadata
- [ ] Create Project 6: [Name] with 3+ images, description, metadata
- [ ] Create Project 7: [Name] with 3+ images, description, metadata
- [ ] Create Project 8: [Name] with 3+ images, description, metadata
- [ ] Associate each project with relevant service(s)
- [ ] Set all projects to "Published" status
- [ ] Verify projects display on public site with filtering

**Content Required per Project**:
- Project title
- Client name
- Completion year
- Location
- Description (100-200 words)
- 3-5 high-quality images
- Associated service(s)

**Acceptance Criteria**:
- 8+ projects visible on public projects page
- Project filtering by service type works
- Project detail pages show all metadata and images

---

### P1-003: Upload Client Logos

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: None

**Description**: Upload 6+ client logos for the clients section.

**Tasks**:

- [ ] Collect client logo files from company
- [ ] Optimize logos (transparent PNG, max 400x200px, <100KB)
- [ ] Navigate to Clients management in admin
- [ ] Upload Client 1 logo with name and optional website URL
- [ ] Upload Client 2 logo with name and optional website URL
- [ ] Upload Client 3 logo with name and optional website URL
- [ ] Upload Client 4 logo with name and optional website URL
- [ ] Upload Client 5 logo with name and optional website URL
- [ ] Upload Client 6 logo with name and optional website URL
- [ ] Set display order for clients
- [ ] Verify client logos display on public site

**Acceptance Criteria**:
- 6+ client logos displayed on homepage and about page
- Logos render correctly at all screen sizes
- No stretched or pixelated logos

---

### P1-004: Enter Company Milestones

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: None

**Description**: Enter 5+ company milestones for the timeline section.

**Tasks**:

- [ ] Gather company history information
- [ ] Navigate to Milestones management in admin
- [ ] Create milestone: Company founded (year, description)
- [ ] Create milestone: First major project (year, description)
- [ ] Create milestone: Expansion/growth milestone (year, description)
- [ ] Create milestone: Notable achievement (year, description)
- [ ] Create milestone: Recent achievement (year, description)
- [ ] Set display order (chronological)
- [ ] Verify milestones display on About page

**Content Required per Milestone**:
- Year
- Title (brief, impactful)
- Description (20-50 words)

**Acceptance Criteria**:
- 5+ milestones visible on About page timeline
- Milestones in correct chronological order
- Timeline renders correctly on mobile

---

### P1-005: Update Homepage Content

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: None

**Description**: Update homepage hero section and content with real company messaging.

**Tasks**:

- [ ] Prepare hero image (1920x1080 minimum, WebP preferred)
- [ ] Navigate to Content management in admin (or direct page edit)
- [ ] Update hero headline/tagline
- [ ] Update hero subheading
- [ ] Upload hero background image
- [ ] Update CTA button text
- [ ] Update any other homepage section content
- [ ] Verify homepage displays correctly

**Content Required**:
- Hero headline (5-10 words)
- Hero subheading (15-25 words)
- Hero background image
- CTA button text

**Acceptance Criteria**:
- Homepage displays real company branding and messaging
- No placeholder text visible
- Hero image loads quickly and looks professional

---

### P1-006: Update About Page Content

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: P1-004

**Description**: Update About page with company story, mission, and values.

**Tasks**:

- [ ] Gather company history and mission statement
- [ ] Navigate to Content management in admin
- [ ] Update "About Us" introduction text
- [ ] Update company mission statement
- [ ] Update company values (if separate section)
- [ ] Add/update company story narrative
- [ ] Verify About page displays all content correctly

**Content Required**:
- Company introduction (100-200 words)
- Mission statement (1-2 sentences)
- Core values (3-5 bullet points)
- Company story (200-400 words)

**Acceptance Criteria**:
- About page tells compelling company story
- Mission and values clearly communicated
- Page layout accommodates all content without overflow

---

### P1-007: Verify Contact Page Information

**Priority**: 🟢 Low | **Estimate**: 0.5h | **Dependencies**: None

**Description**: Verify and update contact page with accurate company information.

**Tasks**:

- [ ] Confirm company address is correct
- [ ] Confirm phone number is correct
- [ ] Confirm email address is correct
- [ ] Verify Google Maps embed shows correct location
- [ ] Update any incorrect information via admin
- [ ] Test contact form submission

**Acceptance Criteria**:
- All contact information accurate
- Google Maps shows correct location
- Contact form submits successfully

---

## Phase 2: UI Foundation

### P2-001: Install Framer Motion

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: None

**Description**: Install and configure Framer Motion animation library.

**Tasks**:

- [ ] Install framer-motion package: `pnpm add framer-motion --filter @factory-egypt/web`
- [ ] Verify installation in package.json
- [ ] Create basic test component to verify animation works
- [ ] Test on development server

**Commands**:
```bash
cd /Users/java/Documents/factory_egypt
pnpm add framer-motion --filter @factory-egypt/web
```

**Acceptance Criteria**:
- Framer Motion installed and importable
- Basic animation renders without errors

---

### P2-002: Create Scroll Animation Hooks

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P2-001

**Description**: Create reusable hooks for scroll-triggered animations.

**Tasks**:

- [ ] Create `apps/web/src/hooks/useScrollAnimation.ts`
- [ ] Create `apps/web/src/hooks/usePrefersReducedMotion.ts`
- [ ] Implement scroll-triggered animation logic
- [ ] Implement reduced-motion preference detection
- [ ] Export hooks from index file
- [ ] Test hooks with sample component

**File: `useScrollAnimation.ts`**:
```typescript
import { useReducedMotion } from 'framer-motion';

export const useScrollAnimation = () => {
  const shouldReduceMotion = useReducedMotion();
  
  if (shouldReduceMotion) {
    return {
      initial: {},
      whileInView: {},
      transition: {},
      viewport: {}
    };
  }
  
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5, ease: 'easeOut' },
    viewport: { once: true, margin: '-100px' }
  };
};
```

**Acceptance Criteria**:
- Hooks work correctly in components
- Animations disabled when user prefers reduced motion

---

### P2-003: Implement Reduced-Motion Support

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P2-002

**Description**: Ensure all animations respect user's reduced-motion preference.

**Tasks**:

- [ ] Add CSS media query for prefers-reduced-motion
- [ ] Update globals.css with reduced-motion styles
- [ ] Verify hook disables animations when preference set
- [ ] Test with system reduced-motion setting enabled

**CSS Addition**:
```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

**Acceptance Criteria**:
- Site functions normally with animations disabled
- No visual glitches when reduced-motion is enabled

---

### P2-004: Update Global Color Palette

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: None

**Description**: Implement modern color palette with brand-aligned colors.

**Tasks**:

- [ ] Define primary brand colors (from existing branding)
- [ ] Define secondary/accent colors
- [ ] Define neutral color scale
- [ ] Update `tailwind.config.ts` with new colors
- [ ] Update `globals.css` with CSS variables
- [ ] Verify color contrast meets WCAG 4.5:1 ratio
- [ ] Document color usage guidelines

**Tailwind Config Updates**:
```typescript
colors: {
  primary: {
    50: '#f0f9ff',
    100: '#e0f2fe',
    // ... full scale
    600: '#0284c7',
    700: '#0369a1',
  },
  accent: {
    // Secondary accent colors
  }
}
```

**Acceptance Criteria**:
- New color palette applied consistently
- All text passes contrast requirements
- Colors reinforce brand identity

---

### P2-005: Enhance Typography System

**Priority**: 🟡 Medium | **Estimate**: 1.5h | **Dependencies**: None

**Description**: Improve typography with clear hierarchy and modern fonts.

**Tasks**:

- [ ] Review current typography settings
- [ ] Define heading scale (h1-h6)
- [ ] Define body text styles
- [ ] Define caption/small text styles
- [ ] Update Tailwind config with typography scale
- [ ] Update globals.css with base typography
- [ ] Ensure responsive font sizes

**Typography Scale**:
| Element | Desktop | Mobile | Weight |
|---------|---------|--------|--------|
| h1 | 3.5rem | 2.5rem | 700 |
| h2 | 2.5rem | 2rem | 600 |
| h3 | 1.75rem | 1.5rem | 600 |
| Body | 1rem | 1rem | 400 |
| Caption | 0.875rem | 0.875rem | 400 |

**Acceptance Criteria**:
- Clear visual hierarchy across all pages
- Typography readable at all screen sizes
- Consistent font usage

---

### P2-006: Create Shared Animation Variants

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P2-001

**Description**: Create reusable animation variants for consistency.

**Tasks**:

- [ ] Create `apps/web/src/lib/animations.ts`
- [ ] Define fadeInUp variant
- [ ] Define fadeInLeft/Right variants
- [ ] Define stagger container variant
- [ ] Define scale variants
- [ ] Define hover variants
- [ ] Export all variants

**File: `animations.ts`**:
```typescript
export const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 }
};

export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export const cardHover = {
  rest: { scale: 1, boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  hover: { scale: 1.02, boxShadow: '0 10px 20px rgba(0,0,0,0.15)' }
};
```

**Acceptance Criteria**:
- Animation variants importable and usable
- Consistent animation feel across components

---

## Phase 3: Component Modernization

### P3-001: Modernize Hero Section

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P2-002, P2-006

**Description**: Enhance homepage hero with animations and modern styling.

**Tasks**:

- [ ] Add scroll-triggered animation to hero content
- [ ] Implement parallax effect on background (subtle)
- [ ] Add entrance animation for headline and CTA
- [ ] Enhance button hover states
- [ ] Add gradient overlay for text readability
- [ ] Ensure mobile responsive
- [ ] Verify accessibility (color contrast, focus states)

**Acceptance Criteria**:
- Hero animates smoothly on page load
- Animations respect reduced-motion preference
- CTA button has clear hover/focus states
- Works on all screen sizes

---

### P3-002: Modernize Services Section

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P2-002, P2-006

**Description**: Enhance services section and service cards.

**Tasks**:

- [ ] Add staggered entrance animation for service cards
- [ ] Implement card hover elevation effect
- [ ] Add icon animation on card hover
- [ ] Update card styling (shadows, borders, spacing)
- [ ] Ensure keyboard focus states visible
- [ ] Add ARIA labels to service cards
- [ ] Test on mobile

**Acceptance Criteria**:
- Service cards animate in on scroll
- Hover effects feel smooth and responsive
- Cards accessible via keyboard

---

### P3-003: Modernize Projects Section

**Priority**: 🔴 High | **Estimate**: 2.5h | **Dependencies**: P2-002, P2-006

**Description**: Enhance projects gallery and project cards.

**Tasks**:

- [ ] Add grid entrance animation (staggered)
- [ ] Implement image hover zoom effect
- [ ] Add overlay with project info on hover
- [ ] Update filter buttons styling
- [ ] Add animation when filter changes
- [ ] Ensure ProjectCard accessible
- [ ] Update Pagination component styling
- [ ] Test filter functionality

**Acceptance Criteria**:
- Projects gallery visually impressive
- Filtering smooth with animations
- Project cards show clear hover state
- Accessible with keyboard and screen reader

---

### P3-004: Modernize Clients Section

**Priority**: 🟡 Medium | **Estimate**: 1.5h | **Dependencies**: P2-006

**Description**: Enhance client logos section.

**Tasks**:

- [ ] Add scroll-triggered fade-in animation
- [ ] Consider adding auto-scrolling carousel (optional)
- [ ] Add subtle hover effect on logos
- [ ] Ensure logos have alt text
- [ ] Update section background/styling
- [ ] Test responsive layout

**Acceptance Criteria**:
- Client logos display professionally
- Section animates on scroll
- All logos have descriptive alt text

---

### P3-005: Modernize Milestones Section

**Priority**: 🟡 Medium | **Estimate**: 2h | **Dependencies**: P2-006

**Description**: Enhance company milestones timeline.

**Tasks**:

- [ ] Implement animated timeline effect
- [ ] Add staggered reveal for milestones
- [ ] Style milestone cards/items
- [ ] Add connecting lines animation (if vertical timeline)
- [ ] Ensure readable on mobile (horizontal scroll or stacked)
- [ ] Test accessibility

**Acceptance Criteria**:
- Timeline tells visual story
- Milestones reveal progressively on scroll
- Mobile layout works well

---

### P3-006: Modernize Header & Navigation

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: P2-004

**Description**: Enhance header with modern styling and interactions.

**Tasks**:

- [ ] Add background blur on scroll
- [ ] Implement smooth mobile menu animation
- [ ] Update nav link hover effects
- [ ] Add active page indicator
- [ ] Ensure mobile menu accessible
- [ ] Add skip-to-content link for accessibility
- [ ] Test on all screen sizes

**Acceptance Criteria**:
- Header feels modern and polished
- Mobile menu animation smooth
- Navigation fully accessible

---

### P3-007: Modernize Footer

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: P2-004

**Description**: Update footer styling.

**Tasks**:

- [ ] Update footer layout and spacing
- [ ] Style social links with hover effects
- [ ] Update link hover states
- [ ] Ensure proper color contrast
- [ ] Add animation on scroll into view
- [ ] Verify all links work

**Acceptance Criteria**:
- Footer looks professional
- Links clearly interactive
- Readable text

---

### P3-008: Modernize Contact Form

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: P2-004

**Description**: Enhance contact form styling and interactions.

**Tasks**:

- [ ] Update input field styling (modern, clean)
- [ ] Add focus animations (border color, shadow)
- [ ] Implement validation state styling
- [ ] Add submit button loading state
- [ ] Enhance success/error message styling
- [ ] Ensure form accessible (labels, ARIA)
- [ ] Test form submission

**Acceptance Criteria**:
- Form looks modern and clean
- Clear feedback on validation
- Accessible with screen readers

---

### P3-009: Modernize CTA Section

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: P2-006

**Description**: Enhance call-to-action section.

**Tasks**:

- [ ] Add background gradient or pattern
- [ ] Implement scroll-triggered animation
- [ ] Enhance button styling and hover effect
- [ ] Add decorative elements (subtle shapes, lines)
- [ ] Ensure accessible contrast
- [ ] Test on mobile

**Acceptance Criteria**:
- CTA section visually impactful
- Button clearly clickable
- Works on all devices

---

## Phase 4: Accessibility Implementation

### P4-001: Color Contrast Audit

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P2-004

**Description**: Audit and fix all color contrast issues.

**Tasks**:

- [ ] Use WebAIM Contrast Checker on all text colors
- [ ] Document all failing combinations
- [ ] Update colors that fail 4.5:1 for normal text
- [ ] Update colors that fail 3:1 for large text
- [ ] Re-test after updates
- [ ] Update Tailwind config if needed

**Tools**:
- WebAIM Contrast Checker
- Chrome DevTools color picker
- axe DevTools extension

**Acceptance Criteria**:
- All normal text has 4.5:1 contrast ratio
- All large text has 3:1 contrast ratio
- No contrast failures in automated testing

---

### P4-002: Keyboard Navigation Testing

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: P3-001 to P3-009

**Description**: Ensure all interactive elements keyboard accessible.

**Tasks**:

- [ ] Tab through entire site from top to bottom
- [ ] Verify focus is visible on all elements
- [ ] Fix any skipped or unreachable elements
- [ ] Ensure logical tab order
- [ ] Test all buttons, links, form elements
- [ ] Test modal/dropdown interactions (if any)
- [ ] Test mobile menu with keyboard

**Focus Style Requirements**:
- 3px outline minimum
- High contrast color
- No outline:none without replacement

**Acceptance Criteria**:
- All interactive elements reachable via Tab
- Focus clearly visible on all elements
- Logical navigation order

---

### P4-003: Add ARIA Labels and Roles

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: P3-001 to P3-009

**Description**: Add appropriate ARIA attributes throughout.

**Tasks**:

- [ ] Add ARIA labels to navigation
- [ ] Add ARIA labels to buttons with icons only
- [ ] Add role attributes where needed
- [ ] Add aria-current to active nav items
- [ ] Add aria-live regions for dynamic content
- [ ] Review landmarks (header, main, footer, nav)
- [ ] Test with screen reader

**Common ARIA Additions**:
```jsx
// Navigation
<nav aria-label="Main navigation">

// Icon button
<button aria-label="Open menu">

// Current page
<a aria-current="page">

// Live region
<div aria-live="polite" aria-atomic="true">
```

**Acceptance Criteria**:
- Screen reader announces all content correctly
- Interactive elements have descriptive labels
- Landmarks properly defined

---

### P4-004: Add Alt Text to Images

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P1-001 to P1-005

**Description**: Ensure all images have meaningful alt text.

**Tasks**:

- [ ] Audit all images for alt text
- [ ] Add descriptive alt text to content images
- [ ] Add empty alt="" to decorative images
- [ ] Update service images alt text
- [ ] Update project images alt text
- [ ] Update client logos alt text
- [ ] Verify with screen reader

**Alt Text Guidelines**:
- Describe the image content, not just "image of..."
- Keep under 125 characters
- Be specific and meaningful
- Use empty alt for decorative images

**Acceptance Criteria**:
- All content images have descriptive alt text
- Decorative images hidden from assistive tech
- Alt text is meaningful, not redundant

---

### P4-005: Form Accessibility Improvements

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P3-008

**Description**: Ensure contact form is fully accessible.

**Tasks**:

- [ ] Verify all inputs have associated labels
- [ ] Add aria-describedby for help text
- [ ] Add aria-invalid for error states
- [ ] Ensure error messages announced
- [ ] Add aria-required for required fields
- [ ] Test with screen reader
- [ ] Verify form submits correctly with keyboard

**Form Accessibility Pattern**:
```jsx
<label htmlFor="email">Email *</label>
<input 
  id="email" 
  aria-required="true"
  aria-invalid={hasError}
  aria-describedby={hasError ? "email-error" : undefined}
/>
{hasError && <p id="email-error" role="alert">Please enter valid email</p>}
```

**Acceptance Criteria**:
- Form fully usable with keyboard
- Errors announced to screen reader
- Required fields clearly indicated

---

### P4-006: Run Automated Accessibility Testing

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P4-001 to P4-005

**Description**: Run automated accessibility audit.

**Tasks**:

- [ ] Install axe DevTools browser extension
- [ ] Run audit on homepage
- [ ] Run audit on services page
- [ ] Run audit on projects page
- [ ] Run audit on about page
- [ ] Run audit on contact page
- [ ] Fix any critical/serious issues
- [ ] Document minor issues for future

**Acceptance Criteria**:
- Zero critical accessibility violations
- Zero serious accessibility violations
- Minor issues documented

---

## Phase 5: Testing & Validation

### P5-001: Public Site End-to-End Testing

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: All Phase 1-4

**Description**: Test all public site user journeys.

**Tasks**:

- [ ] Test homepage loads correctly with all content
- [ ] Test navigation to all pages
- [ ] Test services list and detail pages
- [ ] Test projects gallery and filtering
- [ ] Test project detail pages
- [ ] Test about page content
- [ ] Test contact page and form submission
- [ ] Verify all images load
- [ ] Verify all animations work

**Test Checklist**:
- [ ] Homepage hero displays correctly
- [ ] Services section shows all services
- [ ] Service links work
- [ ] Projects gallery loads
- [ ] Project filtering works
- [ ] Project detail pages load
- [ ] Client logos display
- [ ] Milestones display
- [ ] Contact form submits
- [ ] Footer links work

**Acceptance Criteria**:
- All pages load without errors
- All content displays correctly
- No broken links or images

---

### P5-002: Admin Dashboard CRUD Testing

**Priority**: 🔴 High | **Estimate**: 2h | **Dependencies**: P1-001 to P1-007

**Description**: Verify all admin CRUD operations work correctly.

**Tasks**:

- [ ] Test login/logout
- [ ] Test create service → verify on public site
- [ ] Test edit service → verify changes
- [ ] Test delete service → verify removed
- [ ] Test create project with images
- [ ] Test edit project
- [ ] Test delete project
- [ ] Test client logo upload
- [ ] Test milestone CRUD
- [ ] Test media library functions

**Acceptance Criteria**:
- All CRUD operations work
- Changes reflect on public site immediately
- No orphaned data

---

### P5-003: Contact Form Submission Testing

**Priority**: 🔴 High | **Estimate**: 1h | **Dependencies**: P3-008

**Description**: Thoroughly test contact form functionality.

**Tasks**:

- [ ] Test with all valid inputs
- [ ] Test with missing required fields
- [ ] Test with invalid email format
- [ ] Test with very long inputs
- [ ] Verify success message displays
- [ ] Verify submission appears in admin
- [ ] Test form reset after submission
- [ ] Test error handling

**Acceptance Criteria**:
- Form validates all inputs correctly
- Successful submissions saved
- Clear user feedback on success/error

---

### P5-004: Responsive Design Testing

**Priority**: 🔴 High | **Estimate**: 1.5h | **Dependencies**: P3-001 to P3-009

**Description**: Test all pages across screen sizes.

**Tasks**:

- [ ] Test at 1920px (desktop large)
- [ ] Test at 1440px (desktop)
- [ ] Test at 1024px (tablet landscape)
- [ ] Test at 768px (tablet portrait)
- [ ] Test at 425px (mobile large)
- [ ] Test at 375px (mobile)
- [ ] Test at 320px (mobile small)
- [ ] Document any layout issues
- [ ] Fix identified issues

**Breakpoint Checklist**:
| Breakpoint | Homepage | Services | Projects | About | Contact |
|------------|----------|----------|----------|-------|---------|
| 1920px | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| 1024px | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| 768px | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |
| 375px | ⬜ | ⬜ | ⬜ | ⬜ | ⬜ |

**Acceptance Criteria**:
- No horizontal scrolling on any page
- No overlapping elements
- All content readable
- Touch targets adequate size (44px minimum)

---

### P5-005: Cross-Browser Testing

**Priority**: 🟡 Medium | **Estimate**: 1h | **Dependencies**: P3-001 to P3-009

**Description**: Test across major browsers.

**Tasks**:

- [ ] Test in Chrome (latest)
- [ ] Test in Firefox (latest)
- [ ] Test in Safari (latest)
- [ ] Test in Edge (latest)
- [ ] Document any browser-specific issues
- [ ] Fix critical issues

**Browser Test Matrix**:
| Feature | Chrome | Firefox | Safari | Edge |
|---------|--------|---------|--------|------|
| Animations | ⬜ | ⬜ | ⬜ | ⬜ |
| Layout | ⬜ | ⬜ | ⬜ | ⬜ |
| Forms | ⬜ | ⬜ | ⬜ | ⬜ |
| Images | ⬜ | ⬜ | ⬜ | ⬜ |

**Acceptance Criteria**:
- Site functions correctly in all listed browsers
- Animations work (or gracefully degrade)
- No critical visual issues

---

### P5-006: Performance Validation

**Priority**: 🟡 Medium | **Estimate**: 0.5h | **Dependencies**: All

**Description**: Run performance audit and verify targets.

**Tasks**:

- [ ] Run Lighthouse audit on homepage
- [ ] Run Lighthouse audit on projects page (heaviest)
- [ ] Document performance scores
- [ ] Identify any performance bottlenecks
- [ ] Fix critical performance issues

**Target Scores**:
| Metric | Target |
|--------|--------|
| Performance | 90+ |
| Accessibility | 100 |
| Best Practices | 90+ |
| SEO | 90+ |

**Acceptance Criteria**:
- Lighthouse Performance: 90+
- Lighthouse Accessibility: 100
- LCP under 2.5s
- No major performance issues

---

## Completion Checklist

### Phase 1: Content Loading
- [ ] P1-001: Services entered
- [ ] P1-002: Projects entered
- [ ] P1-003: Client logos uploaded
- [ ] P1-004: Milestones entered
- [ ] P1-005: Homepage updated
- [ ] P1-006: About page updated
- [ ] P1-007: Contact info verified

### Phase 2: UI Foundation
- [ ] P2-001: Framer Motion installed
- [ ] P2-002: Scroll animation hooks created
- [ ] P2-003: Reduced-motion support implemented
- [ ] P2-004: Color palette updated
- [ ] P2-005: Typography enhanced
- [ ] P2-006: Animation variants created

### Phase 3: Component Modernization
- [ ] P3-001: Hero modernized
- [ ] P3-002: Services modernized
- [ ] P3-003: Projects modernized
- [ ] P3-004: Clients modernized
- [ ] P3-005: Milestones modernized
- [ ] P3-006: Header modernized
- [ ] P3-007: Footer modernized
- [ ] P3-008: Contact form modernized
- [ ] P3-009: CTA modernized

### Phase 4: Accessibility
- [ ] P4-001: Color contrast verified
- [ ] P4-002: Keyboard navigation working
- [ ] P4-003: ARIA labels added
- [ ] P4-004: Alt text added
- [ ] P4-005: Form accessibility complete
- [ ] P4-006: Automated testing passed

### Phase 5: Testing
- [ ] P5-001: Public site E2E tested
- [ ] P5-002: Admin CRUD tested
- [ ] P5-003: Contact form tested
- [ ] P5-004: Responsive design tested
- [ ] P5-005: Cross-browser tested
- [ ] P5-006: Performance validated

---

## Final Sign-off

- [ ] All tasks completed
- [ ] All content loaded
- [ ] All animations working
- [ ] WCAG 2.1 AA compliant
- [ ] Cross-browser compatible
- [ ] Mobile responsive
- [ ] Performance targets met
- [ ] Ready for production
