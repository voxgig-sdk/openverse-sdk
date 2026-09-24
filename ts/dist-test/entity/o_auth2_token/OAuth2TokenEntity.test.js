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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const node_path_1 = __importDefault(require("node:path"));
const Fs = __importStar(require("node:fs"));
const node_test_1 = require("node:test");
const node_assert_1 = __importDefault(require("node:assert"));
const live_runner_1 = require("../../live-runner");
const live_entity_1 = require("../../live-entity");
const __1 = require("../../..");
const utility_1 = require("../../utility");
(0, utility_1.loadEnvLocal)(__dirname + '/../../../.env.local');
(0, node_test_1.describe)('OAuth2TokenEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when OPENVERSE_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('OPENVERSE_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.OpenverseSDK.test();
        const ent = testsdk.OAuth2Token();
        (0, node_assert_1.default)(null != ent);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.OPENVERSE_TEST_LIVE;
        for (const op of ['create']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'o_auth2_token.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "access_token": { "a": true, "h": "Access Token", "n": "access_token", "r": true, "sh": "The access token that can be used to authenticate requests.", "t": "`$STRING`", "key$": "access_token", "index$": 0 }, "expires_in": { "a": true, "h": "Expires In", "n": "expires_in", "r": true, "sh": "The number of seconds until the token expires.", "t": "`$INTEGER`", "key$": "expires_in", "index$": 1 }, "scope": { "a": true, "h": "Scope", "n": "scope", "r": true, "sh": "The scope of the token.", "t": "`$STRING`", "key$": "scope", "index$": 2 }, "token_type": { "a": true, "h": "Token Type", "n": "token_type", "r": true, "sh": "The type of token.", "t": "`$STRING`", "key$": "token_type", "index$": 3 } }, "name": "o_auth2_token", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "co": { "id": "POST /v1/auth_tokens/token/", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "POST", "o": "/v1/auth_tokens/token/", "q": {}, "r": {}, "s": [{ "lit": "v1" }, { "lit": "auth_tokens" }, { "lit": "token" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" } }, "relations": { "ancestors": [] }, "key$": "o_auth2_token", "name__orig": "o_auth2_token", "Name": "OAuth2Token", "name_": "o_auth2_token", "name-": "o-auth2-token", "NAME": "O_AUTH2_TOKEN", "index$": 4 }, { "active": true, "entity": "o_auth2_token", "key$": "BasicOAuth2TokenFlow", "kind": "basic", "name": "BasicOAuth2TokenFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "o_auth2_token_ref01" }, "m": {}, "o": "create", "s": [], "v": [], "index$": 0 }] }, 'OAuth2Token', { "POST /v1/auth_tokens/token/": { "protocol": "http", "operationId": "token", "requestBody": { "content": { "application/x-www-form-urlencoded": { "schema": { "type": "object", "description": "Serializes a request for an access token.\n\nThis is a dummy serializer for OpenAPI and is not actually used.", "properties": { "client_id": { "type": "string", "description": "The unique, public identifier of your application." }, "client_secret": { "type": "string", "description": "The secret key used to authenticate your application." }, "grant_type": { "enum": ["client_credentials"], "type": "string", "description": "* `client_credentials` - client_credentials", "x-ref": "#/components/schemas/GrantTypeEnum" } }, "required": ["client_id", "client_secret", "grant_type"], "x-ref": "#/components/schemas/OAuth2TokenRequest" } } }, "required": true }, "responses": { "200": { "content": { "application/json": { "schema": { "type": "object", "description": "Serializes the response for an access token.\n\nThis is a dummy serializer for OpenAPI and is not actually used.", "properties": { "access_token": { "type": "string", "description": "The access token that can be used to authenticate requests.", "key$": "access_token" }, "token_type": { "type": "string", "description": "The type of token. This will always be 'Bearer'.", "key$": "token_type" }, "expires_in": { "type": "integer", "description": "The number of seconds until the token expires.", "key$": "expires_in" }, "scope": { "type": "string", "description": "The scope of the token.", "key$": "scope" } }, "required": ["access_token", "expires_in", "scope", "token_type"], "x-ref": "#/components/schemas/OAuth2Token", "index$": 0 }, "examples": { "OK": { "value": { "access_token": "<Openverse API token>", "scope": "read write groups", "expires_in": 36000, "token_type": "Bearer" } } } } }, "description": "OK" }, "400": { "content": { "application/json": { "schema": { "title": "APIException", "type": "object", "properties": { "detail": { "type": "string", "description": "A description of what went wrong." } }, "x-ref": "#/components/schemas/APIException" } } }, "description": "Bad Request" }, "401": { "content": { "application/json": { "schema": { "title": "NotAuthenticated", "type": "object", "properties": { "detail": { "type": "string", "description": "A description of what went wrong." } }, "x-ref": "#/components/schemas/NotAuthenticated" }, "examples": { "Unauthorized": { "value": { "detail": "Authentication credentials were not provided." } } } } }, "description": "Unauthorized" } }, "parameters": [], "securitySource": "unspecified", "securitySchemes": { "Openverse API Token": { "type": "http", "scheme": "bearer" } } } });
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const o_auth2_token_ref01_ent = client.OAuth2Token();
        let o_auth2_token_ref01_data = setup.data.new.o_auth2_token['o_auth2_token_ref01'];
        o_auth2_token_ref01_data = (await o_auth2_token_ref01_ent.create(o_auth2_token_ref01_data)).data();
        (0, node_assert_1.default)(null != o_auth2_token_ref01_data);
    });
});
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/o_auth2_token/OAuth2TokenTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.OpenverseSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['o_auth2_token01', 'o_auth2_token02', 'o_auth2_token03'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'OPENVERSE_TEST_O_AUTH2_TOKEN_ENTID': idmap,
        'OPENVERSE_TEST_LIVE': 'FALSE',
        'OPENVERSE_TEST_EXPLAIN': 'FALSE',
        'OPENVERSE_APIKEY': '',
    });
    idmap = env['OPENVERSE_TEST_O_AUTH2_TOKEN_ENTID'];
    const live = 'TRUE' === env.OPENVERSE_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['OPENVERSE_TEST_O_AUTH2_TOKEN_ENTID'];
        idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {};
        if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
            throw new Error('Live ENTID must be a JSON object');
        }
        client = new __1.OpenverseSDK(merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            (0, utility_1.liveClientOptions)(),
            {
                apikey: env.OPENVERSE_APIKEY,
            },
            // 'extra || {}', not a bare 'extra': struct.merge returns UNDEFINED when the
            // last entry is undefined, and basicSetup is normally called with no
            // argument at all - so a bare 'extra' silently discarded the apikey
            // and server values above and handed the SDK undefined. Harmless
            // while there was nothing in that object; not harmless now.
            extra || {},
            { system: { fetch: transport.fetch } }
        ]));
    }
    const setup = {
        idmap,
        env,
        options,
        client,
        struct,
        data: entityData,
        explain: 'TRUE' === env.OPENVERSE_TEST_EXPLAIN,
        live,
        transport,
        now: Date.now(),
    };
    return setup;
}
//# sourceMappingURL=OAuth2TokenEntity.test.js.map