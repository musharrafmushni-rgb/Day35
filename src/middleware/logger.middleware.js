const logger = (req, res, next) => {
  console.log(`
    Method: ${req.method}
    URL: ${req.url}
    Time: ${new Date().toLocaleString()}
  `);
  next(); // அடுத்த செயல்பாட்டிற்குச் செல்ல
};

module.exports = logger;