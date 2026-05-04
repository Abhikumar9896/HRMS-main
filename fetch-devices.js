const fs = require('fs');
const axios = require('axios');
const xml2js = require('xml2js');

// Manually parse .env.local
const envContent = fs.readFileSync('.env.local', 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

async function fetchDevices() {
  const url = env.ESSL_BASE_URL;
  const username = env.ESSL_USERNAME;
  const password = env.ESSL_PASSWORD;

  console.log(`Fetching device list from: ${url}`);

  const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetDeviceList xmlns="http://tempuri.org/">
      <UserName>${username}</UserName>
      <Password>${password}</Password>
      <Location></Location>
    </GetDeviceList>
  </soap:Body>
</soap:Envelope>`;

  try {
    const response = await axios.post(url, soapEnvelope, {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'http://tempuri.org/GetDeviceList'
      },
      timeout: 20000
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    const parsed = await parser.parseStringPromise(response.data);
    const result = parsed["soap:Envelope"]["soap:Body"]["GetDeviceListResponse"]["GetDeviceListResult"];

    console.log("Device List Data:");
    console.log(result);
  } catch (err) {
    console.error("Error:", err.message);
    if (err.response) console.log("Response Data:", err.response.data);
  }
}

fetchDevices();
