export const MAX_BODY = 20_000;
export const FIELD_LIMITS = {
  name: 120,
  email: 200,
  organization: 160,
  message: 4000,
};

/** The optional "type of help" choices. The form, the validator and the email share this list. */
export const HELP_TYPES = [
  { value: "product-development", label: "Product development" },
  { value: "operational-improvement", label: "Operational improvement" },
  { value: "technology-modernization", label: "Technology modernization" },
  { value: "ongoing-partnership", label: "Ongoing partnership" },
  { value: "collaboration-or-other", label: "Collaboration or other" },
];

export function helpLabel(value) {
  return HELP_TYPES.find((type) => type.value === value)?.label ?? "";
}

function clean(value, max) {
  return String(value ?? "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

function cleanBlock(value, max) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

export function validateInquiry(input) {
  const inquiry = {
    name: clean(input.name, FIELD_LIMITS.name),
    email: clean(input.email, FIELD_LIMITS.email),
    organization: clean(input.organization, FIELD_LIMITS.organization),
    help: clean(input.help, 60),
    message: cleanBlock(input.message, FIELD_LIMITS.message),
  };
  const errors = {};

  if (!inquiry.name) errors.name = "Tell us your name.";
  if (!inquiry.email) errors.email = "Add an email so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email)) {
    errors.email = "That email does not look complete.";
  }
  if (inquiry.help && !helpLabel(inquiry.help)) {
    errors.help = "Choose one of the listed options, or leave this blank.";
  }
  if (inquiry.message.length < 10) {
    errors.message = "Tell us a little more about what you’re trying to accomplish.";
  }

  return { inquiry, errors };
}
