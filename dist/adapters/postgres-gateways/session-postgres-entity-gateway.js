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
exports.SessionPostgresEntityGateway = void 0;
const session_entity_1 = require("../../app/entities/session-entity");
const mapRowToEntity = (row) => {
    return new session_entity_1.SessionEntity({
        id: row.id,
        name: row.name,
        createdAt: new Date(row.created_at),
    });
};
const mapEntityToRow = (session) => {
    return {
        id: session.getId(),
        name: session.getName(),
        created_at: session.getCreatedAt().toISOString(),
    };
};
class SessionPostgresEntityGateway {
    constructor(db) {
        this.db = db;
    }
    save(session) {
        return __awaiter(this, void 0, void 0, function* () {
            yield this.db.create(mapEntityToRow(session));
        });
    }
    findById(id) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield this.db.find(id);
            if (result)
                return mapRowToEntity(result);
            else
                return null;
        });
    }
    findByName(name) {
        return __awaiter(this, void 0, void 0, function* () {
            const result = yield this.db.get({ key: 'name', value: name });
            if (result.length > 0)
                return mapRowToEntity(result[0]);
            else
                return null;
        });
    }
}
exports.SessionPostgresEntityGateway = SessionPostgresEntityGateway;
