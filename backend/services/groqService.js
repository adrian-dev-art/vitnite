import Groq from 'groq-sdk';
import dotenv from 'dotenv';

import ApiLog from '../models/ApiLog.js';

// Load environment variables
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

class GroqService {
  // Generate comprehensive fitness and meal plan
  async generateFitnessPlan(fitnessProfile, user) {
    const startTime = Date.now();
    const prompt = this.buildPrompt(fitnessProfile, user);

    try {
      const completion = await groq.chat.completions.create({
        messages: [
          {
            role: 'system',
            content: 'You are an expert fitness coach and nutritionist. Create detailed, personalized workout and meal plans in JSON format. Be specific, practical, and motivating.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        model: 'llama-3.1-8b-instant',
        temperature: 1,
        max_completion_tokens: 4096,
        top_p: 1,
        stream: false,
        response_format: { type: 'json_object' }
      });

      const response = JSON.parse(completion.choices[0].message.content);

      // Log successful API call
      const duration = Date.now() - startTime;
      try {
        await ApiLog.create({
          endpoint: 'groq/generateFitnessPlan',
          method: 'POST',
          userId: user._id,
          tokens: completion.usage?.total_tokens || 0,
          duration: duration,
          status: 200,
          metadata: { model: 'llama-3.1-8b-instant' }
        });
      } catch (logError) {
        console.error('Failed to save API log:', logError);
      }

      return response;
    } catch (error) {
      console.error('Groq API Error:', error);

      // Log failed API call
      const duration = Date.now() - startTime;
      try {
        await ApiLog.create({
          endpoint: 'groq/generateFitnessPlan',
          method: 'POST',
          userId: user._id,
          tokens: 0,
          duration: duration,
          status: 500,
          metadata: { error: error.message }
        });
      } catch (logError) {
        console.error('Failed to save API log:', logError);
      }

      throw new Error('Failed to generate fitness plan from AI');
    }
  }

  buildPrompt(profile, user) {
    // Helper function to format goal for display
    const formatGoal = (goal) => {
      const goalMap = {
        'build_muscle': 'Build Muscle & Size',
        'lose_weight': 'Lose Weight & Get Lean',
        'endurance': 'Improve Endurance & Stamina',
        'general_fitness': 'General Fitness & Health',
        'strength': 'Maximize Strength & Power',
        'sport_specific': 'Sport-Specific Training'
      };
      return goalMap[goal] || goal;
    };

    // Build activities description
    const activitiesDesc = profile.activities && profile.activities.length > 0
      ? profile.activities.map(a => a.charAt(0).toUpperCase() + a.slice(1).replace('_', ' ')).join(', ')
      : 'General fitness';

    // Build dynamic fields description
    let dynamicInfo = '';
    if (profile.equipment && profile.equipment.length > 0) {
      dynamicInfo += `\n- Equipment Available: ${profile.equipment.join(', ')}`;
    }
    if (profile.runningPreference) {
      dynamicInfo += `\n- Running Preference: ${profile.runningPreference}`;
    }
    if (profile.yogaStyle) {
      dynamicInfo += `\n- Yoga Style: ${profile.yogaStyle}`;
    }

    return `
Create a comprehensive fitness and nutrition plan for the following user:

**User Information:**
- Name: ${user.name}
- Age: ${profile.age}
- Gender: ${profile.gender}
- Height: ${profile.height}cm
- Weight: ${profile.weight}kg
- Current Level: Level ${user.level} (${user.xp} XP)

**Fitness Profile:**
- Primary Goal: ${formatGoal(profile.primaryGoal)}
- Activities: ${activitiesDesc}
- Experience Level: ${profile.experience}
- Available Time: ${profile.availableTime} per session
- Training Days: ${profile.daysPerWeek} days per week${dynamicInfo}
- Injuries/Limitations: ${profile.injuries || 'None'}

**Nutrition Preferences:**
- Dietary Preferences: ${profile.dietaryPreferences || 'No specific preferences'}
- Allergies: ${profile.allergies && profile.allergies.length > 0 ? profile.allergies.join(', ') : 'None'}

Please generate a personalized plan in the following JSON format.

CRITICAL JSON FORMATTING RULES:
- ALL string values MUST be in double quotes (e.g., "8-10", "90 seconds")
- ALL number values must be plain numbers without quotes (e.g., 4, 45, 450)
- Do NOT use special characters like @ or unquoted text
- "reps" field must ALWAYS be a STRING in quotes (e.g., "8-10" or "12-15")
- "rest" field must ALWAYS be a STRING in quotes (e.g., "90 seconds" or "2 minutes")
- Ensure all JSON is valid and parseable

{
  "workoutPlan": {
    "weekNumber": 1,
    "schedule": [
      {
        "day": "Monday",
        "focus": "chest and triceps",
        "exercises": [
          {
            "name": "Bench Press",
            "sets": 4,
            "reps": "8-10",
            "rest": "90 seconds",
            "description": "Focus on controlled movement",
            "caloriesBurned": 45,
            "difficulty": "Intermediate",
            "benefits": "Targets the pectoralis major and anterior deltoids to improve upper body pressing strength and muscle hypertrophy",
            "tutorialLink": "https://www.youtube.com/watch?v=rT7DgCr-3pg"
          }
        ],
        "notes": "Focus on proper form and controlled tempo"
      }
    ],
    "tips": ["Stay hydrated throughout the day", "Get 7-8 hours of sleep for recovery"]
  },
  "mealPlan": {
    "weekNumber": 1,
    "schedule": [
      {
        "day": "Monday",
        "meals": [
          {
            "title": "Protein Oatmeal",
            "type": "breakfast",
            "ingredients": ["oats", "protein powder", "banana"],
            "instructions": "Cook oats with water, mix in protein powder when slightly cooled, top with sliced banana",
            "calories": 450,
            "protein": 30,
            "carbs": 55,
            "fats": 10,
            "prepTime": "10 minutes"
          }
        ],
        "totalCalories": 2200,
        "totalProtein": 160
      }
    ],
    "nutritionTips": ["Eat protein with every meal to support muscle recovery"]
  }
}

IMPORTANT: Create a hybrid plan that incorporates ALL selected activities (${activitiesDesc}). For example, if they selected both gym and running, include strength training days AND cardio/running days. Make the plan challenging but achievable, progressive, and tailored to their primary goal (${formatGoal(profile.primaryGoal)}). Include actual YouTube tutorial links for exercises when possible.
  
CRITICAL: For the "benefits" field, be VERY specific and scientific. Do NOT use generic phrases like "good for you". Explain exactly WHICH muscles are targeted and WHY it helps the user's specific goal (e.g., "Targets the upper pectorals to improve bench press lockout strength" or "Strengthens the vastus medialis to stabilize the knee for running").
`;
  }
}

export default new GroqService();
