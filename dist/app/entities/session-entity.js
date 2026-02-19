"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionEntity = void 0;
const nanoid_1 = require("nanoid");
class SessionEntity {
    constructor(opts) {
        var _a, _b;
        this.id = (_a = opts.id) !== null && _a !== void 0 ? _a : (0, nanoid_1.nanoid)(8);
        this.name = opts.name;
        this.createdAt = (_b = opts.createdAt) !== null && _b !== void 0 ? _b : new Date();
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getCreatedAt() {
        return this.createdAt;
    }
}
exports.SessionEntity = SessionEntity;
