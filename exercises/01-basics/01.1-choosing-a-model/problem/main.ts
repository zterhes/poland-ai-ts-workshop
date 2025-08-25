import { google } from '@ai-sdk/google';
import { generateText } from 'ai';

const model = google('gemini-2.0-flash');

const prompt = 'What is the capital of France?';

const result1 = await model.doGenerate({
  prompt: [
    {
      role: 'user',
      content: [
        {
          type: 'text',
          text: prompt,
        },
      ],
    },
  ],
});
console.log(result1?.content[0]?.text);

const result = await generateText({
  model,
  prompt,
});

console.log(result.text);
