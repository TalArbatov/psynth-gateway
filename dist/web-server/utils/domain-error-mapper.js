"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mapDomainErrorToServerError = mapDomainErrorToServerError;
const server_error_1 = require("./server-error");
const session_errors_1 = require("../../app/errors/session-errors");
function mapDomainErrorToServerError(err) {
    var _a;
    if (err instanceof session_errors_1.SessionNotFoundError) {
        return new server_error_1.ServerError({
            message: err.message,
            statusCode: 404,
            code: err.code,
            expose: true,
            cause: err,
        });
    }
    // Fallback
    return new server_error_1.ServerError({
        message: err.message,
        statusCode: 422,
        code: (_a = err.code) !== null && _a !== void 0 ? _a : "DOMAIN_ERROR",
        details: err,
        expose: true,
        cause: err,
    });
}
