const token =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MTc3NTQ1OTgzMjk1MywiZW1haWwiOiJhbmFseXN0MkBleGFtcGxlLmNvbSIsInJvbGUiOiJhbmFseXN0IiwiaWF0IjoxNzc1NDYwMDIyLCJleHAiOjE3NzU1NDY0MjJ9.DfRkA2WzfM9ezlFcJzE9xobH5Z9o4YIakzZan9J8jDk";

async function createTransaction() {
  const response = await fetch("http://localhost:5000/api/transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      amount: 10000,
      type: "income",
      category: "Freelance",
      date: "2026-04-06",
      notes: "Project payment",
    }),
  });
  const data = await response.json();
  console.log("Create Transaction Response:", data);
}

createTransaction().catch(console.error);
