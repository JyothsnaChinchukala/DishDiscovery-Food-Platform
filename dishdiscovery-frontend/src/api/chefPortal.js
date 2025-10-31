import Cookies from "js-cookie";
import BASE_URL from "../apiConfig.js";

export const getChefItems = async () => {
  const token = Cookies.get("jwttoken");
  return await fetch(`${BASE_URL}/api/chef/items`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? `Bearer ${token}` : "",
    },
  });
};

/**
 * flow for creating an item:
 * 1) Request presigned PUT url from backend (/upload-url)
 * 2) PUT file directly to S3 (no Authorization header)
 * 3) POST item JSON to backend (/chef/item) with imageUrl = fileUrl
 */
export const postChefItem = async (form) => {
  const token = Cookies.get("jwttoken");
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // If image is a File, upload via presign flow
    let imageUrl = null;
    if (form.imageUrl && form.imageUrl instanceof File) {
      // request presigned url
      const presignRes = await fetch(`${BASE_URL}/api/uploadurl`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          filename: form.imageUrl.name,
          contentType: form.imageUrl.type || "application/octet-stream",
        }),
      });

      if (!presignRes.ok) return presignRes;
      const presignData = await presignRes.json();
      const { uploadUrl, key } = presignData;

      // upload to S3
      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        body: form.imageUrl,
      });

      if (!putRes.ok) {
        return new Response(
          JSON.stringify({
            message: "S3 upload failed",
            status: putRes.status,
          }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
      imageUrl = key;
    } else if (typeof form.imageUrl === "string") {
      // already a URL provided
      imageUrl = form.imageUrl;
    }

    // Create item on backend (JSON)
    const payload = {
      name: form.name,
      price: form.price,
      type: form.type,
      description: form.description,
      imageUrl: imageUrl,
    };

    const createRes = await fetch(`${BASE_URL}/api/chef/items`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    return createRes;
  } catch (e) {
    console.error("Network error in postChefItem:", e);
    throw e;
  }
};

/**
 * Edit item:
 * - If form.imageUrl is a File -> presign + upload -> use returned fileUrl
 * - Otherwise treat imageUrl as existing URL string and send it through
 */
export const editChefItem = async (form, id) => {
  const token = Cookies.get("jwttoken");
  console.info("editChefItem token:", token, "itemId:", id);
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    let imageUrl = null;
    if (form.imageUrl && form.imageUrl instanceof File) {
      const presignRes = await fetch(`${BASE_URL}/api/uploadurl`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          filename: form.imageUrl.name,
          contentType: form.imageUrl.type || "application/octet-stream",
        }),
      });

      if (!presignRes.ok) return presignRes;
      const presignData = await presignRes.json();
      const { uploadUrl, key } = presignData;

      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        body: form.imageUrl,
      });
      if (!putRes.ok) {
        return new Response(
          JSON.stringify({
            message: "S3 upload failed",
            status: putRes.status,
          }),
          {
            status: 500,
            headers: { "Content-Type": "application/json" },
          }
        );
      }
      imageUrl = key;
    } else if (typeof form.imageUrl === "string") {
      // keep value as-is; backend will normalize presigned/full URLs to S3 key
      imageUrl = form.imageUrl;
    }

    const payload = {
      name: form.name,
      price: form.price,
      type: form.type,
      description: form.description,
      imageUrl: imageUrl,
    };

    const response = await fetch(`${BASE_URL}/api/chef/items/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });
    console.info("editChefItem payload:", payload);
    const respText = await response
      .clone()
      .text()
      .catch(() => "<no-body>");
    console.info("editChefItem response:", response.status, respText);
    return response;
  } catch (e) {
    console.error("Network error in editChefItem:", e);
    throw e;
  }
};

export const deleteChefItem = async (id) => {
  const token = Cookies.get("jwttoken");
  if (!token) {
    return new Response(JSON.stringify({ message: "No token" }), {
      status: 401,
      headers: { "Content-Type": "application/json" },
    });
  }
  try {
    const response = await fetch(`${BASE_URL}/api/chef/items/${id}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });

    return response;
  } catch (e) {
    console.error("Network error in deleteChefItem:", e);
    throw e;
  }
};
