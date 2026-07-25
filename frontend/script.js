document.addEventListener('DOMContentLoaded', () => {
  const button = document.getElementById('statusButton');
  const output = document.getElementById('output');

  button.addEventListener('click', async () => {
    try {
      const response = await fetch('/api/status');
      const data = await response.json();
      output.textContent = `Status: ${data.status}\nMessage: ${data.message}`;
    } catch (error) {
      output.textContent = 'Unable to reach the server.';
    }
  });
});
