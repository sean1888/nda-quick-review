export async function subscribeToMailchimp(email: string): Promise<{ success: boolean; error?: string }> {
  const apiKey = process.env.MAILCHIMP_API_KEY;
  const server = process.env.MAILCHIMP_SERVER;
  const listId = process.env.MAILCHIMP_LIST_ID;

  if (!apiKey || !server || !listId) {
    return { success: false, error: 'Mailchimp configuration missing' };
  }

  try {
    const response = await fetch(
      `https://${server}.api.mailchimp.com/3.0/lists/${listId}/members`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `apikey ${apiKey}`,
        },
        body: JSON.stringify({
          email_address: email,
          status: 'subscribed',
          tags: ['landing-page', 'early-access'],
        }),
      }
    );

    const data = await response.json();

    if (response.status === 200) {
      return { success: true };
    }

    if (data.title === 'Member Exists') {
      return { success: true };
    }

    return { success: false, error: data.detail || 'Failed to subscribe' };
  } catch (error) {
    return { success: false, error: 'Network error' };
  }
}