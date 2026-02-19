"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GeneralError = exports.ValidationError = exports.NotFoundError = exports.ServerError = void 0;
class ServerError extends Error {
    constructor(opts) {
        var _a;
        super(opts.message);
        this.name = "ServerError";
        this.statusCode = opts.statusCode;
        this.code = opts.code;
        this.details = opts.details;
        this.expose = (_a = opts.expose) !== null && _a !== void 0 ? _a : true;
        // @ts-expect-error
        if (opts.cause)
            this.cause = opts.cause;
    }
}
exports.ServerError = ServerError;
class NotFoundError extends ServerError {
    constructor(message = "Resource not found", details) {
        super({ message, statusCode: 404, code: "NOT_FOUND", details });
    }
}
exports.NotFoundError = NotFoundError;
class ValidationError extends ServerError {
    constructor(message = "Validation error", details) {
        super({ message, statusCode: 400, code: "VALIDATION_ERROR", details });
    }
}
exports.ValidationError = ValidationError;
class GeneralError extends ServerError {
    constructor(message = "General Error", details) {
        super({ message, statusCode: 500, code: "GENERAL", details });
    }
}
exports.GeneralError = GeneralError;
