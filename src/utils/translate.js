const translationsCache = {};

export async function translateText(text, targetLang) {
  if (targetLang === 'en') {
    return text;
  }

  const cacheKey = `${text}-${targetLang}`;
  if (translationsCache[cacheKey]) {
    return translationsCache[cacheKey];
  }

  try {
    const response = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        source: 'en',
        target: targetLang,
      }),
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const translatedText = data.translatedText;

    translationsCache[cacheKey] = translatedText;

    return translatedText;
  } catch (error) {
    console.error('Error translating text:', error);
    return text; // Fallback to original text
  }
}
