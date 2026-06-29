const BASE_URL = "http://4.224.186.213/evaluation-service";

export async function Log(
  stack,
  level,
  packageName,
  message
) {
  try {
    const token = localStorage.getItem("access_token");

    await fetch(`${BASE_URL}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message,
      }),
    });
  } catch (err) {
    console.log(err);
  }
}