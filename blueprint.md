
# Valentine's Day Proposal App

## Overview

A simple, interactive web page to ask Silverperfect to be your Valentine. If the user says "no," the "yes" button gets bigger. After several "no"s, an acceptance message is shown. A celebration screen is shown when the user clicks "yes."

## Design and Features

### Initial State
*   **GIF:** Displays an animated GIF of a character holding a flower, framed in a circle.
*   **Question:** Displays "Silverperfect will you be my valentine".
*   **Subtitle:** Displays "Every moment with you is like a dream come true...".
*   **Buttons:** "Yes" (❤️) and "No" (💔) buttons with icons.

### Interactions
*   **"No" button click:**
    *   The "Yes" button's size (width, height, font size) increases.
    *   A list of playful rejection messages will be displayed.
    *   After 5 "no" clicks, the "No" button is hidden and a final message is displayed, forcing the "Yes" option.
*   **"Yes" button click:**
    *   The question and buttons are hidden.
    *   A celebration screen is displayed with a new GIF, celebratory text ("Yay! ✨"), loving messages, and a row of CSS-coded hearts.
    *   A falling hearts animation is triggered.

### Visuals
*   **Font:** 'Belleza' for body and headlines, imported from Google Fonts.
*   **Color Palette:** A romantic theme with a light pink card background, a darker pink border, and deep red text.
*   **Background:** A very light, almost white page background with falling hearts on the celebration screen.
*   **Layout:** Centered content within a styled card.
*   **Card UI:** The main content is in a "card" with a light pink background and rounded corners.
*   **Buttons:** Custom-styled "Yes" (solid red) and "No" (pink with red border) buttons, both with icons.
*   **Image Styling:** Both the initial and celebration GIFs are displayed in circular frames.
*   **Hearts:** The hearts on the celebration screen are created with CSS for a more detailed look.
*   **Flower Details:** Animated flower images are placed in the corners of the page for a decorative effect.

## Current Plan

### Phase 9: Add Flower Details

1.  **HTML (`index.html`):**
    *   Add `<img>` elements for four corner flowers, each with a unique ID for individual styling.

2.  **CSS (`style.css`):**
    *   Add styles to position the flower images in the corners of the viewport using `position: absolute`.
    *   Apply a subtle, looping animation to each flower, making them gently sway.
    *   Use `transform` to rotate the flowers for a more natural and varied look.
