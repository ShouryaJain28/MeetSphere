let IS_PROD = true;

const server = IS_PROD
    ? "https://meetsphere-16sw.onrender.com"
    : "http://localhost:8000";

export default server;