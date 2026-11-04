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
(0, node_test_1.describe)('AudioEntity', async () => {
    // Per-test live pacing. Delay is read from sdk-test-control.json's
    // `test.live.delayMs`; only sleeps when OPENVERSE_TEST_LIVE=TRUE.
    (0, node_test_1.afterEach)((0, utility_1.liveDelay)('OPENVERSE_TEST_LIVE'));
    (0, node_test_1.test)('instance', async () => {
        const testsdk = __1.OpenverseSDK.test();
        const ent = testsdk.Audio();
        (0, node_assert_1.default)(null != ent);
    });
    class FailHook extends __1.BaseFeature {
        name = 'failhook';
        version = '0.0.1';
        active = true;
        unexpected = 0;
        init() { }
        PreSpec() { throw new Error('audio hook failed'); }
        PreUnexpected() { this.unexpected++; }
    }
    (0, node_test_1.test)('stream-error', async () => {
        const offline = { net: { offline: true } };
        await node_assert_1.default.rejects(async () => {
            for await (const _item of __1.OpenverseSDK.test(offline).Audio().stream('list')) { }
        }, /offline/);
        for await (const _item of __1.OpenverseSDK.test(offline).Audio()
            .stream('list', undefined, { ctrl: { throw: false } })) { }
        if (null != __1.config.feature?.rbac) {
            const denied = __1.OpenverseSDK.test(undefined, { feature: { rbac: { active: true, deny: true } } });
            await node_assert_1.default.rejects(async () => {
                for await (const _item of denied.Audio().stream('list')) { }
            }, (err) => 'rbac_denied' === err.code);
        }
    });
    (0, node_test_1.test)('stream-ctrl', async () => {
        const explain = {};
        const ctrl = { explain };
        for await (const _item of __1.OpenverseSDK.test().Audio().stream('list', undefined, { ctrl })) { }
        node_assert_1.default.deepStrictEqual(Object.keys(ctrl), ['explain']);
        (0, node_assert_1.default)(explain === ctrl.explain && 0 < Object.keys(explain).length);
    });
    (0, node_test_1.test)('unexpected', async () => {
        const hook = new FailHook();
        const client = new __1.OpenverseSDK({ feature: { test: { active: true } }, extend: [hook] });
        await node_assert_1.default.rejects(client.Audio().list(), /hook failed/);
        (0, node_assert_1.default)(0 < hook.unexpected);
        const fired = hook.unexpected;
        node_assert_1.default.strictEqual(await client.Audio().list(undefined, { throw: false }), undefined);
        (0, node_assert_1.default)(fired < hook.unexpected);
    });
    (0, node_test_1.test)('validate', async (t) => {
        if (null == __1.config.feature?.validate) {
            t.skip('feature not present in this SDK: validate');
            return;
        }
        const client = __1.OpenverseSDK.test(undefined, { feature: { validate: { active: true } } });
        await node_assert_1.default.rejects(client.Audio().list({ "category": 1 }), (err) => 'validate_failed' === err.code);
    });
    (0, node_test_1.test)('basic', async (t) => {
        const live = 'TRUE' === process.env.OPENVERSE_TEST_LIVE;
        for (const op of ['create', 'list', 'load']) {
            if (!live && (0, utility_1.maybeSkipControl)(t, 'entityOp', 'audio.' + op, live))
                return;
        }
        const setup = basicSetup();
        if (setup.live) {
            return (0, live_entity_1.runLiveEntity)(setup, { "active": true, "alias": { "field": {} }, "fields": { "alt_files": { "a": true, "h": "Alt Files", "n": "alt_files", "r": true, "ro": true, "sh": "JSON describing alternative files for this audio.", "t": "`$ARRAY`", "key$": "alt_files", "index$": 0 }, "attribution": { "a": true, "h": "Attribution", "n": "attribution", "r": true, "ro": true, "sh": "Legally valid attribution for the media item in plain-text English.", "t": "`$STRING`", "key$": "attribution", "index$": 1 }, "audio_set": { "a": true, "h": "Audio Set", "n": "audio_set", "r": true, "ro": true, "sh": "Reference to set of which this track is a part.", "t": "`$ANY`", "key$": "audio_set", "index$": 2 }, "bit_rate": { "a": true, "h": "Bit Rate", "n": "bit_rate", "r": false, "sh": "Number in bits per second, eg.", "t": "`$INTEGER`", "key$": "bit_rate", "index$": 3 }, "category": { "a": true, "h": "Category", "n": "category", "r": false, "sh": "The top-level classification of this media file.", "t": "`$STRING`", "key$": "category", "index$": 4 }, "creator": { "a": true, "h": "Creator", "n": "creator", "r": false, "sh": "The name of the media creator.", "t": "`$STRING`", "key$": "creator", "index$": 5 }, "creator_url": { "a": true, "h": "Creator Url", "n": "creator_url", "r": false, "sh": "A direct link to the media creator.", "t": "`$STRING`", "key$": "creator_url", "index$": 6 }, "detail_url": { "a": true, "fo": "uri", "h": "Detail Url", "n": "detail_url", "r": true, "ro": true, "sh": "A direct link to the detail view of this audio file.", "t": "`$STRING`", "key$": "detail_url", "index$": 7 }, "duration": { "a": true, "h": "Duration", "n": "duration", "r": false, "sh": "The time length of the audio file in milliseconds.", "t": "`$INTEGER`", "key$": "duration", "index$": 8 }, "fields_matched": { "a": true, "h": "Fields Matched", "n": "fields_matched", "r": true, "sh": "List the fields that matched the query for this result.", "t": "`$ARRAY`", "key$": "fields_matched", "index$": 9 }, "filesize": { "a": true, "h": "Filesize", "n": "filesize", "r": false, "sh": "Number in bytes, e.g.", "t": "`$INTEGER`", "key$": "filesize", "index$": 10 }, "filetype": { "a": true, "h": "Filetype", "n": "filetype", "r": false, "sh": "The type of the file, related to the file extension.", "t": "`$STRING`", "key$": "filetype", "index$": 11 }, "foreign_landing_url": { "a": true, "h": "Foreign Landing Url", "n": "foreign_landing_url", "r": false, "sh": "The landing page of the work.", "t": "`$STRING`", "key$": "foreign_landing_url", "index$": 12 }, "genres": { "a": true, "h": "Genres", "n": "genres", "r": false, "sh": "An array of audio genres such as `rock`, `electronic` for `music` category, or `politics`, `sport`, `education` for `podcast` category", "t": "`$ARRAY`", "key$": "genres", "index$": 13 }, "id": { "a": true, "h": "Id", "n": "id", "r": true, "sh": "Our unique identifier for an open-licensed work.", "t": "`$STRING`", "key$": "id", "index$": 14 }, "indexed_on": { "a": true, "fo": "date-time", "h": "Indexed On", "n": "indexed_on", "r": true, "sh": "The timestamp of when the media was indexed by Openverse.", "t": "`$STRING`", "key$": "indexed_on", "index$": 15 }, "license": { "a": true, "h": "License", "n": "license", "r": true, "sh": "The name of license for the media.", "t": "`$STRING`", "key$": "license", "index$": 16 }, "license_url": { "a": true, "h": "License Url", "n": "license_url", "r": true, "ro": true, "sh": "A direct link to the license deed or legal terms.", "t": "`$STRING`", "key$": "license_url", "index$": 17 }, "license_version": { "a": true, "h": "License Version", "n": "license_version", "r": false, "sh": "The version of the media license.", "t": "`$STRING`", "key$": "license_version", "index$": 18 }, "mature": { "a": true, "h": "Mature", "n": "mature", "r": true, "sh": "Whether the media item is marked as mature", "t": "`$BOOLEAN`", "key$": "mature", "index$": 19 }, "provider": { "a": true, "h": "Provider", "n": "provider", "r": false, "sh": "The content provider, e.g.", "t": "`$STRING`", "key$": "provider", "index$": 20 }, "related_url": { "a": true, "fo": "uri", "h": "Related Url", "n": "related_url", "r": true, "ro": true, "sh": "A link to an endpoint that provides similar audio files.", "t": "`$STRING`", "key$": "related_url", "index$": 21 }, "sample_rate": { "a": true, "h": "Sample Rate", "n": "sample_rate", "r": false, "sh": "Number in hertz, eg.", "t": "`$INTEGER`", "key$": "sample_rate", "index$": 22 }, "source": { "a": true, "h": "Source", "n": "source", "r": false, "sh": "The source of the data, meaning a particular dataset.", "t": "`$STRING`", "key$": "source", "index$": 23 }, "tags": { "a": true, "h": "Tags", "n": "tags", "r": true, "sh": "Tags with detailed metadata, such as accuracy.", "t": "`$ARRAY`", "key$": "tags", "index$": 24 }, "thumbnail": { "a": true, "fo": "uri", "h": "Thumbnail", "n": "thumbnail", "r": true, "ro": true, "sh": "A direct link to the miniature artwork.", "t": "`$STRING`", "key$": "thumbnail", "index$": 25 }, "title": { "a": true, "h": "Title", "n": "title", "r": false, "sh": "The name of the media.", "t": "`$STRING`", "key$": "title", "index$": 26 }, "url": { "a": true, "h": "Url", "n": "url", "r": false, "sh": "The actual URL to the media file.", "t": "`$STRING`", "key$": "url", "index$": 27 }, "waveform": { "a": true, "fo": "uri", "h": "Waveform", "n": "waveform", "r": true, "ro": true, "sh": "A direct link to the waveform peaks.", "t": "`$STRING`", "key$": "waveform", "index$": 28 } }, "id": { "field": "id", "name": "id" }, "name": "audio", "op": { "create": { "input": "data", "name": "create", "points": [{ "a": true, "bf": ["description", "identifier", "reason"], "co": { "id": "POST /v1/audio/{identifier}/report/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "0e2335ff-d7fe-41d2-976b-4f3207392955", "k": "param", "n": "identifier", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "POST", "o": "/v1/audio/{identifier}/report/", "q": { "$action": "report", "exist": ["identifier"] }, "r": {}, "rb": { "alternatives": [{ "fields": [{ "name": "description" }, { "name": "identifier" }, { "name": "reason" }], "kind": "multipart", "media": "multipart/form-data" }, { "fields": [{ "name": "description" }, { "name": "identifier" }, { "name": "reason" }], "kind": "form", "media": "application/x-www-form-urlencoded" }], "kind": "json", "media": "application/json" }, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "var": "identifier" }, { "lit": "report" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }], "key$": "create" }, "list": { "input": "data", "name": "list", "points": [{ "a": true, "co": { "id": "GET /v1/audio/{identifier}/related/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "0e2335ff-d7fe-41d2-976b-4f3207392955", "k": "param", "n": "identifier", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/audio/{identifier}/related/", "q": { "$action": "related", "exist": ["identifier"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "var": "identifier" }, { "lit": "related" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /v1/audio/{identifier}/waveform/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "0e2335ff-d7fe-41d2-976b-4f3207392955", "k": "param", "n": "identifier", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/audio/{identifier}/waveform/", "q": { "$action": "waveform", "exist": ["identifier"] }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "var": "identifier" }, { "lit": "waveform" }], "t": { "req": "`reqdata`", "res": "`body.points`" }, "index$": 1 }, { "a": true, "co": { "id": "GET /v1/audio/", "source": "openapi3", "version": 2 }, "g": { "query": [{ "a": true, "k": "query", "n": "category", "or": "category", "r": false, "t": "`$STRING`", "index$": 0 }, { "a": true, "k": "query", "n": "creator", "or": "creator", "r": false, "t": "`$STRING`", "index$": 1 }, { "a": true, "k": "query", "n": "excluded_source", "or": "excluded_source", "r": false, "t": "`$STRING`", "index$": 2 }, { "a": true, "k": "query", "n": "extension", "or": "extension", "r": false, "t": "`$STRING`", "index$": 3 }, { "a": true, "ex": true, "k": "query", "n": "filter_dead", "or": "filter_dead", "r": false, "t": "`$BOOLEAN`", "index$": 4 }, { "a": true, "k": "query", "n": "length", "or": "length", "r": false, "t": "`$STRING`", "index$": 5 }, { "a": true, "k": "query", "n": "license", "or": "license", "r": false, "t": "`$STRING`", "index$": 6 }, { "a": true, "k": "query", "n": "license_type", "or": "license_type", "r": false, "t": "`$STRING`", "index$": 7 }, { "a": true, "ex": false, "k": "query", "n": "mature", "or": "mature", "r": false, "t": "`$BOOLEAN`", "index$": 8 }, { "a": true, "ex": 1, "k": "query", "n": "page", "or": "page", "r": false, "t": "`$INTEGER`", "index$": 9 }, { "a": true, "ex": 20, "k": "query", "n": "page_size", "or": "page_size", "r": false, "t": "`$INTEGER`", "index$": 10 }, { "a": true, "ex": false, "k": "query", "n": "peak", "or": "peaks", "r": false, "t": "`$BOOLEAN`", "index$": 11 }, { "a": true, "k": "query", "n": "q", "or": "q", "r": false, "t": "`$STRING`", "index$": 12 }, { "a": true, "k": "query", "n": "source", "or": "source", "r": false, "t": "`$STRING`", "index$": 13 }, { "a": true, "k": "query", "n": "tag", "or": "tags", "r": false, "t": "`$STRING`", "index$": 14 }, { "a": true, "k": "query", "n": "title", "or": "title", "r": false, "t": "`$STRING`", "index$": 15 }, { "a": true, "ex": false, "k": "query", "n": "unstable_authority", "or": "unstable__authority", "r": false, "t": "`$BOOLEAN`", "index$": 16 }, { "a": true, "ex": 1, "k": "query", "n": "unstable_authority_boost", "or": "unstable__authority_boost", "r": false, "t": "`$NUMBER`", "index$": 17 }, { "a": true, "k": "query", "n": "unstable_collection", "or": "unstable__collection", "r": false, "t": "`$STRING`", "index$": 18 }, { "a": true, "ex": false, "k": "query", "n": "unstable_include_sensitive_result", "or": "unstable__include_sensitive_results", "r": false, "t": "`$BOOLEAN`", "index$": 19 }, { "a": true, "ex": "relevance", "k": "query", "n": "unstable_sort_by", "or": "unstable__sort_by", "r": false, "t": "`$STRING`", "index$": 20 }, { "a": true, "ex": "desc", "k": "query", "n": "unstable_sort_dir", "or": "unstable__sort_dir", "r": false, "t": "`$STRING`", "index$": 21 }, { "a": true, "k": "query", "n": "unstable_tag", "or": "unstable__tag", "r": false, "t": "`$STRING`", "index$": 22 }] }, "k": "http", "m": "GET", "o": "/v1/audio/", "q": {}, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }, { "a": true, "co": { "id": "GET /v1/audio/stats/", "source": "openapi3", "version": 2 }, "g": {}, "k": "http", "m": "GET", "o": "/v1/audio/stats/", "q": { "$action": "stat" }, "r": {}, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "lit": "stats" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 3 }], "key$": "list" }, "load": { "input": "data", "name": "load", "points": [{ "a": true, "co": { "id": "GET /v1/audio/{identifier}/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "0e2335ff-d7fe-41d2-976b-4f3207392955", "k": "param", "n": "id", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }] }, "k": "http", "m": "GET", "o": "/v1/audio/{identifier}/", "q": { "exist": ["id"] }, "r": { "param": { "identifier": "id" } }, "rs": { "kind": "json", "media": "application/json" }, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "var": "id" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 0 }, { "a": true, "co": { "id": "GET /v1/audio/{identifier}/thumb/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "0e2335ff-d7fe-41d2-976b-4f3207392955", "k": "param", "n": "identifier", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "k": "query", "n": "compressed", "or": "compressed", "r": false, "t": "`$BOOLEAN`", "index$": 0 }, { "a": true, "ex": false, "k": "query", "n": "full_size", "or": "full_size", "r": false, "t": "`$BOOLEAN`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/audio/{identifier}/thumb/", "q": { "$action": "thumb", "exist": ["identifier"] }, "r": {}, "s": [{ "lit": "v1" }, { "lit": "audio" }, { "var": "identifier" }, { "lit": "thumb" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 1 }, { "a": true, "co": { "id": "GET /v1/images/{identifier}/thumb/", "source": "openapi3", "version": 2 }, "g": { "params": [{ "a": true, "ex": "df2b0e6a-6543-4530-9982-5635b3a9f7da", "k": "param", "n": "identifier", "or": "identifier", "r": true, "t": "`$STRING`", "index$": 0 }], "query": [{ "a": true, "k": "query", "n": "compressed", "or": "compressed", "r": false, "t": "`$BOOLEAN`", "index$": 0 }, { "a": true, "ex": false, "k": "query", "n": "full_size", "or": "full_size", "r": false, "t": "`$BOOLEAN`", "index$": 1 }] }, "k": "http", "m": "GET", "o": "/v1/images/{identifier}/thumb/", "q": { "exist": ["identifier"] }, "r": {}, "s": [{ "lit": "v1" }, { "lit": "images" }, { "var": "identifier" }, { "lit": "thumb" }], "t": { "req": "`reqdata`", "res": "`body`" }, "index$": 2 }], "key$": "load" } }, "relations": { "ancestors": [["$.main.kit.entity.image"]] }, "key$": "audio", "name__orig": "audio", "Name": "Audio", "name_": "audio", "name-": "audio", "NAME": "AUDIO", "index$": 0 }, { "active": true, "entity": "audio", "key$": "BasicAudioFlow", "kind": "basic", "name": "BasicAudioFlow", "param": {}, "step": [{ "a": true, "d": {}, "i": { "ref": "audio_ref01" }, "m": { "identifier": "identifier01" }, "o": "create", "s": [], "v": [], "index$": 0 }, { "a": true, "d": {}, "i": {}, "m": {}, "o": "list", "s": [], "v": [{ "apply": "ItemExists", "def": { "ref": "audio_ref01" } }], "index$": 1 }, { "a": true, "d": {}, "i": { "ref": "audio_ref01", "srcdatavar": "audio_ref01_data", "suffix": "_dt0" }, "m": { "id": "audio01" }, "o": "load", "s": [], "v": [{ "apply": "TextFieldMark", "def": { "mark": "Mark01-audio_ref01" } }], "index$": 2, "route": "GET /v1/audio/{identifier}/", "record": {} }] }, 'Audio', { "POST /v1/audio/{identifier}/report/": { "protocol": "http", "requestBody": { "content": { "application/json": { "schema": { "type": "object", "properties": { "identifier": { "type": "string", "format": "uuid", "description": "Our unique identifier for an open-licensed work." }, "reason": { "allOf": [{ "enum": ["mature", "dmca", "other"], "type": "string", "description": "* `mature` - mature\n* `dmca` - dmca\n* `other` - other", "x-ref": "#/components/schemas/ReasonEnum" }], "description": "The reason to report media to Openverse.\n\n* `mature` - mature\n* `dmca` - dmca\n* `other` - other" }, "description": { "type": "string", "nullable": true, "description": "The explanation on why media is being reported.", "maxLength": 500 } }, "required": ["identifier", "reason"], "x-ref": "#/components/schemas/AudioReportRequest" } }, "application/x-www-form-urlencoded": { "schema": { "type": "object", "properties": { "identifier": { "type": "string", "format": "uuid", "description": "Our unique identifier for an open-licensed work." }, "reason": { "allOf": [{ "enum": ["mature", "dmca", "other"], "type": "string", "description": "* `mature` - mature\n* `dmca` - dmca\n* `other` - other", "x-ref": "#/components/schemas/ReasonEnum" }], "description": "The reason to report media to Openverse.\n\n* `mature` - mature\n* `dmca` - dmca\n* `other` - other" }, "description": { "type": "string", "nullable": true, "description": "The explanation on why media is being reported.", "maxLength": 500 } }, "required": ["identifier", "reason"], "x-ref": "#/components/schemas/AudioReportRequest" } }, "multipart/form-data": { "schema": { "type": "object", "properties": { "identifier": { "type": "string", "format": "uuid", "description": "Our unique identifier for an open-licensed work." }, "reason": { "allOf": [{ "enum": ["mature", "dmca", "other"], "type": "string", "description": "* `mature` - mature\n* `dmca` - dmca\n* `other` - other", "x-ref": "#/components/schemas/ReasonEnum" }], "description": "The reason to report media to Openverse.\n\n* `mature` - mature\n* `dmca` - dmca\n* `other` - other" }, "description": { "type": "string", "nullable": true, "description": "The explanation on why media is being reported.", "maxLength": 500 } }, "required": ["identifier", "reason"], "x-ref": "#/components/schemas/AudioReportRequest" } } }, "required": true }, "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "0e2335ff-d7fe-41d2-976b-4f3207392955", "index$": 0 }] }, "GET /v1/audio/{identifier}/related/": { "protocol": "http", "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "0e2335ff-d7fe-41d2-976b-4f3207392955", "index$": 0 }] }, "GET /v1/audio/{identifier}/waveform/": { "protocol": "http", "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "0e2335ff-d7fe-41d2-976b-4f3207392955", "index$": 0 }] }, "GET /v1/audio/": { "protocol": "http", "parameters": [{ "in": "query", "name": "page", "schema": { "type": "integer", "minimum": 1, "default": 1 }, "description": "The page of results to retrieve. This parameter is subject to limitations based on authentication and access level. For details, refer to [the authentication documentation](#tag/auth).", "index$": 0 }, { "in": "query", "name": "page_size", "schema": { "type": "integer", "minimum": 1, "default": 20 }, "description": "Number of results to return per page. This parameter is subject to limitations based on authentication and access level. For details, refer to [the authentication documentation](#tag/auth).", "index$": 1 }, { "in": "query", "name": "q", "schema": { "type": "string", "title": "query", "minLength": 1 }, "description": "A query string that should not exceed 200 characters in length", "index$": 2 }, { "in": "query", "name": "source", "schema": { "type": "string", "title": "provider", "minLength": 1 }, "description": "\nFor default search, a comma separated list of data sources.\nWhen the `unstable__collection` parameter is used, this parameter only accepts a single source.\n\nValid values are `source_name`s from the stats endpoint: https://api.openverse.org/v1/audio/stats/.\n", "index$": 3 }, { "in": "query", "name": "excluded_source", "schema": { "type": "string", "title": "excluded_provider", "minLength": 1 }, "description": "\nA comma separated list of data sources to exclude from the search.\nValid values are `source_name`s from the stats endpoint: https://api.openverse.org/v1/audio/stats/.\n", "index$": 4 }, { "in": "query", "name": "tags", "schema": { "type": "string", "maxLength": 200, "minLength": 1 }, "description": "Search by tag only. Cannot be used with `q`. The search is fuzzy, so `tags=cat` will match any value that includes the word `cat`. If the value contains space, items that contain any of the words in the value will match. To search for several values, join them with a comma.", "index$": 5 }, { "in": "query", "name": "title", "schema": { "type": "string", "maxLength": 200, "minLength": 1 }, "description": "Search by title only. Cannot be used with `q`. The search is fuzzy, so `title=photo` will match any value that includes the word `photo`. If the value contains space, items that contain any of the words in the value will match. To search for several values, join them with a comma.", "index$": 6 }, { "in": "query", "name": "creator", "schema": { "type": "string", "maxLength": 200, "minLength": 1 }, "description": "\n_When `q` parameter is present, `creator` parameter is ignored._\n\n**Creator collection**\nWhen used with `unstable__collection=creator&source=sourceName`, returns the collection of media\nby the specified creator. Notice that a single creator's media items\ncan be found on several sources, but this collection only returns the\nitems from the specified source.\nThis is why for this collection, both the creator and the source\nparameters are required, and matched exactly. For a fuzzy creator search,\nuse the default search without the `unstable__collection` parameter.\n\n**Creator search**\nWhen used without the `unstable__collection` parameter, will search in the creator field only.\nThe search is fuzzy, so `creator=john` will match any value that includes the\nword `john`. If the value contains space, items that contain any of\nthe words in the value will match. To search for several values,\njoin them with a comma.\n", "index$": 7 }, { "in": "query", "name": "unstable__collection", "schema": { "enum": ["tag", "source", "creator"], "type": "string", "title": "collection", "minLength": 1 }, "description": "\n\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\n\nThe kind of media collection to return.\n\nMust be used with `unstable__tag`, `source` or `creator`+`source`\n\n* `tag` - tag\n* `source` - source\n* `creator` - creator", "index$": 8 }, { "in": "query", "name": "unstable__tag", "schema": { "type": "string", "title": "tag", "maxLength": 200, "minLength": 1 }, "description": "\n\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\n\n_Must be used with `unstable__collection=tag`_\n\nGet the collection of media with a specific tag. Returns the collection of media\nthat has the specified tag, matching exactly and entirely.\n\nDifferences that will cause tags to not match are:\n- upper and lower case letters\n- diacritical marks\n- hyphenation\n- spacing\n- multi-word tags where the query is only one of the words in the tag\n- multi-word tags where the words are in a different order.\n\nExamples of tags that **do not** match:\n- \"Low-Quality\" and \"low-quality\"\n- \"jalapeño\" and \"jalapeno\"\n- \"Saint Pierre des Champs\" and \"Saint-Pierre-des-Champs\"\n- \"dog walking\" and \"dog  walking\" (where the latter has two spaces between the\nlast two words, as in a typographical error)\n- \"runner\" and \"marathon runner\"\n- \"exclaiming loudly\" and \"loudly exclaiming\"\n\nFor non-exact or multi-tag matching, using the `tags` query parameter.\n", "index$": 9 }, { "in": "query", "name": "license", "schema": { "type": "string", "title": "licenses", "minLength": 1 }, "description": "A comma separated list of licenses; available licenses include: `by`, `by-nc`, `by-nc-nd`, `by-nc-sa`, `by-nd`, `by-sa`, `cc0`, `nc-sampling+`, `pdm`, and `sampling+`.", "index$": 10 }, { "in": "query", "name": "license_type", "schema": { "type": "string", "minLength": 1 }, "description": "A comma separated list of license types; available license types include: `all`, `all-cc`, `commercial`, and `modification`.", "index$": 11 }, { "in": "query", "name": "filter_dead", "schema": { "type": "boolean", "default": true }, "description": "Control whether 404 links are filtered out.", "index$": 12 }, { "in": "query", "name": "extension", "schema": { "type": "string", "minLength": 1 }, "description": "A comma separated list of desired file extensions.", "index$": 13 }, { "in": "query", "name": "mature", "schema": { "type": "boolean", "default": false }, "description": "Whether to include sensitive content.", "index$": 14 }, { "in": "query", "name": "unstable__sort_by", "schema": { "enum": ["relevance", "indexed_on"], "type": "string", "default": "relevance", "minLength": 1 }, "description": "\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\nThe field which should be the basis for sorting results.\n\n* `relevance` - Relevance\n* `indexed_on` - Indexing date", "index$": 15 }, { "in": "query", "name": "unstable__sort_dir", "schema": { "enum": ["desc", "asc"], "type": "string", "default": "desc", "minLength": 1 }, "description": "\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\nThe direction of sorting. Cannot be applied when sorting by `relevance`.\n\n* `desc` - Descending\n* `asc` - Ascending", "index$": 16 }, { "in": "query", "name": "unstable__authority", "schema": { "type": "boolean", "default": false, "title": "authority" }, "description": "\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\nIf enabled, the search will add a boost to results that are from authoritative sources.", "index$": 17 }, { "in": "query", "name": "unstable__authority_boost", "schema": { "type": "number", "format": "double", "maximum": 10, "minimum": 0, "default": 1, "title": "authority_boost" }, "description": "\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\nThe boost coefficient to apply to authoritative sources, multiplied with the popularity boost.", "index$": 18 }, { "in": "query", "name": "unstable__include_sensitive_results", "schema": { "type": "boolean", "default": false, "title": "include_sensitive_results" }, "description": "\n\n\n_Caution: Parameters prefixed with `unstable__` are experimental and\nmay change or be removed without notice in future updates. Use them\nwith caution as they are not covered by our API versioning policy._\n\n\nWhether to include results considered sensitive.", "index$": 19 }, { "in": "query", "name": "category", "schema": { "type": "string", "minLength": 1 }, "description": "A comma separated list of categories; available categories include: `audiobook`, `music`, `news`, `podcast`, `pronunciation`, and `sound_effect`.", "index$": 20 }, { "in": "query", "name": "length", "schema": { "type": "string", "minLength": 1 }, "description": "A comma separated list of lengths; available lengths include: `long`, `medium`, `short`, and `shortest`.", "index$": 21 }, { "in": "query", "name": "peaks", "schema": { "type": "boolean", "default": false }, "description": "Whether to include the waveform peaks or not", "index$": 22 }] }, "GET /v1/audio/stats/": { "protocol": "http", "parameters": [] }, "GET /v1/audio/{identifier}/": { "protocol": "http", "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "0e2335ff-d7fe-41d2-976b-4f3207392955", "index$": 0 }] }, "GET /v1/audio/{identifier}/thumb/": { "protocol": "http", "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "0e2335ff-d7fe-41d2-976b-4f3207392955", "index$": 0 }, { "in": "query", "name": "full_size", "schema": { "type": "boolean", "nullable": true, "default": false }, "description": "whether to render the actual image and not a thumbnail version", "index$": 1 }, { "in": "query", "name": "compressed", "schema": { "type": "boolean", "nullable": true }, "description": "whether to compress the output image to reduce file size,defaults to opposite of `full_size`", "index$": 2 }] }, "GET /v1/images/{identifier}/thumb/": { "protocol": "http", "parameters": [{ "in": "path", "name": "identifier", "schema": { "type": "string", "format": "uuid" }, "required": true, "example": "df2b0e6a-6543-4530-9982-5635b3a9f7da", "index$": 0 }, { "in": "query", "name": "full_size", "schema": { "type": "boolean", "nullable": true, "default": false }, "description": "whether to render the actual image and not a thumbnail version", "index$": 1 }, { "in": "query", "name": "compressed", "schema": { "type": "boolean", "nullable": true }, "description": "whether to compress the output image to reduce file size,defaults to opposite of `full_size`", "index$": 2 }] } }, { strict: LIVE_STRICT, t }, 'TRUE' === process.env.VOXGIG_GETONLY_GUARD ? { "audio.create.0": "GET-only live run: needs POST /v1/audio/{identifier}/report/" } : {});
        }
        const client = setup.client;
        const struct = setup.struct;
        const isempty = struct.isempty;
        const select = struct.select;
        // CREATE
        const audio_ref01_ent = client.Audio();
        let audio_ref01_data = setup.data.new.audio['audio_ref01'];
        audio_ref01_data['identifier'] = setup.idmap['identifier01'];
        audio_ref01_data = (await audio_ref01_ent.create(audio_ref01_data)).data();
        (0, node_assert_1.default)(null != audio_ref01_data.id);
        // LIST
        const audio_ref01_match = {};
        const audio_ref01_list = (await audio_ref01_ent.list(audio_ref01_match)).map((e) => e.data());
        (0, node_assert_1.default)(!isempty(select(audio_ref01_list, { id: audio_ref01_data.id })));
        // LOAD
        const audio_ref01_match_dt0 = {};
        audio_ref01_match_dt0.id = audio_ref01_data.id;
        const audio_ref01_data_dt0 = (await audio_ref01_ent.load(audio_ref01_match_dt0)).data();
        (0, node_assert_1.default)(audio_ref01_data_dt0.id === audio_ref01_data.id);
    });
});
// main.kit.test.live.strict is true (the default is true): a live
// request that fails, or a live test missing an input it needs,
// fails the test.
// An account with no record for a test to read skips it either way.
const LIVE_STRICT = true;
function basicSetup(extra) {
    // TODO: fix test def options
    const options = {}; // null
    // TODO: needs test utility to resolve path
    const entityDataFile = node_path_1.default.resolve(__dirname, '../../../../.sdk/test/entity/audio/AudioTestData.json');
    // TODO: file ready util needed?
    const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8');
    // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
    const entityData = JSON.parse(entityDataSource);
    options.entity = entityData.existing;
    let client = __1.OpenverseSDK.test(options, extra);
    const struct = client.utility().struct;
    const merge = struct.merge;
    const transform = struct.transform;
    let idmap = transform(['audio01', 'audio02', 'audio03', 'image01', 'image02', 'image03', 'identifier01'], {
        '`$PACK`': ['', {
                '`$KEY`': '`$COPY`',
                '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
            }]
    });
    const env = (0, utility_1.envOverride)({
        'OPENVERSE_TEST_AUDIO_ENTID': idmap,
        'OPENVERSE_TEST_LIVE': 'FALSE',
        'OPENVERSE_TEST_EXPLAIN': 'FALSE',
        'OPENVERSE_APIKEY': '',
    });
    idmap = env['OPENVERSE_TEST_AUDIO_ENTID'];
    const live = 'TRUE' === env.OPENVERSE_TEST_LIVE;
    const transport = (0, live_runner_1.createLiveTransport)();
    if (live) {
        const rawIds = process.env['OPENVERSE_TEST_AUDIO_ENTID'];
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
//# sourceMappingURL=AudioEntity.test.js.map