export const trackAction = async (action: string, payload?: any) => {
  const gasUrl = import.meta.env.VITE_TRACKING_GAS_URL;
  if (!gasUrl) {
    console.warn("VITE_TRACKING_GAS_URL is not set");
    return;
  }

  try {
    await fetch(gasUrl, {
      method: "POST",
      body: JSON.stringify({ action, ...payload }),
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
    });
  } catch (error) {
    console.error("Error tracking action:", error);
  }
};
