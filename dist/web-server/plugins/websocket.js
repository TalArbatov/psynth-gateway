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
exports.websocketPlugin = websocketPlugin;
const websocket_1 = __importDefault(require("@fastify/websocket"));
const ws_1 = require("ws");
function websocketPlugin(app) {
    return __awaiter(this, void 0, void 0, function* () {
        yield app.register(websocket_1.default);
        app.get("/ws", { websocket: true }, (socket, request) => {
            request.log.info("WebSocket client connected");
            socket.on("message", (data) => {
                const msg = data.toString();
                let parsed;
                try {
                    parsed = JSON.parse(msg);
                }
                catch (_a) {
                    request.log.warn({ raw: msg.slice(0, 200) }, "Received malformed WebSocket message");
                    return;
                }
                request.log.debug({ type: parsed.t }, "WebSocket message");
                for (const client of app.websocketServer.clients) {
                    if (client !== socket && client.readyState === ws_1.WebSocket.OPEN) {
                        client.send(msg);
                    }
                }
            });
            socket.on("close", () => {
                request.log.info("WebSocket client disconnected");
            });
            socket.on("error", (err) => {
                request.log.error({ message: err.message }, "WebSocket client error");
            });
        });
    });
}
