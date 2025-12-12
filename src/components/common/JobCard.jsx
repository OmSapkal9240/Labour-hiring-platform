import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import Card from '../ui/Card';
import Button from '../ui/Button';

const JobCard = ({ job }) => {
  const [translatedDescription, setTranslatedDescription] = useState(null);
  const [isTranslating, setIsTranslating] = useState(false);

  const translateTextLibre = async (text, targetLanguage) => {
    try {
      const response = await fetch('https://libretranslate.de/translate', {
        method: 'POST',
        body: JSON.stringify({
          q: text,
          source: 'auto',
          target: targetLanguage,
          format: 'text',
        }),
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.translatedText;
    } catch (error) {
      console.error('Translation error:', error);
      return null;
    }
  };

  const handleTranslate = async () => {
    setIsTranslating(true);
    const targetLanguage = 'hi';
    const cacheKey = `job-${job.id}-translation-${targetLanguage}`;

    const cachedTranslation = localStorage.getItem(cacheKey);
    if (cachedTranslation) {
      setTranslatedDescription(cachedTranslation);
      setIsTranslating(false);
      return;
    }

    const translation = await translateTextLibre(job.description, targetLanguage);
    if (translation) {
      localStorage.setItem(cacheKey, translation);
      setTranslatedDescription(translation);
    }
    setIsTranslating(false);
  };

  return (
    <Card className="flex flex-col">
      <h3 className="text-2xl font-bold text-green-400 mb-2">{job.title}</h3>
      <p className="text-gray-300 mb-4 flex-grow">{translatedDescription || job.description}</p>
      <div className="text-sm text-gray-400 mb-4">
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Posted by:</strong> {job.users?.name ?? 'N/A'}</p>
        <p><strong>Posted:</strong> {formatDistanceToNow(new Date(job.created_at), { addSuffix: true })}</p>
      </div>
      <p className="text-xl font-bold text-white mb-4">₹{job.wage}/day</p>
      <div className="flex gap-2">
        <Button className="w-full">Apply Now</Button>
        <Button 
          onClick={handleTranslate} 
          disabled={isTranslating}
          className="w-full disabled:bg-gray-500 flex items-center justify-center"
          variant="secondary"
        >
          {isTranslating ? (
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <title>Loading spinner</title>
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : 'Translate'}
        </Button>
      </div>
    </Card>
  );
};

export default JobCard;
