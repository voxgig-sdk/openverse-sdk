"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OpenverseError = void 0;
class OpenverseError extends Error {
    isOpenverseError = true;
    sdk = 'Openverse';
    code;
    ctx;
    status = -1;
    // `err.notFound` rather than a magic number at every call site.
    get notFound() { return 404 === this.status; }
    constructor(code, msg, ctx) {
        super(msg);
        this.code = code;
        this.ctx = ctx;
    }
}
exports.OpenverseError = OpenverseError;
//# sourceMappingURL=OpenverseError.js.map