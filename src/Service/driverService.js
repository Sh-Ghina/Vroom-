import api from "./api";

const formatDate = (date) => {
  if (!date) return null;

  const d = new Date(date);

  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(
    2,
    "0"
  )}-${String(d.getDate()).padStart(2, "0")}`;
};

export const saveStepOne = async (formData, applicationId = null) => {
  const endpoint = applicationId
    ? `/drivers/applications/${applicationId}/personal/`
    : `/drivers/applications/personal/`;

  const payload = {
    first_name: formData.firstName,
    last_name: formData.lastName,
    phone_number: formData.phone,
    birthdate: formatDate(formData.dob),
    national_id: formData.nationalId,
  };
const response = await api.post(endpoint, payload);

  return response.data;
};