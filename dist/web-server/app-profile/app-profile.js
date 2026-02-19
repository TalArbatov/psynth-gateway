"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppProfile = void 0;
const postgresql_1 = require("../../data-persistence/postgresql");
const session_postgres_entity_gateway_1 = require("../../adapters/postgres-gateways/session-postgres-entity-gateway");
const create_session_use_case_1 = require("../../app/use-cases/create-session-use-case");
const find_session_use_case_1 = require("../../app/use-cases/find-session-use-case");
class AppProfile {
    constructor(config) {
        this.pgPool = config.pgPool;
    }
    getSessionEntityGateway() {
        const postgresqlDb = new postgresql_1.PostgresqlDB(this.pgPool, "sessions");
        return new session_postgres_entity_gateway_1.SessionPostgresEntityGateway(postgresqlDb);
    }
    getCreateSessionUseCase() {
        return new create_session_use_case_1.CreateSessionUseCase(this.getSessionEntityGateway());
    }
    getFindSessionUseCase() {
        return new find_session_use_case_1.FindSessionUseCase(this.getSessionEntityGateway());
    }
}
exports.AppProfile = AppProfile;
