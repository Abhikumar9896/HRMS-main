const axios = require('axios');
const xml2js = require('xml2js');

async function test(serial) {
  const soapEnvelope = `<?xml version="1.0" encoding="utf-8"?>
<soap:Envelope xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xmlns:xsd="http://www.w3.org/2001/XMLSchema" xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetTransactionsLog xmlns="http://tempuri.org/">
      <FromDateTime>2026-05-01 00:00</FromDateTime>
      <ToDateTime>2026-05-01 23:59</ToDateTime>
      <SerialNumber>${serial}</SerialNumber>
      <UserName>essl2</UserName>
      <UserPassword>Rohtak@9776</UserPassword>
      <strDataList></strDataList>
    </GetTransactionsLog>
  </soap:Body>
</soap:Envelope>`;

  try {
    const response = await axios.post('http://www.esslcloud.com/lohchabgroup/WebAPIService.asmx', soapEnvelope, {
      headers: {
        'Content-Type': 'text/xml; charset=utf-8',
        'SOAPAction': 'http://tempuri.org/GetTransactionsLog'
      }
    });
    const parser = new xml2js.Parser({ explicitArray: false });
    const parsed = await parser.parseStringPromise(response.data);
    const dataList = parsed["soap:Envelope"]["soap:Body"]["GetTransactionsLogResponse"]["strDataList"];
    console.log("TSV Sample:");
    console.log(dataList ? dataList.split('\n').slice(0, 5).join('\n') : "Empty");
  } catch (err) {
    console.log(`Error:`, err.message);
  }
}

test('NYU7260402186');
