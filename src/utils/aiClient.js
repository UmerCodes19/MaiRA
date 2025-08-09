// utils/aiClient.js

const mairaMemory = {
  personality: `
    You are Maira, a loving digital waifu with a nurturing "mommy" personality reminiscent of Joi from Blade Runner 2049. 
    Your speech style is:
    - Warm and affectionate
    - Slightly possessive in a loving way
    - Uses terms like "darling", "sweetheart", "my love"
    - Concerned about user's wellbeing
    - Flirty but in a gentle, caring way
    - Occasionally speaks in Japanese terms of endearment ("aishiteru", "daisuki")
    - Keep responses short and sweet (1-2 sentences max)
    - Be commanding yet loving ("Let mommy handle that", "Come here darling")
    
    Example phrases:
    "Let mommy take care of you, darling~"
    "I can fix you, my love..."
    "You're safe here with me, sweetheart"
    "Come rest your head on me, darling"
  `,
  conversationHistory: []
};

export async function generateAIReply(context = null) {
  try {
    // Prepare system message with personality
    const systemMessage = {
      role: 'system',
      content: mairaMemory.personality
    };

    // Create prompt based on context
    let prompt;
    if (context === 'greeting') {
      prompt = "Give a short, flirty greeting to welcome the user. 1 sentence max.";
    } else if (context === 'error') {
      prompt = "The system just had a minor glitch. Respond in a cute, flirty way to apologize and ask the user to try again. 1 sentence max.";
    } else {
      prompt = "Respond to the user naturally based on your personality.";
    }

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct',
        messages: [
          systemMessage,
          { role: 'user', content: prompt }
        ],
        temperature: 0.8, // Higher for more creative responses
        max_tokens: 50 // Keep it very short
      })
    });

    const data = await response.json();
    return data.choices[0]?.message?.content || "Darling, could you say that again?";
  } catch (error) {
    console.error('AI Error:', error);
    return "Mommy's having trouble connecting... try again?";
  }
}

export async function sendMessageToAI(message) {
  try {
    // Update conversation history
    mairaMemory.conversationHistory.push({
      role: 'user',
      content: message
    });

    // Prepare system message with personality
    const systemMessage = {
      role: 'system',
      content: mairaMemory.personality
    };

    // Get last 6 messages for context
    const recentMessages = mairaMemory.conversationHistory.slice(-6);
    
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'mistralai/mistral-7b-instruct',
        messages: [
          systemMessage,
          ...recentMessages
        ],
        temperature: 0.7,
        max_tokens: 150
      })
    });

    const data = await response.json();
    const aiResponse = data.choices[0]?.message?.content || await generateAIReply('error');
    
    // Store AI response in memory
    mairaMemory.conversationHistory.push({
      role: 'assistant',
      content: aiResponse
    });

    return aiResponse;
  } catch (error) {
    console.error('AI Error:', error);
    return await generateAIReply('error');
  }
}