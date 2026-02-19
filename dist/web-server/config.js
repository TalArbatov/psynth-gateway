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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Config = exports.once = void 0;
require("dotenv/config");
const config_1 = __importDefault(require("config"));
const pg_1 = require("pg");
const once = (cb) => {
    let t;
    return () => {
        if (!t)
            t = cb();
        return t;
    };
};
exports.once = once;
const Config = {
    get(key) {
        try {
            return config_1.default.get(key);
        }
        catch (_a) {
            return undefined;
        }
    },
    getPostgresPool: once(() => {
        var _a;
        const connectionConfig = config_1.default.get("postgresql");
        const pool = new pg_1.Pool(Object.assign(Object.assign({}, connectionConfig), { max: (_a = connectionConfig.max) !== null && _a !== void 0 ? _a : 10 }));
        pool.on("connect", () => {
            console.log("Postgres pool connected");
        });
        pool.on("error", (err) => {
            console.error("Unexpected Postgres pool error", err);
        });
        return pool;
    }),
    closePostgresPool: () => __awaiter(void 0, void 0, void 0, function* () {
        const pool = Config.getPostgresPool();
        yield pool.end();
    }),
};
exports.Config = Config;
