const fs = require('fs');
const axios = require('axios');
const xml2js = require('xml2js');

const envContent = fs.readFileSync('.env.local', 'utf8');
const env = {};
envContent.split('\n').forEach(line => {
  const [key, value] = line.split('=');
  if (key && value) env[key.trim()] = value.trim();
});

const DEVICE_MAP = {
  "A6IR184260066": "B.GarhSR",
  "NYU7260402186": "Bahu.WS",
  "NYU7260401808": "Bahu SR",
  "A6IR194160350": "LMM Rohtak",
  "NFZ8251502231": "Bhiwani Renault",
  "NFZ8252503494": "Renault Jhajjar",
  "CGKK212560275": "MG SHOWROOM",
  "A6IR182962415": "LMM B.garh",
  "A6IR194160367": "Meham SR",
  "NFZ8243400800": "Jhajjar Chungi",
  "CGKK212260242": "B.GarhWS",
  "CGKK212560318": "MGWORKSHOP",
  "NFZ8235301575": "Honda WS",
  "NFZ8235301583": "MGHL CITY",
  "NYU7260402052": "Rohtak Tower"
};

async function generateReport() {
  const targetDate = "2026-05-01";
  console.log(`\n--- MACHINE HEALTH REPORT (${targetDate}) ---\n`);
  
  const results = [];

  for (const [serial, name] of Object.entries(DEVICE_MAP)) {
    const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetTransactionsLog xmlns="http://tempuri.org/">
      <FromDateTime>${targetDate} 00:00</FromDateTime>
      <ToDateTime>${targetDate} 23:59</ToDateTime>
      <SerialNumber>${serial}</SerialNumber>
      <UserName>${env.ESSL_USERNAME}</UserName>
      <UserPassword>${env.ESSL_PASSWORD}</UserPassword>
      <strDataList></strDataList>
    </GetTransactionsLog>
  </soap:Body>
</soap:Envelope>`;

    try {
      const start = Date.now();
      const response = await axios.post(env.ESSL_BASE_URL, soapEnvelope, {
        headers: { 'Content-Type': 'text/xml; charset=utf-8', 'SOAPAction': 'http://tempuri.org/GetTransactionsLog' },
        timeout: 15000
      });
      const duration = Date.now() - start;
      const parser = new xml2js.Parser({ explicitArray: false });
      const parsed = await parser.parseStringPromise(response.data);
      const dataList = parsed["soap:Envelope"]["soap:Body"]["GetTransactionsLogResponse"]["strDataList"];
      const count = dataList ? dataList.trim().split('\n').length : 0;
      
      results.push({ name, serial, status: "OK", logs: count, time: `${duration}ms` });
    } catch (err) {
      results.push({ name, serial, status: "ERROR", logs: 0, error: err.message });
    }
  }

  console.table(results);
}

generateReport();
