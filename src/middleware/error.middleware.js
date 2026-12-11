const errorHandler = (err, req, res, next) => {
  console.error(err.stack); // எரரை Console-ல் காட்ட
  res.status(500).json({
    success: false,
    message: err.message || "Something went wrong"
  });
};

module.exports = errorHandler;