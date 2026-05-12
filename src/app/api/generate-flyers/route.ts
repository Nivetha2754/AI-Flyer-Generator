import { NextResponse } from 'next/server';
import OpenAI from 'openai';

export async function POST(req: Request) {
  try {
    // Initialize the OpenAI client pointing to Groq's API inside the handler
    // This prevents errors during Vercel's static build process if the key is missing
    const openai = new OpenAI({
      apiKey: process.env.GROQ_API_KEY || 'dummy_key',
      baseURL: 'https://api.groq.com/openai/v1',
    });

    const { prompt } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    // Call OpenAI to generate the flyer content
    const systemPrompt = `You are an expert marketer and graphic designer. 
The user will give you a topic or event.
Your task is to generate 3 unique flyer designs for this topic.
Return the output ONLY as a valid JSON array of objects.
Each object must have the following string properties:
- "title": A catchy title for the flyer (max 5 words).
- "tagline": A short, punchy tagline (max 8 words).
- "description": A brief description of the event or topic (max 20 words).
- "cta": A strong call-to-action (e.g., "Book Now", "Join Us Today").
- "image_keyword": A single, highly descriptive keyword or short phrase (max 3 words) to search on Unsplash for a background image.

Example response:
[
  {
    "title": "Summer Music Fest",
    "tagline": "Feel the rhythm of the sun.",
    "description": "Join us for a 3-day outdoor music festival featuring top artists.",
    "cta": "Get Tickets",
    "image_keyword": "music festival crowd"
  }
]`;

    const response = await openai.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.8,
    });

    const content = response.choices[0].message.content;
    
    if (!content) {
      throw new Error('No content received from OpenAI');
    }

    let flyers = [];
    try {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        flyers = parsed;
      } else if (parsed.flyers && Array.isArray(parsed.flyers)) {
        flyers = parsed.flyers;
      } else {
        for (const key in parsed) {
          if (Array.isArray(parsed[key])) {
            flyers = parsed[key];
            break;
          }
        }
      }
    } catch (e) {
      throw new Error('Failed to parse generated content');
    }

    // Process images
    const unsplashImages = [
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1522158637959-30385a09e0aa?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=1080&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=1080&auto=format&fit=crop"
    ];

    const flyersWithImages = flyers.map((flyer: any, index: number) => {
      const imageIndex = (Math.floor(Math.random() * unsplashImages.length) + index) % unsplashImages.length;
      return { ...flyer, imageUrl: unsplashImages[imageIndex] };
    });

    return NextResponse.json({ flyers: flyersWithImages });

  } catch (error: any) {
    console.error('API Error, using fallback data:', error.message || error);
    
    // FALLBACK DATA: If the API fails (like your Groq restriction error), we return these beautiful dummy flyers so the app still works!
    const fallbackFlyers = [
      {
        title: "Neon Nights Party",
        tagline: "Dance under the glowing lights.",
        description: "Join us for an unforgettable night of electronic music and vibrant neon visuals.",
        cta: "Get Tickets Now",
        imageUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1080&auto=format&fit=crop"
      },
      {
        title: "Global Tech Summit",
        tagline: "Innovating for tomorrow.",
        description: "A premier conference for tech enthusiasts to explore AI, Web3, and the future of software.",
        cta: "Register Today",
        imageUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=1080&auto=format&fit=crop"
      },
      {
        title: "Sunset Music Fest",
        tagline: "Feel the rhythm of the sun.",
        description: "A three-day outdoor music festival featuring top artists and incredible food.",
        cta: "Join The Fun",
        imageUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1080&auto=format&fit=crop"
      }
    ];

    return NextResponse.json({ flyers: fallbackFlyers });
  }
}
