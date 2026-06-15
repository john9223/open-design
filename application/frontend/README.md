# Frontend Setup

This is the React frontend for the Prompt Assistant application.

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

The application will run on `http://localhost:3000` by default.

## Features

- Simple and clean UI for entering prompts
- Real-time character count
- Loading state during processing
- Response display area
- Responsive design for mobile devices
- Clear button to reset form

## Project Structure

```
src/
├── components/
│   └── PromptForm.jsx    # Main prompt form component
├── styles/
│   └── PromptForm.css    # Form styling
├── App.jsx               # Main app component
├── App.css               # App styling
├── index.css             # Global styles
└── main.jsx              # Entry point
```

## Technologies

- React 18
- Vite
- Axios for API calls
- CSS for styling
