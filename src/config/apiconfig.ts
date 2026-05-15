const withTrailingSlash = (url: string) => `${url.replace(/\/+$/, "")}/`;

export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

export const DOCUMENT_SERVER_URL = withTrailingSlash(
  import.meta.env.VITE_ONLYOFFICE_DOCUMENT_SERVER_URL || "http://localhost"
);
