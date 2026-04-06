const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTc3NTQ1OTgzMjk1MywiZW1haWwiOiJhbmFseXN0MkBleGFtcGxlLmNvbSIsInJvbGUiOiJhbmFseXN0IiwiaWF0IjoxNzc1NDYwMDIyLCJleHAiOjE3NzU1NDY0MjJ9.DfRkA2WzfM9ezlFcJzE9xobH5Z9o4YIakzZan9J8jDk";

async function getDashboard() {
  const response = await fetch("http://localhost:5000/api/dashboard/summary", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await response.json();
  console.log("Dashboard Summary:", data);
}

getDashboard().catch(console.error);
