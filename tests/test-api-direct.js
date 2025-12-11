// Test directo de la API DeepSeek - simula lo que hace content.js

const API_KEY = 'sk-e7be3acd4a8f4a078c0d0c3ab746a830';

async function testGenerateProposal() {
  console.log('=== Testing DeepSeek API (simulating content.js) ===\n');

  const projectData = {
    title: 'Build a React Dashboard with Charts',
    description: 'I need a modern React dashboard application with interactive charts, data tables, and user authentication. Should be responsive and work on mobile.',
    skills: ['React', 'JavaScript', 'CSS', 'Chart.js'],
    budget: '$500 - $1000'
  };

  const settings = {
    cvContent: 'Senior Full Stack Developer with 5+ years experience. Expert in React, Node.js, and MongoDB. Built 50+ web applications.',
    proposalLanguage: 'en',
    proposalPreset: 'standard'
  };

  // Simulating the exact logic from content.js
  const selectedLanguage = settings.proposalLanguage || 'en';
  const preset = settings.proposalPreset || 'standard';

  let length = 'medium';
  let tone = 'professional';
  let focus = ['results'];
  let extras = ['portfolio'];

  let wordCountInstruction = `🚨 LONGITUD OBLIGATORIA: MÍNIMO 180 palabras, MÁXIMO 220 palabras.`;
  let toneInstruction = 'Tono formal y profesional.';

  let systemPrompt, userPrompt;

  if (selectedLanguage === 'en') {
    systemPrompt = `You write winning proposals for Freelancer.com. Write in ENGLISH only.

${wordCountInstruction}
${toneInstruction}

Structure: Hook (show understanding) → Experience (with examples) → What you'll deliver → Call to action.

Start writing immediately, no introduction.`;

    userPrompt = `Write proposal in ENGLISH for:

PROJECT: ${projectData.title}
${projectData.description}

Skills needed: ${projectData.skills.join(', ')}
Budget: ${projectData.budget}

MY PROFILE:
${settings.cvContent}

Write the proposal now in ENGLISH:`;
  }

  console.log('System Prompt:', systemPrompt.substring(0, 200) + '...\n');
  console.log('User Prompt:', userPrompt.substring(0, 200) + '...\n');

  const apiConfig = {
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userPrompt }
    ],
    temperature: 0.8,
    max_tokens: 1000
  };

  console.log('Sending request to DeepSeek API...\n');

  try {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
      },
      body: JSON.stringify(apiConfig)
    });

    console.log('Response status:', response.status, response.statusText);

    if (!response.ok) {
      const errorData = await response.json();
      console.error('API Error:', JSON.stringify(errorData, null, 2));
      return;
    }

    const data = await response.json();
    const proposalText = data.choices[0].message.content.trim();

    console.log('\n=== GENERATED PROPOSAL ===\n');
    console.log(proposalText);
    console.log('\n=== STATS ===');
    console.log('Word count:', proposalText.split(/\s+/).length);
    console.log('Character count:', proposalText.length);
    console.log('\n✅ API connection successful!');

  } catch (error) {
    console.error('\n❌ ERROR:', error.message);
    console.error('Stack:', error.stack);
  }
}

testGenerateProposal();
