# O‘rolboy Jumanazarov — Full-Stack Developer Portfolio

A personal developer portfolio built with **React**, **Tailwind CSS**, **Framer Motion**, **React Icons**, and **EmailJS**, designed around a dark forest-green and lime aesthetic (`#101713`, `#15211A`, and `#CCFF6E`).

## Highlights & Interactive Features

- **About Me Terminal (`src/components/sections/About.js`)**: Presents background and engineering experience inside a styled terminal window with a live typewriter animation, blinking cursor, and controls to skip or replay the typing sequence.
- **Tech Stack Grid (`src/components/sections/Skills.js` & `src/components/ui/SkillCard.js`)**: Organizes `FRONTEND`, `BACKEND`, and `TOOLS` categories using real technology icons from `react-icons/si` with hover highlights and item counts.
- **Stacked Project Cards (`src/components/sections/Projects.js` & `src/components/ui/ProjectCard.js`)**: Uses sticky positioning (`top` offsets) so project cards layer smoothly over one another while scrolling, displaying numbered indices (`01`, `02`, ...), tags, previews, and external links.
- **Contact Form Integration**: Connects visitor messages directly to EmailJS using environment variables.
- **Bilingual Support**: Switches between Uzbek (`uz`) and English (`en`) content across sections via `LanguageContext`.

## Tech Stack

- **Frontend**: React, React Router DOM, Tailwind CSS, Framer Motion
- **Icons**: React Icons (`react-icons/si`, `react-icons/fa`), Lucide React
- **Backend & Tooling**: Node.js, Express.js, Git, GitHub, Postman
- **Email Service**: `@emailjs/browser`

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   npm install @emailjs/browser react-icons lucide-react
   ```

2. **Configure environment variables**

   Create a `.env` file in the project root (`package.json` level) with your EmailJS public and template identifiers (never place your EmailJS Private Key in `.env` or client code):

   ```env
   REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
   REACT_APP_EMAILJS_SERVICE_ID=your_service_id
   REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

## Project Structure

```text
src/
├── components/
│   ├── sections/
│   │   ├── About.js
│   │   ├── Projects.js
│   │   └── Skills.js
│   └── ui/
│       ├── Button.js
│       ├── ProjectCard.js
│       ├── Reveal.js
│       ├── SectionHeading.js
│       └── SkillCard.js
├── context/
│   └── LanguageContext.js
├── data/
│   ├── projects.js
│   └── skills.js
└── App.js
```