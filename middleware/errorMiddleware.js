const errorHandler = (err, req, res, next) => {

    let statusCode = 500;
    let message = "Internal server error";

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = err.message;
    }

    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid ID or field value";
    }

    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message: message
    });
};

module.exports = errorHandler;

