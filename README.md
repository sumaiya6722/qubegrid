
# QubeGrid – Theme Customization Interface

QubeGrid is a responsive storefront theme customization interface built with Next.js, React, TypeScript, and Tailwind CSS.

It allows users to customize different sections of an online store and see their changes reflected instantly in a live storefront preview.

## Features

- **General Settings:** Customize store name, primary color, secondary color, and font.
- **Header Settings:** Configure logo URL, navigation items, and announcement bar.
- **Hero Section:** Edit hero heading, subheading, background image, and button details.
- **Featured Products:** Select products, customize the section heading, and control the number of displayed products.
- **Footer Settings:** Customize footer description, social media links, and copyright text.
- **Live Preview:** View storefront changes in real time.
- **Responsive Preview:** Switch between desktop and mobile preview modes.
- **Section Visibility:** Enable or disable Hero and Featured Products sections.

## Technologies Used

- Next.js
- React
- TypeScript
- Tailwind CSS

## Getting Started

Follow these instructions to run the project locally.

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Directory

```bash
cd qubegrid-theme-editor
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

http://localhost:3000

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── editor/
│   │   ├── EditorDashboard.tsx
│   │   ├── EditorTabs.tsx
│   │   ├── GeneralSettings.tsx
│   │   ├── HeaderSettings.tsx
│   │   ├── HeroSettings.tsx
│   │   ├── FeaturedProductsSettings.tsx
│   │   └── FooterSettings.tsx
│   │
│   └── preview/
│       └── PreviewPanel.tsx
│
├── data/
│   ├── defaultTheme.ts
│   └── products.ts
│
└── types/
    └── theme.ts
```

## Component Architecture

The application follows a component-based architecture that separates the customization interface, live preview, data, and TypeScript types.

### 1. EditorDashboard

`EditorDashboard.tsx` is the main parent component responsible for managing the application's state.

It maintains three main pieces of state:

- `theme`: Stores all storefront customization settings.
- `activeTab`: Tracks the currently selected customization tab.
- `previewMode`: Controls whether the preview displays desktop or mobile layout.

It passes the relevant settings and update functions to child components through props.

### 2. Editor Settings Components

Each customization section has its own independent component:

- `GeneralSettings`
- `HeaderSettings`
- `HeroSettings`
- `FeaturedProductsSettings`
- `FooterSettings`

Each component receives two main props:

- `settings`: The current settings for that section.
- `onUpdate`: A callback function used to send updated settings back to the parent component.

This keeps each component focused on its own functionality.

### 3. PreviewPanel

`PreviewPanel.tsx` receives the complete theme settings as a prop and renders the storefront.

Whenever a user changes a setting, the updated state is passed to the preview component, allowing the storefront to update immediately without reloading the page.

### 4. State Management

The project uses React's built-in `useState` hook for state management.

The main theme state is managed in `EditorDashboard`, following a parent-to-child data flow.

When a user modifies a setting:

1. The child component calls its `onUpdate` callback.
2. The parent component receives the updated settings.
3. The parent updates the relevant section of the theme state.
4. The updated theme is passed to `PreviewPanel`.
5. React re-renders the preview with the latest values.

The spread operator is used to preserve existing theme settings while updating only the relevant section.

Example:

```tsx
setTheme((previousTheme) => ({
  ...previousTheme,
  hero: updatedSettings,
}));
```

This ensures that updating the Hero section does not overwrite other theme settings.

### 5. Data and Type Definitions

- `defaultTheme.ts` contains the initial storefront customization settings.
- `products.ts` contains predefined mock product data.
- `theme.ts` defines TypeScript interfaces for the application's settings and data structures.

These files help maintain consistent data structures and improve code organization.

## State Persistence

The application currently uses React local state to manage customization changes. No backend or database is required.

Customization changes are maintained in application state and reset when the page is refreshed.

## Deployment

**Live Demo:** YOUR_LIVE_DEPLOYMENT_URL

**GitHub Repository:** YOUR_GITHUB_REPOSITORY_URL

---
Built with Next.js, React, TypeScript, and Tailwind CSS.
