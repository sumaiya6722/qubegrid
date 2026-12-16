
# QubeGrid – Theme Customization Interface

QubeGrid is a theme customization interface built with Next.js, React, TypeScript, and Tailwind CSS. It allows users to customize different sections of an online storefront and see changes instantly through a live preview.

## Features

- **General Settings:** Customize store name, primary color, secondary color, and font family.
- **Header Settings:** Configure the logo URL, navigation links, and announcement bar.
- **Hero Section:** Customize the hero heading, subheading, background image, and button.
- **Featured Products:** Select products, customize the section heading, and control the number of displayed products.
- **Footer Settings:** Customize the footer description, social links, and copyright text.
- **Live Preview:** See storefront changes instantly while editing.
- **Responsive Preview:** Switch between desktop and mobile preview modes.
- **Section Visibility:** Enable or disable the Hero and Featured Products sections.
- **UI Animations:** Smooth transitions between editor tabs, animated storefront sections, and interactive hover effects.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Radix UI
- Motion (formerly Framer Motion)

## UI Component Libraries and Animations

- **shadcn/ui:** Used for reusable interface components such as buttons, inputs, tabs, selects, switches, and checkboxes.
- **Radix UI:** Provides accessible interaction primitives used by the UI component library.
- **Motion:** Used to create smooth transitions, animated section visibility, navigation hover effects, and interactive product cards.

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd qubegrid-theme-editor
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open the application

Visit http://localhost:3000 in your browser.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── editor/
│   │   ├── EditorDashboard.tsx
│   │   ├── EditorTabs.tsx
│   │   ├── GeneralSettings.tsx
│   │   ├── HeaderSettings.tsx
│   │   ├── HeroSettings.tsx
│   │   ├── FeaturedProductsSettings.tsx
│   │   └── FooterSettings.tsx
│   ├── preview/
│   │   └── PreviewPanel.tsx
│   └── ui/
├── data/
│   ├── defaultTheme.ts
│   └── products.ts
└── types/
    └── theme.ts
```

## Component Architecture and State Management

The application follows a component-based architecture.

### EditorDashboard

`EditorDashboard` is the main parent component. It manages the application's shared state, including:

- Theme settings
- Active editor tab
- Preview mode (desktop or mobile)

It passes the relevant settings and update functions to the child components.

### Editor Components

Each customization section has its own component:

- `GeneralSettings`
- `HeaderSettings`
- `HeroSettings`
- `FeaturedProductsSettings`
- `FooterSettings`

These components receive their current settings through props and send updated values to the parent through callback functions.

### PreviewPanel

`PreviewPanel` receives the complete theme configuration and renders the storefront preview.

Whenever a setting changes, React updates the shared state, and the preview reflects the changes automatically.

### State Management

React's `useState` hook manages the theme configuration.

When a specific section is updated, the spread operator preserves the other sections.

Example:

```tsx
setTheme((previousTheme) => ({
  ...previousTheme,
  hero: updatedSettings,
}));
```

This updates the Hero settings without overwriting the other theme settings.

### Data and Type Definitions

- `defaultTheme.ts`: Contains the initial theme configuration.
- `products.ts`: Contains mock product data.
- `theme.ts`: Defines TypeScript interfaces and types for the theme settings.

## Data Persistence

The application currently uses React state to manage theme settings. Changes are reflected in the live preview during the current session. Settings reset to their default values when the page is refreshed.



### Bonus Features

- [x] Smooth transitions when switching between desktop and mobile preview modes using Motion.
- [x] Local image upload preview for the Hero background using file selection and Next.js Image.
- [x] Remove uploaded Hero background image directly from the editor.
- [x] Temporary image preview using `URL.createObjectURL()` without requiring a backend or image upload API. Uploaded images are not permanently stored and will need to be selected again after refreshing the page.




## Deployment

- **Live Demo:** [Live Link](https://qubegrid-beta.vercel.app/)

## Author

Developed as a theme customization interface project using Next.js, React, TypeScript, and modern UI libraries.
