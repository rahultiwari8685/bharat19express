import { randomInt } from "node:crypto";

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
  `B19-${randomInt(100000, 1000000)}`;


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

  if (!validPhone(phone)) {
    return null;
  }

  if (
    /^B19-\d{6}$/.test(reference) ||
    /^B19-\d{4}-\d{6}$/.test(reference) ||
    /^B19-[A-F0-9]{16}$/.test(reference) ||
    /^B19-[A-F0-9]{32}$/.test(reference)
  ) {
    return {
      applicationNumber: reference,
      phone,
    };
  }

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