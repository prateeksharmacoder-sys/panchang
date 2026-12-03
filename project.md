# BUILD A DAILY PANCHANG POSTER GENERATOR WEBSITE

## Project Name
Daily Panchang Poster Maker – दैनिक पंचांग निर्माता

## Objective

Build a fully functional web application for a Hindu Pandit Ji to create daily Panchang posters using an editable form and download them as high-resolution PNG images.

I am providing an actual Panchang poster image as the reference template.


YOUR MOST IMPORTANT TASK:

Recreate the uploaded reference poster as accurately as possible. The generated poster should retain the same layout, colors, typography, alignment, proportions, text hierarchy, and portrait positioning.

Do not redesign the poster.
Do not introduce unnecessary icons.
Do not create a generic Panchang dashboard poster.

The reference image is the source of truth for the poster design.

---

# 1. WEBSITE LAYOUT

Create a professional dashboard with two main panels.

### LEFT PANEL – EDIT PANCHANG

This panel contains all editable fields, organized into collapsible sections.

### RIGHT PANEL – LIVE POSTER PREVIEW

Display the actual poster in real time.

Whenever the user changes any field, the poster preview must update immediately.

Desktop:
- Editor occupies approximately 60% width.
- Preview occupies approximately 40% width.
- Both panels should be independently scrollable.

Mobile:
- Provide Editor and Preview tabs.
- Allow the poster to be viewed at a suitable zoom level.
- Keep the download button easily accessible.

---

# 2. POSTER DESIGN – RECREATE REFERENCE IMAGE

Original reference dimensions: 1209 × 1475 pixels.

Maintain the same approximate aspect ratio of 0.82:1.

The poster consists of the following sections.

### SECTION A – TOP RED HEADER

Background: Strong red (#E6292C).

White, bold, centered Hindi text.

First line:
पंचांग – [DATE] [MONTH] [YEAR], [DAY]

Second line:
[HINDU SEASON], [HINDU MONTH] [PAKSHA] (विक्रम संवत [YEAR])

Requirements:
- Two-line heading.
- Large bold Devanagari typography.
- Center aligned.
- Same visual hierarchy as reference.
- Automatically adjust text size if the heading becomes longer.

### SECTION B – MAIN PANCHANG TABLE

Background: Very light pink (#FFF1F1).

Create a large table with alternating white and light-pink rows.

Use:
- White rows (#FFFFFF)
- Pink rows (#FBDADD)
- Black labels (#111111)
- Green values (#82AC4C)
- Thin pink outer border.
- Rounded top corners.

Every row should contain:
- Left column: Black bold Hindi label.
- Right column: Green bold Hindi value.

Fields in this exact order:

1. तिथि
2. नक्षत्र
3. योग
4. करण
5. राहुकाल
6. सूर्योदय
7. सूर्यास्त
8. चंद्र राशि
9. चौघड़िया
10. विशेष

The table must reproduce the visual alignment of the uploaded image.

For ordinary rows, keep labels and values on a single line whenever possible.

For longer values, intelligently wrap the text without overlapping other elements.

### SECTION C – CHOGHADIYA

Choghadiya requires a larger-height row.

Allow multiple editable entries.

Each entry should display on its own line, for example:

लाभ: 08:16 – 09:34
अमृत: 09:34 – 10:52
शुभ: 12:11 – 01:29

Allow users to add or remove entries.

### SECTION D – SPECIAL INFORMATION

Display:

विशेष - [SPECIAL INFORMATION]

Use the same alternating pink background and typography.

### SECTION E – BOTTOM INFORMATION

Bottom-left section:

ज्योतिष, कर्मकांड एवं पूजा-पाठ हेतु संपर्क करें।

संपर्क सूत्र: [PHONE NUMBER 1], [PHONE NUMBER 2]

Bottom-right section:

- Pandit Ji's transparent portrait.
- Circular or naturally cut-out appearance matching the reference.
- Pink rectangular name banner.
- Large bold black Hindi name.

Default details:

आचार्य विष्णु प्रसाद शर्मा

Contact:
9873204305, 9873204304

Services:
ज्योतिष, कर्मकांड एवं पूजा-पाठ हेतु संपर्क करें।

Allow the portrait and all contact details to be edited.

The portrait must not cover important Panchang information.

---

# 3. EDITOR FIELDS

Create the following editable form.

## A. Date and Hindu Calendar
- Gregorian date
- Day
- Hindu month
- Hindu season (ऋतु)
- Paksha
- Vikram Samvat

## B. Panchang
- Tithi
- Tithi ending time
- Nakshatra
- Nakshatra ending time
- Yoga
- Yoga ending time
- Karana
- Karana ending time
- Rahu Kaal
- Sunrise
- Sunset
- Chandra Rashi

## C. Choghadiya
- Choghadiya name
- Start time
- End time
- Add another Choghadiya
- Delete Choghadiya

## D. Special Information
- Festival / Vrat
- Special message

## E. Pandit Ji Profile
- Name
- Phone number 1
- Phone number 2
- Services description
- Profile photograph upload

All fields must be editable and support Hindi text.

Do not require all fields to be filled.

---

# 4. LIVE PREVIEW

Implement a reusable Poster component.

The preview must:
- Use the actual reference design.
- Update instantly on input changes.
- Preserve the original poster aspect ratio.
- Render Hindi Devanagari text correctly.
- Support long and short values.
- Automatically manage text overflow.
- Display the portrait in the correct position.
- Show exactly what will appear in the downloaded image.

The editor must never appear inside the poster.

---

# 5. IMAGE DOWNLOAD FUNCTIONALITY

Implement a prominent button:

Download Poster PNG

On clicking:

1. Wait for all Hindi fonts to load.
2. Wait for portrait images to load.
3. Render the poster at 2x or 3x resolution.
4. Generate a high-quality PNG.
5. Download automatically.

Filename format:

Panchang_DD_Month_YYYY.png

The exported image must:
- Maintain the exact reference layout.
- Have no editor controls.
- Have no unwanted margins.
- Preserve text sharpness.
- Preserve the portrait transparency.
- Have no clipping or overlapping.

Use Puppeteer with a dedicated HTML/CSS poster component for reliable image rendering.

---

# 6. ADDITIONAL FEATURES

Implement:

1. Save Poster Data.
2. Load Saved Data.
3. Duplicate Previous Day.
4. Reset Form.
5. Date Picker.
6. Upload / Change Portrait.
7. Live Preview Zoom.
8. Download PNG.
9. Save Pandit Ji Profile.
10. Automatically save form changes locally.

Use LocalStorage for basic persistence.

---

# 7. TECH STACK

Frontend:
- React
- TypeScript
- Tailwind CSS

Backend:
- Node.js
- Express.js

Poster:
- HTML5
- CSS3

Image Generation:
- Puppeteer
- Chromium

Fonts:
- Noto Sans Devanagari
- Mukta or Hind

Use locally hosted fonts where possible to guarantee consistent PNG rendering.

---

# 8. CODE ARCHITECTURE

Separate the application into reusable components:

components/
  Header.tsx
  PanchangEditor.tsx
  DateSection.tsx
  PanchangSection.tsx
  ChoghadiyaEditor.tsx
  SpecialSection.tsx
  PanditProfileEditor.tsx
  PosterPreview.tsx
  PosterTemplate.tsx
  DownloadButton.tsx

backend/
  server.js
  generatePoster.js

public/
  fonts/
  images/

The poster template must be completely independent of the dashboard UI.

Maintain all poster content in a single structured state object.

---

# 9. DEVELOPMENT INSTRUCTIONS

Follow this order:

Phase 1:
Build the dashboard layout with editor and preview panels.

Phase 2:
Recreate the reference poster using HTML and CSS. Focus on pixel-level similarity.

Phase 3:
Connect all editor fields to the live poster preview.

Phase 4:
Implement portrait upload and profile management.

Phase 5:
Implement Puppeteer-based high-resolution PNG generation.

Phase 6:
Implement local saving, previous-day duplication and reset functionality.

Phase 7:
Test Hindi rendering, long text, empty fields, portrait positioning, mobile responsiveness and image export.

IMPORTANT:
Do not stop after building a static frontend mockup.

All input fields, editing functions, saving functions and download functionality must work.

Deliver a complete runnable project with installation instructions and commands to start the frontend and backend.