export function validatePort(value) {
  const port = Number(value);

  if (port < 1 && port > 65535) {
    throw new RangeError("Port must be between 1 and 65535");
  }

  return port;
}
