"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_test_1 = require("node:test");
const __1 = require("..");
const definition_runner_1 = require("./definition-runner");
const utility_1 = require("./utility");
// Generated from the API definition, not from the model this SDK was built
// from: the route, the declared query parameters, the credential the security
// scheme names, and the definition's own response example.
const PLAN = [
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "create",
        "method": "POST",
        "path": "/v1/audio/{identifier}/report/",
        "action": "report",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "0e2335ff-d7fe-41d2-976b-4f3207392955"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 201,
        "sample": {
            "identifier": "8624ba61-57f1-4f98-8a85-ece206c319cf",
            "reason": "mature",
            "description": "This audio contains sensitive content"
        },
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "list",
        "method": "GET",
        "path": "/v1/audio/{identifier}/related/",
        "action": "related",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "0e2335ff-d7fe-41d2-976b-4f3207392955"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "result_count": 10000,
            "page_count": 20,
            "page_size": 20,
            "page": 1,
            "results": [
                {
                    "title": "File:Mozart - Eine kleine Nachtmusik - 1. Allegro.ogg",
                    "id": "36537842-b067-4ca0-ad67-e00ff2e06b2e",
                    "creator": "Wolfgang Amadeus Mozart",
                    "creator_url": "https://en.wikipedia.org/wiki/Wolfgang_Amadeus_Mozart",
                    "url": "https://upload.wikimedia.org/wikipedia/commons/2/24/Mozart_-_Eine_kleine_Nachtmusik_-_1._Allegro.ogg",
                    "provider": "wikimedia",
                    "source": "wikimedia",
                    "license": "by-sa",
                    "license_version": "2.0",
                    "license_url": "https://creativecommons.org/licenses/by-sa/2.0/",
                    "foreign_landing_url": "https://commons.wikimedia.org/w/index.php?curid=3536953",
                    "detail_url": "https://api.openverse.org/v1/audio/36537842-b067-4ca0-ad67-e00ff2e06b2e",
                    "related_url": "https://api.openverse.org/v1/recommendations/audio/36537842-b067-4ca0-ad67-e00ff2e06b2e",
                    "fields_matched": [
                        "description",
                        "title"
                    ],
                    "tags": [
                        {
                            "name": "exam"
                        },
                        {
                            "name": "tactics"
                        }
                    ]
                }
            ],
            "warnings": [
                {
                    "code": "partially invalid request parameter",
                    "message": "Some of the request parameters were bad, but we were able to process the request. Here's some information that might help you fix the problem for future requests."
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "list",
        "method": "GET",
        "path": "/v1/audio/{identifier}/waveform/",
        "action": "waveform",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "0e2335ff-d7fe-41d2-976b-4f3207392955"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "len": 1083,
            "points": [
                0.61275,
                0.19593,
                0.74023
            ]
        },
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "list",
        "method": "GET",
        "path": "/v1/audio/",
        "args": [],
        "select": {
            "category": "v1",
            "creator": "v1",
            "excluded_source": "v1",
            "extension": "v1",
            "filter_dead": "v1",
            "length": "v1",
            "license": "v1",
            "license_type": "v1",
            "mature": "v1",
            "page": 1,
            "page_size": 20,
            "peak": "v1",
            "q": "v1",
            "source": "v1",
            "tag": "v1",
            "title": "v1",
            "unstable_authority": "v1",
            "unstable_authority_boost": 1,
            "unstable_collection": "v1",
            "unstable_include_sensitive_result": "v1",
            "unstable_sort_by": "relevance",
            "unstable_sort_dir": "desc",
            "unstable_tag": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "page",
            "page_size",
            "q",
            "source",
            "excluded_source",
            "tags",
            "title",
            "creator",
            "unstable__collection",
            "unstable__tag",
            "license",
            "license_type",
            "filter_dead",
            "extension",
            "mature",
            "unstable__sort_by",
            "unstable__sort_dir",
            "unstable__authority",
            "unstable__authority_boost",
            "unstable__include_sensitive_results",
            "category",
            "length",
            "peaks"
        ],
        "queryArgs": [
            {
                "name": "category",
                "wire": "category"
            },
            {
                "name": "creator",
                "wire": "creator"
            },
            {
                "name": "excluded_source",
                "wire": "excluded_source"
            },
            {
                "name": "extension",
                "wire": "extension"
            },
            {
                "name": "filter_dead",
                "wire": "filter_dead"
            },
            {
                "name": "length",
                "wire": "length"
            },
            {
                "name": "license",
                "wire": "license"
            },
            {
                "name": "license_type",
                "wire": "license_type"
            },
            {
                "name": "mature",
                "wire": "mature"
            },
            {
                "name": "page",
                "wire": "page"
            },
            {
                "name": "page_size",
                "wire": "page_size"
            },
            {
                "name": "peak",
                "wire": "peaks"
            },
            {
                "name": "q",
                "wire": "q"
            },
            {
                "name": "source",
                "wire": "source"
            },
            {
                "name": "tag",
                "wire": "tags"
            },
            {
                "name": "title",
                "wire": "title"
            },
            {
                "name": "unstable_authority",
                "wire": "unstable__authority"
            },
            {
                "name": "unstable_authority_boost",
                "wire": "unstable__authority_boost"
            },
            {
                "name": "unstable_collection",
                "wire": "unstable__collection"
            },
            {
                "name": "unstable_include_sensitive_result",
                "wire": "unstable__include_sensitive_results"
            },
            {
                "name": "unstable_sort_by",
                "wire": "unstable__sort_by"
            },
            {
                "name": "unstable_sort_dir",
                "wire": "unstable__sort_dir"
            },
            {
                "name": "unstable_tag",
                "wire": "unstable__tag"
            }
        ],
        "auth": [],
        "status": 200,
        "sample": {
            "result_count": 10000,
            "page_count": 20,
            "page_size": 20,
            "page": 1,
            "results": [
                {
                    "id": "8624ba61-57f1-4f98-8a85-ece206c319cf",
                    "title": "Wish You Were Here",
                    "indexed_on": "2022-12-06T06:54:25Z",
                    "foreign_landing_url": "https://www.jamendo.com/track/1214935",
                    "url": "https://mp3d.jamendo.com/download/track/1214935/mp32",
                    "creator": "The.madpix.project",
                    "creator_url": "https://www.jamendo.com/artist/441585/the.madpix.project",
                    "license": "by-nc-sa",
                    "license_version": "3.0",
                    "license_url": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
                    "provider": "jamendo",
                    "source": "jamendo",
                    "category": "music",
                    "genres": [
                        "dance",
                        "electronic",
                        "house"
                    ],
                    "filesize": 7139840,
                    "filetype": "mp3",
                    "tags": [
                        {
                            "accuracy": null,
                            "name": "vocal",
                            "unstable__provider": "jamendo"
                        },
                        {
                            "accuracy": null,
                            "name": "female",
                            "unstable__provider": "jamendo"
                        },
                        {
                            "accuracy": null,
                            "name": "speed_medium",
                            "unstable__provider": "jamendo"
                        }
                    ],
                    "alt_files": null,
                    "attribution": "\"Wish You Were Here\" by The.madpix.project is licensed under CC BY-NC-SA 3.0. To view a copy of this license, visit https://creativecommons.org/licenses/by-nc-sa/3.0/.",
                    "fields_matched": [
                        "title"
                    ],
                    "mature": false,
                    "audio_set": {
                        "title": "Wish You Were Here",
                        "foreign_landing_url": "https://www.jamendo.com/album/145774/wish-you-were-here",
                        "creator": "The.madpix.project",
                        "creator_url": "https://www.jamendo.com/artist/441585/the.madpix.project",
                        "url": "https://usercontent.jamendo.com?type=album&id=145774&width=200",
                        "filesize": null,
                        "filetype": null
                    },
                    "duration": 270000,
                    "bit_rate": 128000,
                    "sample_rate": 44100,
                    "thumbnail": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/thumb/",
                    "detail_url": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/",
                    "related_url": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/related/",
                    "waveform": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/waveform/",
                    "unstable__sensitivity": []
                }
            ],
            "warnings": [
                {
                    "code": "partially invalid request parameter",
                    "message": "Some of the request parameters were bad, but we were able to process the request. Here's some information that might help you fix the problem for future requests."
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "list",
        "method": "GET",
        "path": "/v1/audio/stats/",
        "action": "stat",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": [
            {
                "source_name": "freesound",
                "display_name": "Freesound",
                "source_url": "https://freesound.org/",
                "logo_url": null,
                "media_count": 827
            }
        ],
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "load",
        "method": "GET",
        "path": "/v1/audio/{identifier}/",
        "args": [
            {
                "name": "id",
                "wire": "identifier",
                "value": "0e2335ff-d7fe-41d2-976b-4f3207392955"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "id": "8624ba61-57f1-4f98-8a85-ece206c319cf",
            "title": "Wish You Were Here",
            "indexed_on": "2022-12-06T06:54:25Z",
            "foreign_landing_url": "https://www.jamendo.com/track/1214935",
            "url": "https://mp3d.jamendo.com/download/track/1214935/mp32",
            "creator": "The.madpix.project",
            "creator_url": "https://www.jamendo.com/artist/441585/the.madpix.project",
            "license": "by-nc-sa",
            "license_version": "3.0",
            "license_url": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
            "provider": "jamendo",
            "source": "jamendo",
            "category": "music",
            "genres": [
                "dance",
                "electronic",
                "house"
            ],
            "filesize": 7139840,
            "filetype": "mp3",
            "tags": [
                {
                    "accuracy": null,
                    "name": "vocal",
                    "unstable__provider": "jamendo"
                },
                {
                    "accuracy": null,
                    "name": "female",
                    "unstable__provider": "jamendo"
                },
                {
                    "accuracy": null,
                    "name": "speed_medium",
                    "unstable__provider": "jamendo"
                }
            ],
            "alt_files": null,
            "attribution": "\"Wish You Were Here\" by The.madpix.project is licensed under CC BY-NC-SA 3.0. To view a copy of this license, visit https://creativecommons.org/licenses/by-nc-sa/3.0/.",
            "fields_matched": [],
            "mature": false,
            "audio_set": {
                "title": "Wish You Were Here",
                "foreign_landing_url": "https://www.jamendo.com/album/145774/wish-you-were-here",
                "creator": "The.madpix.project",
                "creator_url": "https://www.jamendo.com/artist/441585/the.madpix.project",
                "url": "https://usercontent.jamendo.com?type=album&id=145774&width=200",
                "filesize": null,
                "filetype": null
            },
            "duration": 270000,
            "bit_rate": 128000,
            "sample_rate": 44100,
            "thumbnail": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/thumb/",
            "detail_url": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/",
            "related_url": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/related/",
            "waveform": "https://api.openverse.org/v1/audio/8624ba61-57f1-4f98-8a85-ece206c319cf/waveform/",
            "unstable__sensitivity": []
        },
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "load",
        "method": "GET",
        "path": "/v1/audio/{identifier}/thumb/",
        "action": "thumb",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "0e2335ff-d7fe-41d2-976b-4f3207392955"
            }
        ],
        "select": {
            "compressed": "v1",
            "full_size": "v1"
        },
        "headers": [],
        "cookies": [],
        "query": [
            "full_size",
            "compressed"
        ],
        "queryArgs": [
            {
                "name": "compressed",
                "wire": "compressed"
            },
            {
                "name": "full_size",
                "wire": "full_size"
            }
        ],
        "auth": [],
        "status": 200,
        "sample": null,
        "idField": "id"
    },
    {
        "entity": "audio",
        "accessor": "Audio",
        "op": "load",
        "method": "GET",
        "path": "/v1/images/{identifier}/thumb/",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
            }
        ],
        "select": {
            "compressed": "v1",
            "full_size": "v1"
        },
        "headers": [],
        "cookies": [],
        "query": [
            "full_size",
            "compressed"
        ],
        "queryArgs": [
            {
                "name": "compressed",
                "wire": "compressed"
            },
            {
                "name": "full_size",
                "wire": "full_size"
            }
        ],
        "auth": [],
        "status": 200,
        "sample": null,
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "create",
        "method": "POST",
        "path": "/v1/images/{identifier}/report/",
        "action": "report",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 201,
        "sample": {
            "identifier": "4bc43a04-ef46-4544-a0c1-63c63f56e276",
            "reason": "mature",
            "description": "Image contains sensitive content"
        },
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "list",
        "method": "GET",
        "path": "/v1/images/{identifier}/related/",
        "action": "related",
        "args": [
            {
                "name": "identifier",
                "wire": "identifier",
                "value": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "result_count": 10000,
            "page_count": 20,
            "page_size": 20,
            "page": 1,
            "results": [
                {
                    "title": "exam tactics",
                    "id": "610756ec-ae31-4d5e-8f03-8cc52f31b71d",
                    "creator": "Sean MacEntee",
                    "creator_url": "https://www.flickr.com/photos/18090920@N07",
                    "tags": [
                        {
                            "name": "exam"
                        },
                        {
                            "name": "tactics"
                        }
                    ],
                    "url": "https://live.staticflickr.com/4065/4459771899_07595dc42e.jpg",
                    "thumbnail": "https://api.openverse.org/v1/thumbs/610756ec-ae31-4d5e-8f03-8cc52f31b71d",
                    "provider": "flickr",
                    "source": "flickr",
                    "license": "by",
                    "license_version": "2.0",
                    "license_url": "https://creativecommons.org/licenses/by/2.0/",
                    "foreign_landing_url": "https://www.flickr.com/photos/18090920@N07/4459771899",
                    "detail_url": "https://api.openverse.org/v1/images/610756ec-ae31-4d5e-8f03-8cc52f31b71d",
                    "related_url": "https://api.openverse.org/v1/recommendations/images/610756ec-ae31-4d5e-8f03-8cc52f31b71d"
                }
            ],
            "warnings": [
                {
                    "code": "partially invalid request parameter",
                    "message": "Some of the request parameters were bad, but we were able to process the request. Here's some information that might help you fix the problem for future requests."
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "list",
        "method": "GET",
        "path": "/v1/images/",
        "args": [],
        "select": {
            "aspect_ratio": "v1",
            "category": "v1",
            "creator": "v1",
            "excluded_source": "v1",
            "extension": "v1",
            "filter_dead": "v1",
            "license": "v1",
            "license_type": "v1",
            "mature": "v1",
            "page": 1,
            "page_size": 20,
            "q": "v1",
            "size": "v1",
            "source": "v1",
            "tag": "v1",
            "title": "v1",
            "unstable_authority": "v1",
            "unstable_authority_boost": 1,
            "unstable_collection": "v1",
            "unstable_include_sensitive_result": "v1",
            "unstable_sort_by": "relevance",
            "unstable_sort_dir": "desc",
            "unstable_tag": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "page",
            "page_size",
            "q",
            "source",
            "excluded_source",
            "tags",
            "title",
            "creator",
            "unstable__collection",
            "unstable__tag",
            "license",
            "license_type",
            "filter_dead",
            "extension",
            "mature",
            "unstable__sort_by",
            "unstable__sort_dir",
            "unstable__authority",
            "unstable__authority_boost",
            "unstable__include_sensitive_results",
            "category",
            "aspect_ratio",
            "size"
        ],
        "queryArgs": [
            {
                "name": "aspect_ratio",
                "wire": "aspect_ratio"
            },
            {
                "name": "category",
                "wire": "category"
            },
            {
                "name": "creator",
                "wire": "creator"
            },
            {
                "name": "excluded_source",
                "wire": "excluded_source"
            },
            {
                "name": "extension",
                "wire": "extension"
            },
            {
                "name": "filter_dead",
                "wire": "filter_dead"
            },
            {
                "name": "license",
                "wire": "license"
            },
            {
                "name": "license_type",
                "wire": "license_type"
            },
            {
                "name": "mature",
                "wire": "mature"
            },
            {
                "name": "page",
                "wire": "page"
            },
            {
                "name": "page_size",
                "wire": "page_size"
            },
            {
                "name": "q",
                "wire": "q"
            },
            {
                "name": "size",
                "wire": "size"
            },
            {
                "name": "source",
                "wire": "source"
            },
            {
                "name": "tag",
                "wire": "tags"
            },
            {
                "name": "title",
                "wire": "title"
            },
            {
                "name": "unstable_authority",
                "wire": "unstable__authority"
            },
            {
                "name": "unstable_authority_boost",
                "wire": "unstable__authority_boost"
            },
            {
                "name": "unstable_collection",
                "wire": "unstable__collection"
            },
            {
                "name": "unstable_include_sensitive_result",
                "wire": "unstable__include_sensitive_results"
            },
            {
                "name": "unstable_sort_by",
                "wire": "unstable__sort_by"
            },
            {
                "name": "unstable_sort_dir",
                "wire": "unstable__sort_dir"
            },
            {
                "name": "unstable_tag",
                "wire": "unstable__tag"
            }
        ],
        "auth": [],
        "status": 200,
        "sample": {
            "result_count": 10000,
            "page_count": 20,
            "page_size": 20,
            "page": 1,
            "results": [
                {
                    "id": "4bc43a04-ef46-4544-a0c1-63c63f56e276",
                    "title": "Tree Bark Photo",
                    "indexed_on": "2022-08-27T17:39:48Z",
                    "foreign_landing_url": "https://stocksnap.io/photo/XNVBVXO3B7",
                    "url": "https://cdn.stocksnap.io/img-thumbs/960w/XNVBVXO3B7.jpg",
                    "creator": "Tim Sullivan",
                    "creator_url": "https://www.secretagencygroup.com",
                    "license": "cc0",
                    "license_version": "1.0",
                    "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
                    "provider": "stocksnap",
                    "source": "stocksnap",
                    "category": "photograph",
                    "filesize": 896128,
                    "filetype": "jpg",
                    "tags": [
                        {
                            "accuracy": null,
                            "name": "tree",
                            "unstable__provider": "stocksnap"
                        },
                        {
                            "accuracy": null,
                            "name": "bark",
                            "unstable__provider": "stocksnap"
                        },
                        {
                            "accuracy": null,
                            "name": "texture",
                            "unstable__provider": "stocksnap"
                        }
                    ],
                    "attribution": "\"Tree Bark Photo\" by Tim Sullivan is marked with CC0 1.0. To view the terms, visit https://creativecommons.org/publicdomain/zero/1.0/.",
                    "fields_matched": [
                        "title"
                    ],
                    "mature": false,
                    "height": 4016,
                    "width": 6016,
                    "thumbnail": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/thumb/",
                    "detail_url": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/",
                    "related_url": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/related/",
                    "unstable__sensitivity": []
                }
            ],
            "warnings": [
                {
                    "code": "partially invalid request parameter",
                    "message": "Some of the request parameters were bad, but we were able to process the request. Here's some information that might help you fix the problem for future requests."
                }
            ]
        },
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "list",
        "method": "GET",
        "path": "/v1/images/stats/",
        "action": "stat",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": [
            {
                "source_name": "flickr",
                "display_name": "Flickr",
                "source_url": "https://www.flickr.com",
                "logo_url": null,
                "media_count": 2500
            }
        ],
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "load",
        "method": "GET",
        "path": "/v1/images/{identifier}/",
        "args": [
            {
                "name": "id",
                "wire": "identifier",
                "value": "df2b0e6a-6543-4530-9982-5635b3a9f7da"
            }
        ],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "id": "4bc43a04-ef46-4544-a0c1-63c63f56e276",
            "title": "Tree Bark Photo",
            "indexed_on": "2022-08-27T17:39:48Z",
            "foreign_landing_url": "https://stocksnap.io/photo/XNVBVXO3B7",
            "url": "https://cdn.stocksnap.io/img-thumbs/960w/XNVBVXO3B7.jpg",
            "creator": "Tim Sullivan",
            "creator_url": "https://www.secretagencygroup.com",
            "license": "cc0",
            "license_version": "1.0",
            "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
            "provider": "stocksnap",
            "source": "stocksnap",
            "category": "photograph",
            "filesize": 896128,
            "filetype": "jpg",
            "tags": [
                {
                    "accuracy": null,
                    "name": "tree",
                    "unstable__provider": "stocksnap"
                },
                {
                    "accuracy": null,
                    "name": "bark",
                    "unstable__provider": "stocksnap"
                },
                {
                    "accuracy": null,
                    "name": "texture",
                    "unstable__provider": "stocksnap"
                }
            ],
            "attribution": "\"Tree Bark Photo\" by Tim Sullivan is marked with CC0 1.0. To view the terms, visit https://creativecommons.org/publicdomain/zero/1.0/.",
            "fields_matched": [],
            "mature": false,
            "height": 4016,
            "width": 6016,
            "thumbnail": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/thumb/",
            "detail_url": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/",
            "related_url": "https://api.openverse.org/v1/images/4bc43a04-ef46-4544-a0c1-63c63f56e276/related/",
            "unstable__sensitivity": []
        },
        "idField": "id"
    },
    {
        "entity": "image",
        "accessor": "Image",
        "op": "load",
        "method": "GET",
        "path": "/v1/images/oembed/",
        "action": "oembed",
        "args": [],
        "select": {
            "url": "v1"
        },
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [
            "url"
        ],
        "queryArgs": [
            {
                "name": "url",
                "wire": "url"
            }
        ],
        "auth": [],
        "status": 200,
        "sample": {
            "version": "1.0",
            "type": "photo",
            "width": 6016,
            "height": 4016,
            "title": "Tree Bark Photo",
            "author_name": "Tim Sullivan",
            "author_url": "https://www.secretagencygroup.com",
            "license_url": "https://creativecommons.org/publicdomain/zero/1.0/"
        },
        "idField": "id"
    },
    {
        "entity": "o_auth2_application",
        "accessor": "OAuth2Application",
        "op": "create",
        "method": "POST",
        "path": "/v1/auth_tokens/register/",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 201,
        "sample": {
            "name": "My amazing project",
            "client_id": "<Openverse API client ID>",
            "client_secret": "<Openverse API client secret>"
        },
        "idField": "id"
    },
    {
        "entity": "o_auth2_token",
        "accessor": "OAuth2Token",
        "op": "create",
        "method": "POST",
        "path": "/v1/auth_tokens/token/",
        "args": [],
        "select": {},
        "headers": [],
        "cookies": [],
        "responseMedia": [
            "application/json"
        ],
        "query": [],
        "queryArgs": [],
        "auth": [],
        "status": 200,
        "sample": {
            "access_token": "<Openverse API token>",
            "scope": "read write groups",
            "expires_in": 36000,
            "token_type": "Bearer"
        },
        "idField": "id"
    }
];
(0, node_test_1.describe)('definition', () => {
    for (const point of PLAN) {
        (0, node_test_1.test)(point.entity + '.' + point.op + ' ' + point.method + ' ' + point.path, async (t) => {
            const control = (0, utility_1.isControlSkipped)('entityOp', point.entity + '.' + point.op, 'definition');
            if (control.skip) {
                t.skip(control.reason || 'skipped via sdk-test-control.json');
                return;
            }
            await (0, definition_runner_1.runDefinitionPoint)(__1.SDK, point);
        });
    }
});
//# sourceMappingURL=definition.test.js.map