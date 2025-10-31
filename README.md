# AI Study Buddy

AI Study Buddy is a web application designed to help students learn smarter using Chrome’s built-in AI APIs. It includes features like summarization, quiz generation, grammar correction, and multilingual support.

## Features
- **Smart Summarizer**: Summarizes study material using the Summarizer API.
- **Quiz Generator**: Generates quiz questions using the Prompt API.
- **Grammar Coach**: Corrects grammar using the Proofreader API.
- **Multilingual Support**: Translates content using the Translator API.

## Tech Stack
- Next.js
- Tailwind CSS
- Chrome Built-in AI APIs (Gemini Nano)

## Setup Instructions
1. Clone the repository
2. Run `npm install` to install dependencies
3. Run `npm run dev` to start the development server
4. Open `http://localhost:3000` in your browser

## License
This project is licensed under the MIT License.

## Chrome AI API Integration

This project integrates simulated Chrome built-in AI APIs:

### Features
- **Summarizer API**: Summarizes study material.
- **Prompt API**: Generates quiz questions.
- **Proofreader API**: Corrects grammar.
- **Translator API**: Translates text to other languages.

### Usage
1. Paste your study material in the textarea.
2. Click one of the buttons to apply an AI feature.
3. View the result below.

### File Structure
- `utils/chromeAI.js`: Contains utility functions for AI features.
- `pages/index.js`: Frontend UI with example usage.

> Note: These are simulated API calls. Replace with actual Chrome AI API logic when available.
