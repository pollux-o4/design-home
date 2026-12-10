// One clipboard write owns feedback and the fallback for every copy action.
export async function writeClipboard(text, status, fallback) {
  try {
    await navigator.clipboard.writeText(text);
    status.textContent = "복사됨";
    return true;
  } catch {
    status.textContent = fallback;
    return false;
  }
}

// A Command binding for a fixed button.
export function bindClipboard(button, status, readText, fallback) {
  button.addEventListener("click", () => writeClipboard(readText(), status, fallback));
}
