"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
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
exports.createServer = void 0;
const fastify_1 = __importDefault(require("fastify"));
const static_1 = __importDefault(require("@fastify/static"));
const cors_1 = __importDefault(require("@fastify/cors"));
const sensible_1 = __importDefault(require("@fastify/sensible"));
const path_1 = __importDefault(require("path"));
const local_app_profile_1 = require("./app-profile/local-app-profile");
const config_1 = require("./config");
const routes_1 = require("./utils/routes");
const requestHandlers = __importStar(require("./request-handlers/index"));
const error_handler_1 = require("./plugins/error-handler");
const websocket_1 = require("./plugins/websocket");
const registerRequestHandlers = (app) => {
    app.get(routes_1.routes.heartbeat, (_, res) => { res.send(1); });
    app.post(routes_1.routes.session.create, requestHandlers.createSessionHandler);
    app.get(routes_1.routes.session.find, requestHandlers.findSessionHandler);
};
const registerAppProfile = (app, appProfile) => {
    app.decorateRequest('appProfile', {
        getter() {
            return appProfile;
        }
    });
};
const registerPlugins = (app) => __awaiter(void 0, void 0, void 0, function* () {
    yield app.register(cors_1.default, {
        origin: (origin, cb) => {
            // allow non-browser tools (curl/postman) that send no Origin
            if (!origin)
                return cb(null, true);
            // allow localhost and production domains
            if (/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin) ||
                /^https?:\/\/([a-z0-9-]+\.)?talarbetov\.com(:\d+)?$/.test(origin)) {
                return cb(null, true);
            }
            cb(new Error("Not allowed by CORS"), false);
        },
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"],
    });
    yield app.register(sensible_1.default);
    yield app.register(error_handler_1.errorHandlerPlugin);
    yield app.register(websocket_1.websocketPlugin);
    const clientDir = config_1.Config.get('web-server.clientDir') || '../client/dist';
    const staticRoot = path_1.default.resolve(__dirname, '..', '..', clientDir);
    yield app.register(static_1.default, {
        root: staticRoot,
    });
    // SPA fallback: serve index.html for non-API, non-WS routes
    app.setNotFoundHandler((request, reply) => __awaiter(void 0, void 0, void 0, function* () {
        // Only serve SPA fallback for GET requests that look like page navigation
        if (request.method === 'GET' && !request.url.startsWith('/session') && !request.url.startsWith('/heartbeat') && !request.url.startsWith('/ws')) {
            return reply.sendFile('index.html');
        }
        return reply.status(404).send({
            error: {
                code: "NOT_FOUND",
                message: `Route ${request.method} ${request.url} not found`,
                requestId: request.id,
            },
        });
    }));
});
const createServer = () => __awaiter(void 0, void 0, void 0, function* () {
    const app = (0, fastify_1.default)({ logger: true });
    const config = { pgPool: config_1.Config.getPostgresPool() };
    const appProfile = new local_app_profile_1.LocalAppProfile(config);
    registerAppProfile(app, appProfile);
    yield registerPlugins(app);
    registerRequestHandlers(app);
    return app;
});
exports.createServer = createServer;
