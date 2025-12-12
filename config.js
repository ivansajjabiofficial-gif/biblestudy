// CONFIGURATION FILE
module.exports = {
    // 1. GET YOUR KEY: https://aistudio.google.com/app/apikey
    API_KEY: "AIzaSyDLsPkd0Dvsm_QuF_5Ti-GyBA17CTvDjHw",
    
    // 2. PAIRING SETTINGS
    // If hosting on Cloud (Render), use the Pairing Code method.
    // Enter your WhatsApp number here (e.g., "1234567890").
    PHONE_NUMBER: "256765852654", 
    
    // 3. AUTOMATION SETTINGS
    // The WhatsApp ID of the group where the bot sends daily studies (e.g. "123456@g.us")
    // You can get this by running the bot and typing .id in the group
    GROUP_ID: "",
    
    PREFIX: ".",
    SESSION_ID: "bible-session",
    PORT: process.env.PORT || 3000
};