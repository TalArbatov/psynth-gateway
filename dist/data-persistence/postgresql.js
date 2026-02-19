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
exports.PostgresqlDB = void 0;
function buildUpdateSetClause(row, startIndex = 1) {
    const keys = Object.keys(row);
    const setClause = keys
        .map((key, i) => `${key}=$${startIndex + i}`)
        .join(", ");
    const values = keys.map((k) => row[k]);
    return { setClause, values };
}
class PostgresqlDB {
    constructor(db, tableName) {
        this.db = db;
        this.tableName = tableName;
    }
    get(whereClause) {
        return __awaiter(this, void 0, void 0, function* () {
            let query = `SELECT * FROM ${this.tableName}`;
            const params = [];
            if (whereClause) {
                query += ` WHERE ${whereClause.key} = $1`;
                params.push(whereClause.value);
            }
            const result = yield this.db.query(query, params);
            return result.rows;
        });
    }
    create(row) {
        return __awaiter(this, void 0, void 0, function* () {
            const keys = Object.keys(row);
            const values = Object.values(row);
            const columns = keys.join(", ");
            const placeholders = keys.map((_, i) => `$${i + 1}`).join(", ");
            const query = `INSERT INTO ${this.tableName} (${columns}) VALUES (${placeholders})`;
            yield this.db.query(query, values);
            return row;
        });
    }
    update(id, row) {
        return __awaiter(this, void 0, void 0, function* () {
            const { setClause, values } = buildUpdateSetClause(row, 1);
            const query = `UPDATE ${this.tableName} SET ${setClause} WHERE id = $${values.length + 1}`;
            yield this.db.query(query, [...values, id]);
        });
    }
    find(id) {
        return __awaiter(this, void 0, void 0, function* () {
            var _a;
            const query = `SELECT * FROM ${this.tableName} WHERE id = $1`;
            const result = yield this.db.query(query, [id]);
            return (_a = result.rows[0]) !== null && _a !== void 0 ? _a : null;
        });
    }
    query(text_1) {
        return __awaiter(this, arguments, void 0, function* (text, params = []) {
            const result = yield this.db.query(text, params);
            return result.rows;
        });
    }
}
exports.PostgresqlDB = PostgresqlDB;
