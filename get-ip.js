export async function handler(event, context) {
  const ip = event.headers['x-forwarded-for'] || event.ip || "Unknown";
  
  return {
    statusCode: 200,
    headers: { "Content-Type": "text/plain" },
    body: `Your IP: ${ip}`,
  };
}
