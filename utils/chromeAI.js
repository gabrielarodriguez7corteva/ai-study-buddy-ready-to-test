// utils/chromeAI.js

async function createAndMonitor(apiName, createOptions, onProgress) {
  const API = self[apiName];
  if (!API) {
    throw new Error(`${apiName} API not supported by this browser.`);
  }

  const availability = await API.availability(createOptions);
  console.log(`${apiName} availability is '${availability}'.`);

  if (availability === 'not-available') {
    throw new Error(`${apiName} is not available on this device.`);
  }

  console.log(`Creating ${apiName}... This may trigger a model download.`);
  const instance = await API.create({
    ...createOptions,
    monitor(m) {
      m.addEventListener('downloadprogress', (e) => {
        const progress = Math.round(e.loaded * 100);
        console.log(`${apiName} DOWNLOAD PROGRESS: ${progress}%`);
        if (onProgress) {
          onProgress(progress);
        }
      });
      m.addEventListener('statechanged', (e) => {
        console.log(`${apiName} state changed to: ${e.state}`);
      });
    }
  });

  console.log(`${apiName} is ready.`);
  return instance;
}

export async function summarizeText(text, onProgress) {
  let summarizer;
  try {
    summarizer = await createAndMonitor('Summarizer', {}, onProgress);
    const stream = summarizer.summarizeStreaming(text);
    let result = '';
    for await (const chunk of stream) {
      result += chunk;
    }
    return result;
  } finally {
    if (summarizer) summarizer.destroy();
  }
}

export async function generateQuiz(text, onProgress) {
  // 1. Check for the NEW API name: 'LanguageModel'
  if (!('LanguageModel' in self)) {
    throw new Error("LanguageModel API not supported by this browser. Ensure the 'Prompt API' flag is enabled in chrome://flags.");
  }

  let session;
  try {
    console.log("Creating LanguageModel session... This uses the already downloaded model.");

    // 2. Create a session, adding our progress monitor
    session = await LanguageModel.create({
      // We can provide a system prompt to guide the AI
      initialPrompts: [{
        role: 'system',
        content: 'You are a helpful assistant that generates quiz questions based on provided text.'
      }],
      monitor(m) {
        m.addEventListener('statechanged', (e) => {
          // Note: LanguageModel doesn't have a separate download, so we just monitor its state.
          console.log(`LanguageModel session state changed to: ${e.state}`);
          // We can simulate progress here for UI consistency
          if (e.state === 'busy' && onProgress) onProgress(50);
          if (e.state === 'ready' && onProgress) onProgress(100);
        });
      }
    });

    console.log("LanguageModel session is ready. Generating quiz...");
    
    // 3. Construct the user's prompt
    const userPrompt = `Generate 2 quiz questions based on the following content:\n${text}`;
    
    // 4. Call promptStreaming on the session object
    const stream = await session.promptStreaming(userPrompt);

    let result = '';
    for await (const chunk of stream) {
      result += chunk;
    }
    return result;

  } finally {
    // 5. Destroy the session to release resources
    if (session) {
      console.log("Destroying LanguageModel session.");
      session.destroy();
    }
  }
}

export async function proofreadText(text, onProgress) {
  let proofreader;
  try {
    proofreader = await createAndMonitor('Proofreader', {}, onProgress);
    const { correctedInput } = await proofreader.proofread(text);
    return correctedInput;
  } finally {
    if (proofreader) proofreader.destroy();
  }
}

export async function translateText(text, sourceLang, targetLang, onProgress) {
  let translator;
  try {
    translator = await createAndMonitor('Translator', { sourceLanguage: sourceLang, targetLanguage: targetLang }, onProgress);
    const stream = translator.translateStreaming(text);
    let result = '';
    for await (const chunk of stream) {
      result += chunk;
    }
    return result;
  } finally {
    if (translator) translator.destroy();
  }
}