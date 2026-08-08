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

export const saveStepThree = async (applicationId, formData) => {
  const data = new FormData();

  // Profile Photo
  if (formData.profilePhoto) {
    data.append("profile_photo", formData.profilePhoto);
  }

  // Driver License
  if (formData.driverLicense) {
    data.append("license_file", formData.driverLicense);
  }

  if (formData.licenseExpiry) {
    data.append(
      "license_file_expires_at",
      formatDate(formData.licenseExpiry)
    );
  }

  // National ID
  if (formData.national_id_front) {
    data.append(
      "national_id_front",
      formData.national_id_front
    );
  }

  if (formData.national_id_back) {
    data.append(
      "national_id_back",
      formData.national_id_back
    );
  }

  // Vehicle Registration
  if (formData.vehicleRegistration) {
    data.append(
      "vehicle_registration",
      formData.vehicleRegistration
    );
  }

  if (formData.registrationExpiry) {
    data.append(
      "vehicle_registration_expires_at",
      formatDate(formData.registrationExpiry)
    );
  }

  // Vehicle Insurance
  if (formData.vehicleInsurance) {
    data.append(
      "vehicle_insurance",
      formData.vehicleInsurance
    );
  }

  if (formData.insuranceExpiry) {
    data.append(
      "vehicle_insurance_expires_at",
      formatDate(formData.insuranceExpiry)
    );
  }

  // Vehicle Permit
  if (formData.vehiclePermit) {
    data.append(
      "vehicle_permit",
      formData.vehiclePermit
    );
  }

  if (formData.permitExpiry) {
    data.append(
      "vehicle_permit_expires_at",
      formatDate(formData.permitExpiry)
    );
  }

  // Vehicle Inspection
  if (formData.vehicleInspection) {
    data.append(
      "vehicle_inspection",
      formData.vehicleInspection
    );
  }

  if (formData.inspectionExpiry) {
    data.append(
      "vehicle_inspection_expires_at",
      formatDate(formData.inspectionExpiry)
    );
  }

  // Vehicle Images
  if (formData.vehicleFront) {
    data.append(
      "vehicle_image_front",
      formData.vehicleFront
    );
  }

  if (formData.vehicleBack) {
    data.append(
      "vehicle_image_back",
      formData.vehicleBack
    );
  }

  if (formData.vehicleSide) {
    data.append(
      "vehicle_image_side",
      formData.vehicleSide
    );
  }

  if (formData.vehicleInterior) {
    data.append(
      "vehicle_image_interior",
      formData.vehicleInterior
    );
  }

  const response = await api.post(
    `/drivers/applications/${applicationId}/documents/`,
    data,
    {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  }
)
  return response.data;
}

export const getStepFourReview = async (applicationId) => {
  const response = await api.get(
    `/drivers/applications/${applicationId}/review/`,
  );
console.log("STEP 4 API RESPONSE:", response.data);
  return response.data;
};
export const confirmDriverApplication = async (applicationId) => {
  const response = await api.post(
    `/drivers/applications/${applicationId}/confirm/`
  );

  console.log("CONFIRM APPLICATION RESPONSE:", response.data);

  return response.data;
};

export const cancelDriverApplication = async (applicationId) => {
  const response = await api.post(
    `/drivers/applications/${applicationId}/cancel/`
  );

  console.log("CANCEL APPLICATION RESPONSE:", response.data);

  return response.data;
};