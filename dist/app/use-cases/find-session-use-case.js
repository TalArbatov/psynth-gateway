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
exports.FindSessionUseCase = void 0;
const session_errors_1 = require("../errors/session-errors");
class FindSessionUseCase {
    constructor(sessionEntityGateway) {
        this.sessionEntityGateway = sessionEntityGateway;
    }
    execute(input) {
        return __awaiter(this, void 0, void 0, function* () {
            const { name } = input;
            const session = yield this.sessionEntityGateway.findByName(name);
            if (!session) {
                throw new session_errors_1.SessionNotFoundError(name);
            }
            return session;
        });
    }
}
exports.FindSessionUseCase = FindSessionUseCase;
