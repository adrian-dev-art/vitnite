import Groq from 'groq-sdk';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

console.log('🧪 Testing Groq API...\n');
console.log('API Key:', process.env.GROQ_API_KEY ? `${process.env.GROQ_API_KEY.substring(0, 10)}...` : 'NOT FOUND');

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

async function testGroqAPI() {
    try {
        console.log('\n📤 Sending test request to Groq API...');

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                {
                    role: 'user',
                    content: 'Say hello and confirm you are working!'
                }
            ],
            model: 'llama-3.1-8b-instant',
            temperature: 1,
            max_completion_tokens: 100,
            top_p: 1,
            stream: false
        });

        console.log('\n✅ SUCCESS! Groq API is working!\n');
        console.log('Response:', chatCompletion.choices[0]?.message?.content);
        console.log('\nModel used:', chatCompletion.model);
        console.log('Tokens used:', chatCompletion.usage);

    } catch (error) {
        console.error('\n❌ ERROR:', error.message);
        if (error.status) {
            console.error('Status:', error.status);
        }
        if (error.error) {
            console.error('Details:', error.error);
        }
    }
}

testGroqAPI();
