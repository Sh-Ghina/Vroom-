import api from "./api";
export const getVehicleBrands = async () => {
  const { data } = await api.get("/vehicles/brands/");

  return data.map((brand) => ({
    value: brand.id,
    label: brand.name,
  }));
};

export const getVehicleModels = async (brandId) => {
  const { data } = await api.get(`/vehicles/brands/${brandId}/models/`);

  return data.map((model) => ({
    value: model.id,
    label: model.name,
  }));
};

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

export const saveStepTwo = async (applicationId, formData) => {
  const payload = {
    car_brand: Number(formData.car_brand),
    car_model: Number(formData.car_model),
    custom_brand_name: formData.custom_brand_name,
    custom_model_name: formData.custom_model_name,
    plate_number: formData.plate_number,
    manufacture_year: Number(formData.manufacture_year),
    color: formData.color,
    custom_color_name: formData.custom_color_name,
    seats_num: Number(formData.seats_num),
    distinctive_signs: formData.distinctive_signs,
    driver_notes: formData.driver_notes,
  };

  const response = await api.post(
    `/drivers/applications/${applicationId}/vehicle/`,
    payload
  );

  return response.data;
};