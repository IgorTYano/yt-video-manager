enum ContentType {
  // JSON
  JSON = "application/json",

  // XML
  XML = "application/xml",
  TEXT_XML = "text/xml",

  // Form
  FORM_URLENCODED = "application/x-www-form-urlencoded",
  FORM_DATA = "multipart/form-data",

  // Plain Text
  TEXT_PLAIN = "text/plain",
  TEXT_HTML = "text/html",
  TEXT_CSS = "text/css",
  TEXT_JAVASCRIPT = "text/javascript",

  // Binary
  OCTET_STREAM = "application/octet-stream",

  // Image
  IMAGE_JPEG = "image/jpeg",
  IMAGE_PNG = "image/png",
  IMAGE_GIF = "image/gif",
  IMAGE_SVG = "image/svg+xml",
  IMAGE_WEBP = "image/webp",

  // Document
  PDF = "application/pdf",

  // Archive
  ZIP = "application/zip",
  GZIP = "application/gzip",

  // Audio/Video
  AUDIO_MPEG = "audio/mpeg",
  VIDEO_MP4 = "video/mp4",

  // Other
  YAML = "application/x-yaml",
  CSV = "text/csv",

  // Server-Sent Event
  EVENT_STREAM = "text/event-stream",
}

export default ContentType;
