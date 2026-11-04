"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FEATURE_PLUGINS = exports.config = void 0;
const RatelimitFeature_1 = require("./feature/ratelimit/RatelimitFeature");
const RetryFeature_1 = require("./feature/retry/RetryFeature");
const TestFeature_1 = require("./feature/test/TestFeature");
const TimeoutFeature_1 = require("./feature/timeout/TimeoutFeature");
const FEATURE_CLASS = {
    ratelimit: RatelimitFeature_1.RatelimitFeature,
    retry: RetryFeature_1.RetryFeature,
    test: TestFeature_1.TestFeature,
    timeout: TimeoutFeature_1.TimeoutFeature,
};
const FEATURE_PLUGINS = {};
exports.FEATURE_PLUGINS = FEATURE_PLUGINS;
class Config {
    makeFeature(fn) {
        const fc = FEATURE_CLASS[fn];
        const fi = new fc();
        return fi;
    }
    // False for a feature added at runtime via options.extend (station's
    // adopt path) - the constructor uses this to skip makeFeature for names
    // no generated class backs.
    hasFeature(fn) {
        return null != FEATURE_CLASS[fn];
    }
    main = {
        name: 'Openverse',
        slug: "openverse",
        version: "0.0.1",
        target: "ts",
    };
    feature = {
        ratelimit: {
            "options": {
                "active": false,
                "burst": 5,
                "rate": 5
            },
            "optspec": {
                "now": "`$FUNCTION`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        retry: {
            "options": {
                "active": false,
                "factor": 2,
                "maxDelay": 2000,
                "minDelay": 50,
                "retries": 2,
                "statuses": [
                    408,
                    425,
                    429,
                    500,
                    502,
                    503,
                    504
                ]
            },
            "optspec": {
                "jitter": "`$BOOLEAN`",
                "sleep": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
        test: {
            "options": {
                "active": false
            },
            "optspec": {
                "entity": "`$MAP`",
                "net": "`$MAP`"
            },
            "strict": false,
            "transport": "base"
        },
        timeout: {
            "options": {
                "active": false,
                "ms": 30000
            },
            "optspec": {
                "clearTimer": "`$FUNCTION`",
                "now": "`$FUNCTION`",
                "setTimer": "`$FUNCTION`"
            },
            "strict": false,
            "transport": "wrap"
        },
    };
    options = {
        base: "https://api.openverse.org",
        auth: {
            prefix: 'Bearer',
        },
        headers: {
            "content-type": "application/json"
        },
        entity: {
            audio: {},
            image: {},
            o_auth2_application: {},
            o_auth2_token: {},
        }
    };
    entity = {
        "audio": {
            "fields": [
                {
                    "name": "alt_files",
                    "title": "Alt Files",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "JSON describing alternative files for this audio.",
                    "readOnly": true
                },
                {
                    "name": "attribution",
                    "title": "Attribution",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Legally valid attribution for the media item in plain-text English.",
                    "readOnly": true
                },
                {
                    "name": "audio_set",
                    "title": "Audio Set",
                    "type": "`$ANY`",
                    "req": true,
                    "short": "Reference to set of which this track is a part.",
                    "readOnly": true
                },
                {
                    "name": "bit_rate",
                    "title": "Bit Rate",
                    "type": "`$INTEGER`",
                    "short": "Number in bits per second, eg."
                },
                {
                    "name": "category",
                    "title": "Category",
                    "type": "`$STRING`",
                    "short": "The top-level classification of this media file."
                },
                {
                    "name": "creator",
                    "title": "Creator",
                    "type": "`$STRING`",
                    "short": "The name of the media creator."
                },
                {
                    "name": "creator_url",
                    "title": "Creator Url",
                    "type": "`$STRING`",
                    "short": "A direct link to the media creator."
                },
                {
                    "name": "detail_url",
                    "title": "Detail Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the detail view of this audio file.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "duration",
                    "title": "Duration",
                    "type": "`$INTEGER`",
                    "short": "The time length of the audio file in milliseconds."
                },
                {
                    "name": "fields_matched",
                    "title": "Fields Matched",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "List the fields that matched the query for this result."
                },
                {
                    "name": "filesize",
                    "title": "Filesize",
                    "type": "`$INTEGER`",
                    "short": "Number in bytes, e.g."
                },
                {
                    "name": "filetype",
                    "title": "Filetype",
                    "type": "`$STRING`",
                    "short": "The type of the file, related to the file extension."
                },
                {
                    "name": "foreign_landing_url",
                    "title": "Foreign Landing Url",
                    "type": "`$STRING`",
                    "short": "The landing page of the work."
                },
                {
                    "name": "genres",
                    "title": "Genres",
                    "type": "`$ARRAY`",
                    "short": "An array of audio genres such as `rock`, `electronic` for `music` category, or `politics`, `sport`, `education` for `podcast` category"
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Our unique identifier for an open-licensed work."
                },
                {
                    "name": "indexed_on",
                    "title": "Indexed On",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The timestamp of when the media was indexed by Openverse.",
                    "format": "date-time"
                },
                {
                    "name": "license",
                    "title": "License",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The name of license for the media."
                },
                {
                    "name": "license_url",
                    "title": "License Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the license deed or legal terms.",
                    "readOnly": true
                },
                {
                    "name": "license_version",
                    "title": "License Version",
                    "type": "`$STRING`",
                    "short": "The version of the media license."
                },
                {
                    "name": "mature",
                    "title": "Mature",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Whether the media item is marked as mature"
                },
                {
                    "name": "provider",
                    "title": "Provider",
                    "type": "`$STRING`",
                    "short": "The content provider, e.g."
                },
                {
                    "name": "related_url",
                    "title": "Related Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A link to an endpoint that provides similar audio files.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "sample_rate",
                    "title": "Sample Rate",
                    "type": "`$INTEGER`",
                    "short": "Number in hertz, eg."
                },
                {
                    "name": "source",
                    "title": "Source",
                    "type": "`$STRING`",
                    "short": "The source of the data, meaning a particular dataset."
                },
                {
                    "name": "tags",
                    "title": "Tags",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Tags with detailed metadata, such as accuracy."
                },
                {
                    "name": "thumbnail",
                    "title": "Thumbnail",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the miniature artwork.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "title",
                    "title": "Title",
                    "type": "`$STRING`",
                    "short": "The name of the media."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "short": "The actual URL to the media file."
                },
                {
                    "name": "waveform",
                    "title": "Waveform",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the waveform peaks.",
                    "readOnly": true,
                    "format": "uri"
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "audio",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/audio/{identifier}/report/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "report"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "{identifier}",
                                "report"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "0e2335ff-d7fe-41d2-976b-4f3207392955"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "report",
                                "exist": [
                                    "identifier"
                                ]
                            },
                            "body": {
                                "alternatives": [
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "identifier"
                                            },
                                            {
                                                "name": "reason"
                                            }
                                        ],
                                        "kind": "multipart",
                                        "media": "multipart/form-data"
                                    },
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "identifier"
                                            },
                                            {
                                                "name": "reason"
                                            }
                                        ],
                                        "kind": "form",
                                        "media": "application/x-www-form-urlencoded"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/{identifier}/related/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "related"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "{identifier}",
                                "related"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "0e2335ff-d7fe-41d2-976b-4f3207392955"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "related",
                                "exist": [
                                    "identifier"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/{identifier}/waveform/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "waveform"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "{identifier}",
                                "waveform"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body.points`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "0e2335ff-d7fe-41d2-976b-4f3207392955"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "waveform",
                                "exist": [
                                    "identifier"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "category",
                                        "orig": "category",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "creator",
                                        "orig": "creator",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "excluded_source",
                                        "orig": "excluded_source",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "extension",
                                        "orig": "extension",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "filter_dead",
                                        "orig": "filter_dead",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    },
                                    {
                                        "name": "length",
                                        "orig": "length",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "license",
                                        "orig": "license",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "license_type",
                                        "orig": "license_type",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "mature",
                                        "orig": "mature",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false,
                                        "field": true
                                    },
                                    {
                                        "name": "page",
                                        "orig": "page",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 1
                                    },
                                    {
                                        "name": "page_size",
                                        "orig": "page_size",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 20
                                    },
                                    {
                                        "name": "peak",
                                        "orig": "peaks",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    },
                                    {
                                        "name": "q",
                                        "orig": "q",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "source",
                                        "orig": "source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "tag",
                                        "orig": "tags",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "title",
                                        "orig": "title",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "unstable_authority",
                                        "orig": "unstable__authority",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    },
                                    {
                                        "name": "unstable_authority_boost",
                                        "orig": "unstable__authority_boost",
                                        "type": "`$NUMBER`",
                                        "kind": "query",
                                        "example": 1
                                    },
                                    {
                                        "name": "unstable_collection",
                                        "orig": "unstable__collection",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "unstable_include_sensitive_result",
                                        "orig": "unstable__include_sensitive_results",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    },
                                    {
                                        "name": "unstable_sort_by",
                                        "orig": "unstable__sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "relevance"
                                    },
                                    {
                                        "name": "unstable_sort_dir",
                                        "orig": "unstable__sort_dir",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desc"
                                    },
                                    {
                                        "name": "unstable_tag",
                                        "orig": "unstable__tag",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/stats/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "lit": "stats"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "stats"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {
                                "$action": "stat"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/{identifier}/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "identifier": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "0e2335ff-d7fe-41d2-976b-4f3207392955"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/audio/{identifier}/thumb/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "audio"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "thumb"
                                }
                            ],
                            "parts": [
                                "v1",
                                "audio",
                                "{identifier}",
                                "thumb"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "0e2335ff-d7fe-41d2-976b-4f3207392955"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "compressed",
                                        "orig": "compressed",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "full_size",
                                        "orig": "full_size",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    }
                                ]
                            },
                            "select": {
                                "$action": "thumb",
                                "exist": [
                                    "identifier"
                                ]
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/{identifier}/thumb/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "thumb"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "{identifier}",
                                "thumb"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
                                    }
                                ],
                                "query": [
                                    {
                                        "name": "compressed",
                                        "orig": "compressed",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "full_size",
                                        "orig": "full_size",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "identifier"
                                ]
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": [
                    [
                        "$.main.kit.entity.image"
                    ]
                ]
            }
        },
        "image": {
            "fields": [
                {
                    "name": "attribution",
                    "title": "Attribution",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Legally valid attribution for the media item in plain-text English.",
                    "readOnly": true
                },
                {
                    "name": "category",
                    "title": "Category",
                    "type": "`$STRING`",
                    "short": "The top-level classification of this media file."
                },
                {
                    "name": "creator",
                    "title": "Creator",
                    "type": "`$STRING`",
                    "short": "The name of the media creator."
                },
                {
                    "name": "creator_url",
                    "title": "Creator Url",
                    "type": "`$STRING`",
                    "short": "A direct link to the media creator."
                },
                {
                    "name": "detail_url",
                    "title": "Detail Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the detail view of this audio file.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "fields_matched",
                    "title": "Fields Matched",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "List the fields that matched the query for this result."
                },
                {
                    "name": "filesize",
                    "title": "Filesize",
                    "type": "`$INTEGER`",
                    "short": "Number in bytes, e.g."
                },
                {
                    "name": "filetype",
                    "title": "Filetype",
                    "type": "`$STRING`",
                    "short": "The type of the file, related to the file extension."
                },
                {
                    "name": "foreign_landing_url",
                    "title": "Foreign Landing Url",
                    "type": "`$STRING`",
                    "short": "The landing page of the work."
                },
                {
                    "name": "height",
                    "title": "Height",
                    "type": "`$INTEGER`",
                    "short": "The height of the image in pixels."
                },
                {
                    "name": "id",
                    "title": "Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "Our unique identifier for an open-licensed work."
                },
                {
                    "name": "indexed_on",
                    "title": "Indexed On",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The timestamp of when the media was indexed by Openverse.",
                    "format": "date-time"
                },
                {
                    "name": "license",
                    "title": "License",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The name of license for the media."
                },
                {
                    "name": "license_url",
                    "title": "License Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the license deed or legal terms.",
                    "readOnly": true
                },
                {
                    "name": "license_version",
                    "title": "License Version",
                    "type": "`$STRING`",
                    "short": "The version of the media license."
                },
                {
                    "name": "mature",
                    "title": "Mature",
                    "type": "`$BOOLEAN`",
                    "req": true,
                    "short": "Whether the media item is marked as mature"
                },
                {
                    "name": "provider",
                    "title": "Provider",
                    "type": "`$STRING`",
                    "short": "The content provider, e.g."
                },
                {
                    "name": "related_url",
                    "title": "Related Url",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A link to an endpoint that provides similar audio files.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "source",
                    "title": "Source",
                    "type": "`$STRING`",
                    "short": "The source of the data, meaning a particular dataset."
                },
                {
                    "name": "tags",
                    "title": "Tags",
                    "type": "`$ARRAY`",
                    "req": true,
                    "short": "Tags with detailed metadata, such as accuracy."
                },
                {
                    "name": "thumbnail",
                    "title": "Thumbnail",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A direct link to the miniature artwork.",
                    "readOnly": true,
                    "format": "uri"
                },
                {
                    "name": "title",
                    "title": "Title",
                    "type": "`$STRING`",
                    "short": "The name of the media."
                },
                {
                    "name": "url",
                    "title": "Url",
                    "type": "`$STRING`",
                    "short": "The actual URL to the media file."
                },
                {
                    "name": "width",
                    "title": "Width",
                    "type": "`$INTEGER`",
                    "short": "The width of the image in pixels."
                }
            ],
            "id": {
                "field": "id",
                "name": "id"
            },
            "name": "image",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/images/{identifier}/report/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "report"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "{identifier}",
                                "report"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "report",
                                "exist": [
                                    "identifier"
                                ]
                            },
                            "body": {
                                "alternatives": [
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "identifier"
                                            },
                                            {
                                                "name": "reason"
                                            }
                                        ],
                                        "kind": "multipart",
                                        "media": "multipart/form-data"
                                    },
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "identifier"
                                            },
                                            {
                                                "name": "reason"
                                            }
                                        ],
                                        "kind": "form",
                                        "media": "application/x-www-form-urlencoded"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "list": {
                    "input": "data",
                    "name": "list",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/{identifier}/related/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "var": "identifier"
                                },
                                {
                                    "lit": "related"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "{identifier}",
                                "related"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "identifier",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
                                    }
                                ]
                            },
                            "select": {
                                "$action": "related",
                                "exist": [
                                    "identifier"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "aspect_ratio",
                                        "orig": "aspect_ratio",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "category",
                                        "orig": "category",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "creator",
                                        "orig": "creator",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "excluded_source",
                                        "orig": "excluded_source",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "extension",
                                        "orig": "extension",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "filter_dead",
                                        "orig": "filter_dead",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": true
                                    },
                                    {
                                        "name": "license",
                                        "orig": "license",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "license_type",
                                        "orig": "license_type",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "mature",
                                        "orig": "mature",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false,
                                        "field": true
                                    },
                                    {
                                        "name": "page",
                                        "orig": "page",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 1
                                    },
                                    {
                                        "name": "page_size",
                                        "orig": "page_size",
                                        "type": "`$INTEGER`",
                                        "kind": "query",
                                        "example": 20
                                    },
                                    {
                                        "name": "q",
                                        "orig": "q",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "size",
                                        "orig": "size",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "source",
                                        "orig": "source",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "tag",
                                        "orig": "tags",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "title",
                                        "orig": "title",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "field": true
                                    },
                                    {
                                        "name": "unstable_authority",
                                        "orig": "unstable__authority",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    },
                                    {
                                        "name": "unstable_authority_boost",
                                        "orig": "unstable__authority_boost",
                                        "type": "`$NUMBER`",
                                        "kind": "query",
                                        "example": 1
                                    },
                                    {
                                        "name": "unstable_collection",
                                        "orig": "unstable__collection",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    },
                                    {
                                        "name": "unstable_include_sensitive_result",
                                        "orig": "unstable__include_sensitive_results",
                                        "type": "`$BOOLEAN`",
                                        "kind": "query",
                                        "example": false
                                    },
                                    {
                                        "name": "unstable_sort_by",
                                        "orig": "unstable__sort_by",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "relevance"
                                    },
                                    {
                                        "name": "unstable_sort_dir",
                                        "orig": "unstable__sort_dir",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "example": "desc"
                                    },
                                    {
                                        "name": "unstable_tag",
                                        "orig": "unstable__tag",
                                        "type": "`$STRING`",
                                        "kind": "query"
                                    }
                                ]
                            },
                            "select": {},
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/stats/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "lit": "stats"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "stats"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {
                                "$action": "stat"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                },
                "load": {
                    "input": "data",
                    "name": "load",
                    "points": [
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/{identifier}/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "var": "id"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "{id}"
                            ],
                            "rename": {
                                "param": {
                                    "identifier": "id"
                                }
                            },
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "params": [
                                    {
                                        "name": "id",
                                        "orig": "identifier",
                                        "type": "`$STRING`",
                                        "kind": "param",
                                        "reqd": true,
                                        "example": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
                                    }
                                ]
                            },
                            "select": {
                                "exist": [
                                    "id"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        },
                        {
                            "kind": "http",
                            "method": "GET",
                            "orig": "/v1/images/oembed/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "images"
                                },
                                {
                                    "lit": "oembed"
                                }
                            ],
                            "parts": [
                                "v1",
                                "images",
                                "oembed"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {
                                "query": [
                                    {
                                        "name": "url",
                                        "orig": "url",
                                        "type": "`$STRING`",
                                        "kind": "query",
                                        "reqd": true,
                                        "field": true
                                    }
                                ]
                            },
                            "select": {
                                "$action": "oembed",
                                "exist": [
                                    "url"
                                ]
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "o_auth2_application": {
            "fields": [
                {
                    "name": "description",
                    "title": "Description",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A description of what you are trying to achieve with your project using the API."
                },
                {
                    "name": "email",
                    "title": "Email",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A valid email that we can reach you at if we have any questions about your use case or data consumption.",
                    "format": "email"
                },
                {
                    "name": "name",
                    "title": "Name",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "A unique human-readable name for your application or project requiring access to the Openverse API."
                }
            ],
            "name": "o_auth2_application",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/auth_tokens/register/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "auth_tokens"
                                },
                                {
                                    "lit": "register"
                                }
                            ],
                            "parts": [
                                "v1",
                                "auth_tokens",
                                "register"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "body": {
                                "alternatives": [
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "email"
                                            },
                                            {
                                                "name": "name"
                                            }
                                        ],
                                        "kind": "multipart",
                                        "media": "multipart/form-data"
                                    },
                                    {
                                        "fields": [
                                            {
                                                "name": "description"
                                            },
                                            {
                                                "name": "email"
                                            },
                                            {
                                                "name": "name"
                                            }
                                        ],
                                        "kind": "form",
                                        "media": "application/x-www-form-urlencoded"
                                    }
                                ],
                                "kind": "json",
                                "media": "application/json"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        },
        "o_auth2_token": {
            "fields": [
                {
                    "name": "access_token",
                    "title": "Access Token",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The access token that can be used to authenticate requests."
                },
                {
                    "name": "client_id",
                    "title": "Client Id",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The unique, public identifier of your application."
                },
                {
                    "name": "client_secret",
                    "title": "Client Secret",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The secret key used to authenticate your application."
                },
                {
                    "name": "expires_in",
                    "title": "Expires In",
                    "type": "`$INTEGER`",
                    "req": true,
                    "short": "The number of seconds until the token expires."
                },
                {
                    "name": "grant_type",
                    "title": "Grant Type",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "* `client_credentials` - client_credentials"
                },
                {
                    "name": "scope",
                    "title": "Scope",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The scope of the token."
                },
                {
                    "name": "token_type",
                    "title": "Token Type",
                    "type": "`$STRING`",
                    "req": true,
                    "short": "The type of token."
                }
            ],
            "name": "o_auth2_token",
            "op": {
                "create": {
                    "input": "data",
                    "name": "create",
                    "points": [
                        {
                            "kind": "http",
                            "method": "POST",
                            "orig": "/v1/auth_tokens/token/",
                            "segments": [
                                {
                                    "lit": "v1"
                                },
                                {
                                    "lit": "auth_tokens"
                                },
                                {
                                    "lit": "token"
                                }
                            ],
                            "parts": [
                                "v1",
                                "auth_tokens",
                                "token"
                            ],
                            "rename": {},
                            "transform": {
                                "req": "`reqdata`",
                                "res": "`body`"
                            },
                            "args": {},
                            "select": {},
                            "body": {
                                "fields": [
                                    {
                                        "name": "client_id"
                                    },
                                    {
                                        "name": "client_secret"
                                    },
                                    {
                                        "name": "grant_type"
                                    }
                                ],
                                "kind": "form",
                                "media": "application/x-www-form-urlencoded"
                            },
                            "response": {
                                "kind": "json",
                                "media": "application/json"
                            }
                        }
                    ]
                }
            },
            "relations": {
                "ancestors": []
            }
        }
    };
}
const config = new Config();
exports.config = config;
//# sourceMappingURL=Config.js.map