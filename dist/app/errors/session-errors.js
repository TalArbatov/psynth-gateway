"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionNotFoundError = void 0;
const domain_error_1 = require("./domain-error");
class SessionNotFoundError extends domain_error_1.DomainError {
    constructor(name) {
        super(`Session not found: ${name}`);
        this.code = "SESSION_NOT_FOUND";
        this.name = "SessionNotFoundError";
    }
}
exports.SessionNotFoundError = SessionNotFoundError;
