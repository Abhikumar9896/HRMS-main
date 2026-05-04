const fs = require('fs');
const axios = require('axios');
const xml2js = require('xml2js');

// Manually parse .env.local since dotenv is not installed
const envContent = fs.readFileSync('.env.local', 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

async function fetchEmployeeCodes() {
  const url = env.ESSL_BASE_URL;
  const username = env.ESSL_USERNAME;
  const password = env.ESSL_PASSWORD;

  const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetEmployeeCodes xmlns="http://tempuri.org/">
      <UserName>${username}</UserName>
      <Password>${password}</Password>
    </GetEmployeeCodes>
  </soap:Body>
</soap:Envelope>`;

  console.log('Fetching Employee Codes from:', url);
  
  try {
    const response = await axios.post(url, soapEnvelope, {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'http://tempuri.org/GetEmployeeCodes'
      }
    });

    const parser = new xml2js.Parser({ explicitArray: false });
    const parsed = await parser.parseStringPromise(response.data);
    
    // Check path in response. Usually it follows the pattern: Envelope.Body.MethodNameResponse.MethodNameResult
    const body = parsed["soap:Envelope"]["soap:Body"];
    const result = body["GetEmployeeCodesResponse"] ? body["GetEmployeeCodesResponse"]["GetEmployeeCodesResult"] : null;

    if (result) {
      console.log('Successfully fetched employee codes:');
      console.log(result);
    } else {
      console.log('No result found in response body:', JSON.stringify(body, null, 2));
    }
  } catch (err) {
    if (err.response) {
      console.error('Error Response:', err.response.data);
    } else {
      console.error('Error:', err.message);
    }
  }
}

fetchEmployeeCodes();
