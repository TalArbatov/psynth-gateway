"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandlerPlugin = errorHandlerPlugin;
const domain_error_1 = require("../../app/errors/domain-error");
const domain_error_mapper_1 = require("../utils/domain-error-mapper");
const server_error_1 = require("../utils/server-error");
function isFastifyValidationError(err) {
    return typeof err === "object" && err !== null && "validation" in err;
}
function errorHandlerPlugin(app) {
    return __awaiter(this, void 0, void 0, function* () {
        app.setErrorHandler((err, request, reply) => __awaiter(this, void 0, void 0, function* () {
            if (reply.sent) {
                request.log.error({ err }, "Error after reply was sent");
                return;
            }
            let error = err;
            // 1) Validation errors
            if (err.code === "FST_ERR_VALIDATION" || isFastifyValidationError(err)) {
                const body = {
                    error: {
                        code: "VALIDATION_ERROR",
                        message: "Request validation failed",
                        requestId: request.id,
                        details: err.validation,
                    },
                };
                request.log.warn({ err }, "Validation error");
                return reply.status(400).send(body);
            }
            // 2) Domain errors -> ServerError
            if (error instanceof domain_error_1.DomainError) {
                error = (0, domain_error_mapper_1.mapDomainErrorToServerError)(error);
            }
            // 3) App errors (after mapping or thrown directly)
            if (error instanceof server_error_1.ServerError) {
                const level = error.statusCode >= 500 ? "error" : "warn";
                request.log[level]({ err: error }, "App error");
                const body = {
                    error: {
                        code: error.code,
                        message: error.expose ? error.message : "Internal server error",
                        requestId: request.id,
                        details: error.expose ? error.details : undefined,
                    },
                };
                return reply.status(error.statusCode).send(body);
            }
            // 4) Fallback
            const statusCode = typeof err.statusCode === "number" ? err.statusCode : 500;
            const isServerError = statusCode >= 500;
            request.log[isServerError ? "error" : "warn"]({ err }, "Unhandled error");
            const body = {
                error: {
                    code: isServerError ? "INTERNAL_SERVER_ERROR" : "REQUEST_ERROR",
                    message: isServerError ? "Internal server error" : err.message,
                    requestId: request.id,
                },
            };
            return reply.status(statusCode).send(body);
        }));
    });
}
