export const allowedStatuses = [
  "Not started",
  "On Hold",
  "In progress",
  "Done",
];

export function isValidStatus(status) {
  return allowedStatuses.includes(status);
}

export function isNonNegativeInteger(value) {
  return Number.isInteger(value) && value >= 0;
}

export function isValidTaskText(text) {
  return typeof text === "string" && text.trim() !== "";
}