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

const DEVICE_SERIALS = [
  "A6IR184260066", "NYU7260402186", "NYU7260401808", "A6IR194160350",
  "NFZ8251502231", "NFZ8252503494", "CGKK212560275", "A6IR182962415",
  "A6IR194160367", "NFZ8243400800", "CGKK212260242", "CGKK212560318",
  "NFZ8235301575", "NFZ8235301583", "NYU7260402052"
];

async function debugAttendance() {
  const url = env.ESSL_BASE_URL;
  const username = env.ESSL_USERNAME;
  const password = env.ESSL_PASSWORD;
  const targetDate = "2026-05-01";

  console.log(`Checking logs for: ${targetDate}`);

  for (const serial of DEVICE_SERIALS) {
    const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetTransactionsLog xmlns="http://tempuri.org/">
      <FromDateTime>${targetDate} 00:00</FromDateTime>
      <ToDateTime>${targetDate} 23:59</ToDateTime>
      <SerialNumber>${serial}</SerialNumber>
      <UserName>${username}</UserName>
      <UserPassword>${password}</UserPassword>
      <strDataList></strDataList>
    </GetTransactionsLog>
  </soap:Body>
</soap:Envelope>`;

    try {
      const response = await axios.post(url, soapEnvelope, {
        headers: {
          'Content-Type': 'text/xml; charset=utf-8',
          'SOAPAction': 'http://tempuri.org/GetTransactionsLog'
        },
        timeout: 15000
      });

      const parser = new xml2js.Parser({ explicitArray: false });
      const parsed = await parser.parseStringPromise(response.data);
      const dataList = parsed["soap:Envelope"]["soap:Body"]["GetTransactionsLogResponse"]["strDataList"];

      if (dataList) {
        const lines = dataList.trim().split('\n');
        console.log(`[${serial}] Found ${lines.length} total logs`);
        console.log(`Sample: ${lines.slice(0, 3).join(' | ')}`);
        
        const codes = lines.map(l => l.split('\t')[0]);
        if (codes.includes('241')) console.log(`!!! Found 241 in ${serial}`);
        if (codes.includes('376')) console.log(`!!! Found 376 in ${serial}`);
      }
    } catch (err) {
      console.log(`[${serial}] Error: ${err.message}`);
    }
  }
}

debugAttendance();
