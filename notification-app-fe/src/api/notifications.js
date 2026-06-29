const BASE_URL = "http://4.224.186.213/evaluation-service";

export async function fetchNotifications(
  page = 1,
  limit = 10,
  type = "All"
) {
  const token = localStorage.getItem("access_token");

  let url = `${BASE_URL}/notifications?page=${page}&limit=${limit}`;

  if (type !== "All") {
    url += `&notification_type=${type}`;
  }
  console.log(url);

  const response = await fetch(url, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch notifications");
  }

  return await response.json();
}