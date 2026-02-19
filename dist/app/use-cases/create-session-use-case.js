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
exports.CreateSessionUseCase = void 0;
const session_entity_1 = require("../entities/session-entity");
class CreateSessionUseCase {
    constructor(sessionEntityGateway) {
        this.sessionEntityGateway = sessionEntityGateway;
    }
    execute(input) {
        return __awaiter(this, void 0, void 0, function* () {
            const { name } = input;
            const sessionEntity = new session_entity_1.SessionEntity({ name });
            yield this.sessionEntityGateway.save(sessionEntity);
            return sessionEntity;
        });
    }
}
exports.CreateSessionUseCase = CreateSessionUseCase;
