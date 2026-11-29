---
version: alpha
name: BuildCraft
description: Architectural drafting studio meets operational project register.
colors:
  primary: "#162f39"
  background: "#f5f7f6"
  surface: "#ffffff"
  secondary: "#516971"
  border: "#d3dedf"
  accent: "#f0b45b"
  accentText: "#875419"
typography:
  display:
    fontFamily: "Outfit, system-ui, sans-serif"
  body:
    fontFamily: "system-ui, sans-serif"
  mono:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
rounded:
  DEFAULT: "6px"
spacing:
  page-max: "1440px"
---
# BuildCraft Design System

## Overview
Hybrid showcase: a UK-oriented English-language fictional construction company site and a manager/client demo workspace. The signature is a custom axonometric architectural drawing with measurement lines and a highlighted structural bay, not generic construction stock photography. Use the public page to demonstrate expertise and the live workflow. Keep the workspace quiet and task-oriented. No fabricated credentials, client testimonials or real-world claims. Runtime tokens in src/showcase/showcase.css are canonical; frontmatter mirrors them.

## Colors
Petrol ink, cool drawing-paper surfaces, steel text, restrained amber annotation. Dark ink primary buttons; amber for emphasis in dark enquiry section. Label statuses in text, not colour alone.

## Typography
Outfit for display, system sans for body and form controls, monospace for drawing labels and metadata. Use tabular figures for dashboard totals. Maintain readable fallback fonts.

## Layout
Asymmetric hero, measured drafting sheet, horizontally ordered process strip, service columns and specimen-style project cards. Workspace uses stable sidebar, content-width cards and visible focus. At 960px stack the hero and workspace, at 580px use single-column cards and full-width CTA.

## Elevation & Depth
Borders and tonal surfaces first. Minimal elevation for sign-in only. No gradient or decorative glass effects.

## Shapes
6px controls and cards; rectangular technical drawing frames.

## Components
Shared buttons, native labelled fields, project cards, search with clear button, semantic progress bars, sidebar links with current-page state, native dialog reset. Use Lucide line icons with text labels. Short color transitions only; reduced motion overrides. English UI with GBP figures.

## Do's and Don'ts
- Preserve real demo workflows and fictional labels.
- Use the signature drawing as the visual focal point.
- Avoid fake real-world claims and generic decorative card grids.
- Keep focus, contrast and mobile access intact.
