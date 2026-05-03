const rawBase = process.env.REACT_APP_API_URL || "";

const normalizedBase = rawBase.trim()
  ? rawBase.endsWith("/")
    ? rawBase
    : `${rawBase}/`
  : "/";

export const API_URL = normalizedBase;
