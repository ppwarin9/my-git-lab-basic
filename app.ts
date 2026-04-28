import * as dotenv from 'dotenv';

// โหลดค่าจากไฟล์ .env
dotenv.config();

const port = process.env.PORT || 3000;
const dbUser = process.env.DB_USER;

function startServer() {
    console.log(`🚀 Server is running on http://localhost:${port}`);
    console.log(`🔑 Database User: ${dbUser}`);
}

startServer();
