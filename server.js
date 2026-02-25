// server.js (Mock Data Version - โหลดข้อมูล 1,000 รายการจากไฟล์ JSON ภายนอก)
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000; 

// ----------------------------------------------------------------------
// 1. นำเข้าข้อมูล Mock Data จากไฟล์ JSON ภายนอก (1,000 รายการ)
// *** เปลี่ยนการเรียกใช้เป็นไฟล์ mock_hotels_1000.json ***
// ----------------------------------------------------------------------
const ALL_MOCK_HOTELS_DATA = require('./mock_hotels_1000.json'); 

// MOCK DATA: สถานที่ท่องเที่ยว (ยังคงอยู่ในไฟล์ server.js)
const mockAttractions = [
    { name: "สถานที่จำลอง (Mock Attraction) A", rating: 4.7, address: "สวนสาธารณะจำลอง (Mocked)" },
    { name: "สถานที่จำลอง (Mock Attraction) B", rating: 4.2, address: "พิพิธภัณฑ์จำลอง (Mocked)" },
    { name: "สถานที่จำลอง (Mock Attraction) C", rating: 4.6, address: "ตลาดน้ำจำลอง (Mocked)" },
];

// Middleware
app.use(cors()); 
app.use(express.json());

// ----------------------------------------------------------------------
// 2. API Endpoint สำหรับค้นหาโรงแรม/ที่พัก (ใช้ Mock Data 1,000 รายการ)
// ----------------------------------------------------------------------
app.get('/api/search/hotels', async (req, res) => {
    const { destination, maxprice } = req.query;

    if (!destination) {
        return res.status(400).json({ error: 'Missing destination.' });
    }

    // จำลองการค้นหาและกรองข้อมูล
    const destinationLower = destination.toLowerCase().trim();
    const maxPriceValue = maxprice ? parseInt(maxprice) : Infinity;

    const filteredHotels = ALL_MOCK_HOTELS_DATA
        .filter(hotel => {
            const addressLower = (hotel.address || '').toLowerCase();
            const matchesDestination = addressLower.includes(destinationLower);
            const isWithinPriceRange = hotel.mock_price <= maxPriceValue;
            return matchesDestination && isWithinPriceRange;
        })
        .slice(0, 8); // จำกัด 8 ผลลัพธ์

    await new Promise(resolve => setTimeout(resolve, 500)); 

    console.log(`Searching for hotels in ${destination} using Mock Data. Found ${filteredHotels.length} results.`);
    res.json({ success: true, hotels: filteredHotels }); 
});

// ----------------------------------------------------------------------
// 3. API Endpoint สำหรับค้นหาสถานที่ท่องเที่ยว
// ----------------------------------------------------------------------
app.get('/api/search/places', async (req, res) => {
    const { destination } = req.query;

    if (!destination) {
        return res.status(400).json({ error: 'Missing destination.' });
    }
    
    await new Promise(resolve => setTimeout(resolve, 500)); 

    console.log(`Searching for attractions in ${destination} using Mock Data.`);
    
    res.json({ success: true, destination: destination, attractions: mockAttractions });
});

// ----------------------------------------------------------------------
// 4. Endpoint สำหรับเสิร์ฟไฟล์ HTML (Frontend)
// ----------------------------------------------------------------------
app.use(express.static(path.join(__dirname, 'public')));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
    // แสดงจำนวนข้อมูลที่โหลดเพื่อตรวจสอบ
    console.log(`✅ Mock Data Loaded: มีข้อมูลโรงแรมทั้งหมด ${ALL_MOCK_HOTELS_DATA.length} รายการ`); 
    console.log(`Access the app at http://localhost:${PORT}/TripBudget.html`);
});