const handleError = (res, error) => {
  console.error("Error:", error)
  const message = error instanceof Error ? error.message : String(error);
  if (error instanceof Error) {
    return res.status(400).json({
      success: false,
      message: message,
    });
  }
  return res.status(500).json({
    success: false,
    message: "Error interno del servidor",
  });
}

module.exports = { handleError };
