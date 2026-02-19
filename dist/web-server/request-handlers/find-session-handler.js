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
exports.findSessionHandler = void 0;
const server_error_1 = require("../utils/server-error");
const findSessionHandler = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { name } = req.query;
    if (!name || typeof name !== 'string') {
        throw new server_error_1.ValidationError('Query parameter "name" is required');
    }
    const findSessionUseCase = req.appProfile.getFindSessionUseCase();
    const sessionEntity = yield findSessionUseCase.execute({ name });
    res.send({ sessionId: sessionEntity.getId() });
});
exports.findSessionHandler = findSessionHandler;
