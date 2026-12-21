import { randomBytes } from "node:crypto";

export const phoneOf = (value) =>
  typeof value === "string"
    ? value
        .trim()
        .replace(/[\s()-]/g, "")
        .replace(/^\+91/, "")
    : "";

export const validPhone = (phone) =>
  /^[6-9]\d{9}$/.test(phone);

export const newApplicationNumber = () =>
  "B19-" + randomBytes(16).toString("hex").toUpperCase();

export const trackingFilter = (
  applicationNumber,
  inputPhone,
) => {
  const raw =
    typeof applicationNumber === "string"
      ? applicationNumber.trim()
      : "";

  const reference = raw.toUpperCase();

  const phone = phoneOf(inputPhone);

  // Mobile number is mandatory for every application.
  if (!validPhone(phone)) {
    return null;
  }

  // New application number
  if (/^B19-[A-F0-9]{32}$/.test(reference)) {
    return {
      applicationNumber: reference,
      phone,
    };
  }

  // Support old applications using MongoDB ID
  if (/^[a-f\d]{24}$/i.test(raw)) {
    return {
      _id: raw,
      phone,
    };
  }

  return null;
};

export const publicData = (item) => ({
  applicationNumber:
    item.applicationNumber || String(item._id),

  status: item.status,

  position: item.position,

  appliedAt: item.createdAt,

  updatedAt: item.updatedAt,
});