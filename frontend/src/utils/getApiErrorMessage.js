export default function getApiErrorMessage(error, fallback) {
  const validationMessage = Object.values(error.response?.data?.errors ?? {})
    .flat()
    .find(Boolean);

  return validationMessage
    ?? error.response?.data?.message
    ?? fallback;
}
