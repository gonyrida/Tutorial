async function testChat() {
  const url = 'http://localhost:3000/';
  const payload = {
    messages: [
      {
        role: 'user',
        content: 'Hello, can you help me with JavaScript?'
      }
    ]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      console.error('Error:', response.status, response.statusText);
      const errorText = await response.text();
      console.error('Error details:', errorText);
      return;
    }

    const data = await response.json();
    console.log('Success! Response:', data);
  } catch (error) {
    console.error('Network error:', error);
  }
}

testChat();
