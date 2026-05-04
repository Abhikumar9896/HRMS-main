const axios = require('axios');
const xml2js = require('xml2js');

async function test() {
  const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetTransactionsLog xmlns="http://tempuri.org/">
      <FromDateTime>2026-04-30 00:00</FromDateTime>
      <ToDateTime>2026-04-30 23:59</ToDateTime>
      <SerialNumber>NYU7260402186</SerialNumber>
      <UserName>essl2</UserName>
      <UserPassword>Rohtak@9776</UserPassword>
      <strDataList></strDataList>
    </GetTransactionsLog>
  </soap:Body>
</soap:Envelope>`;

  const response = await axios.post('http://www.esslcloud.com/lohchabgroup/WebAPIService.asmx', soapEnvelope, {
    headers: { 'Content-Type': 'text/xml; charset=utf-8', 'SOAPAction': 'http://tempuri.org/GetTransactionsLog' }
  });
  const parser = new xml2js.Parser({ explicitArray: false });
  const parsed = await parser.parseStringPromise(response.data);
  const dataList = parsed["soap:Envelope"]["soap:Body"]["GetTransactionsLogResponse"]["strDataList"];
  if (dataList) {
    const lines = dataList.trim().split('\n').slice(0, 30);
    console.log("Sample raw lines:");
    lines.forEach(l => console.log(JSON.stringify(l)));
    console.log("\nUnique columns count:", lines[0]?.split('\t').length);
    console.log("First line parts:", lines[0]?.split('\t'));
  }
}
test().catch(console.error);
