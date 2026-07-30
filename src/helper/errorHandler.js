export const getBackendError = (error) => {
  const data = error.response?.data;

  if (!data) {
    return "Something went wrong.";
  }

  if (data.errors) {
    return Object.values(data.errors).flat().join("\n");
  }

  if (data.message) {
    return data.message;
  }

  if (data.detail) {
    return data.detail;
  }

  if (typeof data === "string") {
    return data;
  }

  return "Something went wrong.";
};
