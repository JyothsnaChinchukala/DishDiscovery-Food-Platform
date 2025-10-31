import BASE_URL from "../apiConfig";

const getAllItems = async (props = {}) => {
  const { search = "" } = props;
  try {
    const params = new URLSearchParams();
    const s = (search || "").trim();
    if (s) params.set("search", s);
    const apiUrl = `${BASE_URL}/api/foods${
      params.toString() ? `?${params.toString()}` : ""
    }`;
    const options = {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    };

    const response = await fetch(apiUrl, options);
    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("getAllItems", {
      url: apiUrl,
      status: response.status,
      body: respText,
    });
    return response;
  } catch (error) {
    console.error("Items fetching error:", error);
    throw error;
  }
};

export default getAllItems;
