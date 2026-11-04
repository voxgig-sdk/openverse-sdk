package core

import (
	"sync"
)

// MakeConfig builds a fresh, fully materialised config map. Every call
// rebuilds the whole structure, so prefer SharedConfig unless you need a
// private copy you intend to mutate.
func MakeConfig() map[string]any {
	return map[string]any{
		"main": map[string]any{
			"name": "Openverse",
			"slug": "openverse",
			"version": "0.0.1",
			"target": "go",
		},
		"feature": map[string]any{
			"ratelimit": map[string]any{
				"options": map[string]any{
					"active": false,
					"burst": 5,
					"rate": 5,
				},
				"optspec": map[string]any{
					"now": "`$FUNCTION`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"retry": map[string]any{
				"options": map[string]any{
					"active": false,
					"factor": 2,
					"maxDelay": 2000,
					"minDelay": 50,
					"retries": 2,
					"statuses": []any{
						408,
						425,
						429,
						500,
						502,
						503,
						504,
					},
				},
				"optspec": map[string]any{
					"jitter": "`$BOOLEAN`",
					"sleep": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
			"test": map[string]any{
				"options": map[string]any{
					"active": false,
				},
				"optspec": map[string]any{
					"entity": "`$MAP`",
					"net": "`$MAP`",
				},
				"strict": false,
				"transport": "base",
			},
			"timeout": map[string]any{
				"options": map[string]any{
					"active": false,
					"ms": 30000,
				},
				"optspec": map[string]any{
					"clearTimer": "`$FUNCTION`",
					"now": "`$FUNCTION`",
					"setTimer": "`$FUNCTION`",
				},
				"strict": false,
				"transport": "wrap",
			},
		},
		"options": map[string]any{
			"base": "https://api.openverse.org",
			"auth": map[string]any{
				"prefix": "Bearer",
			},
			"headers": map[string]any{
				"content-type": "application/json",
			},
			"entity": map[string]any{
				"audio": map[string]any{},
				"image": map[string]any{},
				"o_auth2_application": map[string]any{},
				"o_auth2_token": map[string]any{},
			},
		},
		"entity": map[string]any{
			"audio": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "alt_files",
						"title": "Alt Files",
						"type": "`$ARRAY`",
						"req": true,
						"short": "JSON describing alternative files for this audio.",
						"readOnly": true,
					},
					map[string]any{
						"name": "attribution",
						"title": "Attribution",
						"type": "`$STRING`",
						"req": true,
						"short": "Legally valid attribution for the media item in plain-text English.",
						"readOnly": true,
					},
					map[string]any{
						"name": "audio_set",
						"title": "Audio Set",
						"type": "`$ANY`",
						"req": true,
						"short": "Reference to set of which this track is a part.",
						"readOnly": true,
					},
					map[string]any{
						"name": "bit_rate",
						"title": "Bit Rate",
						"type": "`$INTEGER`",
						"short": "Number in bits per second, eg.",
					},
					map[string]any{
						"name": "category",
						"title": "Category",
						"type": "`$STRING`",
						"short": "The top-level classification of this media file.",
					},
					map[string]any{
						"name": "creator",
						"title": "Creator",
						"type": "`$STRING`",
						"short": "The name of the media creator.",
					},
					map[string]any{
						"name": "creator_url",
						"title": "Creator Url",
						"type": "`$STRING`",
						"short": "A direct link to the media creator.",
					},
					map[string]any{
						"name": "detail_url",
						"title": "Detail Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the detail view of this audio file.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "duration",
						"title": "Duration",
						"type": "`$INTEGER`",
						"short": "The time length of the audio file in milliseconds.",
					},
					map[string]any{
						"name": "fields_matched",
						"title": "Fields Matched",
						"type": "`$ARRAY`",
						"req": true,
						"short": "List the fields that matched the query for this result.",
					},
					map[string]any{
						"name": "filesize",
						"title": "Filesize",
						"type": "`$INTEGER`",
						"short": "Number in bytes, e.g.",
					},
					map[string]any{
						"name": "filetype",
						"title": "Filetype",
						"type": "`$STRING`",
						"short": "The type of the file, related to the file extension.",
					},
					map[string]any{
						"name": "foreign_landing_url",
						"title": "Foreign Landing Url",
						"type": "`$STRING`",
						"short": "The landing page of the work.",
					},
					map[string]any{
						"name": "genres",
						"title": "Genres",
						"type": "`$ARRAY`",
						"short": "An array of audio genres such as `rock`, `electronic` for `music` category, or `politics`, `sport`, `education` for `podcast` category",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Our unique identifier for an open-licensed work.",
					},
					map[string]any{
						"name": "indexed_on",
						"title": "Indexed On",
						"type": "`$STRING`",
						"req": true,
						"short": "The timestamp of when the media was indexed by Openverse.",
						"format": "date-time",
					},
					map[string]any{
						"name": "license",
						"title": "License",
						"type": "`$STRING`",
						"req": true,
						"short": "The name of license for the media.",
					},
					map[string]any{
						"name": "license_url",
						"title": "License Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the license deed or legal terms.",
						"readOnly": true,
					},
					map[string]any{
						"name": "license_version",
						"title": "License Version",
						"type": "`$STRING`",
						"short": "The version of the media license.",
					},
					map[string]any{
						"name": "mature",
						"title": "Mature",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Whether the media item is marked as mature",
					},
					map[string]any{
						"name": "provider",
						"title": "Provider",
						"type": "`$STRING`",
						"short": "The content provider, e.g.",
					},
					map[string]any{
						"name": "related_url",
						"title": "Related Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A link to an endpoint that provides similar audio files.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "sample_rate",
						"title": "Sample Rate",
						"type": "`$INTEGER`",
						"short": "Number in hertz, eg.",
					},
					map[string]any{
						"name": "source",
						"title": "Source",
						"type": "`$STRING`",
						"short": "The source of the data, meaning a particular dataset.",
					},
					map[string]any{
						"name": "tags",
						"title": "Tags",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Tags with detailed metadata, such as accuracy.",
					},
					map[string]any{
						"name": "thumbnail",
						"title": "Thumbnail",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the miniature artwork.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "title",
						"title": "Title",
						"type": "`$STRING`",
						"short": "The name of the media.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"short": "The actual URL to the media file.",
					},
					map[string]any{
						"name": "waveform",
						"title": "Waveform",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the waveform peaks.",
						"readOnly": true,
						"format": "uri",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "audio",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/audio/{identifier}/report/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "report",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"{identifier}",
									"report",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "0e2335ff-d7fe-41d2-976b-4f3207392955",
										},
									},
								},
								"select": map[string]any{
									"$action": "report",
									"exist": []any{
										"identifier",
									},
								},
								"body": map[string]any{
									"alternatives": []any{
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "identifier",
												},
												map[string]any{
													"name": "reason",
												},
											},
											"kind": "multipart",
											"media": "multipart/form-data",
										},
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "identifier",
												},
												map[string]any{
													"name": "reason",
												},
											},
											"kind": "form",
											"media": "application/x-www-form-urlencoded",
										},
									},
									"kind": "json",
									"media": "application/json",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/{identifier}/related/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "related",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"{identifier}",
									"related",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "0e2335ff-d7fe-41d2-976b-4f3207392955",
										},
									},
								},
								"select": map[string]any{
									"$action": "related",
									"exist": []any{
										"identifier",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/{identifier}/waveform/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "waveform",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"{identifier}",
									"waveform",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body.points`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "0e2335ff-d7fe-41d2-976b-4f3207392955",
										},
									},
								},
								"select": map[string]any{
									"$action": "waveform",
									"exist": []any{
										"identifier",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
								},
								"parts": []any{
									"v1",
									"audio",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "category",
											"orig": "category",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "creator",
											"orig": "creator",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "excluded_source",
											"orig": "excluded_source",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "extension",
											"orig": "extension",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "filter_dead",
											"orig": "filter_dead",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
										map[string]any{
											"name": "length",
											"orig": "length",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "license",
											"orig": "license",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "license_type",
											"orig": "license_type",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "mature",
											"orig": "mature",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
											"field": true,
										},
										map[string]any{
											"name": "page",
											"orig": "page",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 1,
										},
										map[string]any{
											"name": "page_size",
											"orig": "page_size",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 20,
										},
										map[string]any{
											"name": "peak",
											"orig": "peaks",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
										map[string]any{
											"name": "q",
											"orig": "q",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "source",
											"orig": "source",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "tag",
											"orig": "tags",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "title",
											"orig": "title",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "unstable_authority",
											"orig": "unstable__authority",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
										map[string]any{
											"name": "unstable_authority_boost",
											"orig": "unstable__authority_boost",
											"type": "`$NUMBER`",
											"kind": "query",
											"example": 1,
										},
										map[string]any{
											"name": "unstable_collection",
											"orig": "unstable__collection",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "unstable_include_sensitive_result",
											"orig": "unstable__include_sensitive_results",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
										map[string]any{
											"name": "unstable_sort_by",
											"orig": "unstable__sort_by",
											"type": "`$STRING`",
											"kind": "query",
											"example": "relevance",
										},
										map[string]any{
											"name": "unstable_sort_dir",
											"orig": "unstable__sort_dir",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desc",
										},
										map[string]any{
											"name": "unstable_tag",
											"orig": "unstable__tag",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/stats/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"lit": "stats",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"stats",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{
									"$action": "stat",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/{identifier}/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"identifier": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "0e2335ff-d7fe-41d2-976b-4f3207392955",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/audio/{identifier}/thumb/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "audio",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "thumb",
									},
								},
								"parts": []any{
									"v1",
									"audio",
									"{identifier}",
									"thumb",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "0e2335ff-d7fe-41d2-976b-4f3207392955",
										},
									},
									"query": []any{
										map[string]any{
											"name": "compressed",
											"orig": "compressed",
											"type": "`$BOOLEAN`",
											"kind": "query",
										},
										map[string]any{
											"name": "full_size",
											"orig": "full_size",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
									},
								},
								"select": map[string]any{
									"$action": "thumb",
									"exist": []any{
										"identifier",
									},
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/{identifier}/thumb/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "thumb",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"{identifier}",
									"thumb",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "df2b0e6a-6543-4530-9982-5635b3a9f7da",
										},
									},
									"query": []any{
										map[string]any{
											"name": "compressed",
											"orig": "compressed",
											"type": "`$BOOLEAN`",
											"kind": "query",
										},
										map[string]any{
											"name": "full_size",
											"orig": "full_size",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"identifier",
									},
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{
						[]any{
							"$.main.kit.entity.image",
						},
					},
				},
			},
			"image": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "attribution",
						"title": "Attribution",
						"type": "`$STRING`",
						"req": true,
						"short": "Legally valid attribution for the media item in plain-text English.",
						"readOnly": true,
					},
					map[string]any{
						"name": "category",
						"title": "Category",
						"type": "`$STRING`",
						"short": "The top-level classification of this media file.",
					},
					map[string]any{
						"name": "creator",
						"title": "Creator",
						"type": "`$STRING`",
						"short": "The name of the media creator.",
					},
					map[string]any{
						"name": "creator_url",
						"title": "Creator Url",
						"type": "`$STRING`",
						"short": "A direct link to the media creator.",
					},
					map[string]any{
						"name": "detail_url",
						"title": "Detail Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the detail view of this audio file.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "fields_matched",
						"title": "Fields Matched",
						"type": "`$ARRAY`",
						"req": true,
						"short": "List the fields that matched the query for this result.",
					},
					map[string]any{
						"name": "filesize",
						"title": "Filesize",
						"type": "`$INTEGER`",
						"short": "Number in bytes, e.g.",
					},
					map[string]any{
						"name": "filetype",
						"title": "Filetype",
						"type": "`$STRING`",
						"short": "The type of the file, related to the file extension.",
					},
					map[string]any{
						"name": "foreign_landing_url",
						"title": "Foreign Landing Url",
						"type": "`$STRING`",
						"short": "The landing page of the work.",
					},
					map[string]any{
						"name": "height",
						"title": "Height",
						"type": "`$INTEGER`",
						"short": "The height of the image in pixels.",
					},
					map[string]any{
						"name": "id",
						"title": "Id",
						"type": "`$STRING`",
						"req": true,
						"short": "Our unique identifier for an open-licensed work.",
					},
					map[string]any{
						"name": "indexed_on",
						"title": "Indexed On",
						"type": "`$STRING`",
						"req": true,
						"short": "The timestamp of when the media was indexed by Openverse.",
						"format": "date-time",
					},
					map[string]any{
						"name": "license",
						"title": "License",
						"type": "`$STRING`",
						"req": true,
						"short": "The name of license for the media.",
					},
					map[string]any{
						"name": "license_url",
						"title": "License Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the license deed or legal terms.",
						"readOnly": true,
					},
					map[string]any{
						"name": "license_version",
						"title": "License Version",
						"type": "`$STRING`",
						"short": "The version of the media license.",
					},
					map[string]any{
						"name": "mature",
						"title": "Mature",
						"type": "`$BOOLEAN`",
						"req": true,
						"short": "Whether the media item is marked as mature",
					},
					map[string]any{
						"name": "provider",
						"title": "Provider",
						"type": "`$STRING`",
						"short": "The content provider, e.g.",
					},
					map[string]any{
						"name": "related_url",
						"title": "Related Url",
						"type": "`$STRING`",
						"req": true,
						"short": "A link to an endpoint that provides similar audio files.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "source",
						"title": "Source",
						"type": "`$STRING`",
						"short": "The source of the data, meaning a particular dataset.",
					},
					map[string]any{
						"name": "tags",
						"title": "Tags",
						"type": "`$ARRAY`",
						"req": true,
						"short": "Tags with detailed metadata, such as accuracy.",
					},
					map[string]any{
						"name": "thumbnail",
						"title": "Thumbnail",
						"type": "`$STRING`",
						"req": true,
						"short": "A direct link to the miniature artwork.",
						"readOnly": true,
						"format": "uri",
					},
					map[string]any{
						"name": "title",
						"title": "Title",
						"type": "`$STRING`",
						"short": "The name of the media.",
					},
					map[string]any{
						"name": "url",
						"title": "Url",
						"type": "`$STRING`",
						"short": "The actual URL to the media file.",
					},
					map[string]any{
						"name": "width",
						"title": "Width",
						"type": "`$INTEGER`",
						"short": "The width of the image in pixels.",
					},
				},
				"id": map[string]any{
					"field": "id",
					"name": "id",
				},
				"name": "image",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/images/{identifier}/report/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "report",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"{identifier}",
									"report",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "df2b0e6a-6543-4530-9982-5635b3a9f7da",
										},
									},
								},
								"select": map[string]any{
									"$action": "report",
									"exist": []any{
										"identifier",
									},
								},
								"body": map[string]any{
									"alternatives": []any{
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "identifier",
												},
												map[string]any{
													"name": "reason",
												},
											},
											"kind": "multipart",
											"media": "multipart/form-data",
										},
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "identifier",
												},
												map[string]any{
													"name": "reason",
												},
											},
											"kind": "form",
											"media": "application/x-www-form-urlencoded",
										},
									},
									"kind": "json",
									"media": "application/json",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"list": map[string]any{
						"input": "data",
						"name": "list",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/{identifier}/related/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"var": "identifier",
									},
									map[string]any{
										"lit": "related",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"{identifier}",
									"related",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "identifier",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "df2b0e6a-6543-4530-9982-5635b3a9f7da",
										},
									},
								},
								"select": map[string]any{
									"$action": "related",
									"exist": []any{
										"identifier",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
								},
								"parts": []any{
									"v1",
									"images",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "aspect_ratio",
											"orig": "aspect_ratio",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "category",
											"orig": "category",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "creator",
											"orig": "creator",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "excluded_source",
											"orig": "excluded_source",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "extension",
											"orig": "extension",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "filter_dead",
											"orig": "filter_dead",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": true,
										},
										map[string]any{
											"name": "license",
											"orig": "license",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "license_type",
											"orig": "license_type",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "mature",
											"orig": "mature",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
											"field": true,
										},
										map[string]any{
											"name": "page",
											"orig": "page",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 1,
										},
										map[string]any{
											"name": "page_size",
											"orig": "page_size",
											"type": "`$INTEGER`",
											"kind": "query",
											"example": 20,
										},
										map[string]any{
											"name": "q",
											"orig": "q",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "size",
											"orig": "size",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "source",
											"orig": "source",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "tag",
											"orig": "tags",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "title",
											"orig": "title",
											"type": "`$STRING`",
											"kind": "query",
											"field": true,
										},
										map[string]any{
											"name": "unstable_authority",
											"orig": "unstable__authority",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
										map[string]any{
											"name": "unstable_authority_boost",
											"orig": "unstable__authority_boost",
											"type": "`$NUMBER`",
											"kind": "query",
											"example": 1,
										},
										map[string]any{
											"name": "unstable_collection",
											"orig": "unstable__collection",
											"type": "`$STRING`",
											"kind": "query",
										},
										map[string]any{
											"name": "unstable_include_sensitive_result",
											"orig": "unstable__include_sensitive_results",
											"type": "`$BOOLEAN`",
											"kind": "query",
											"example": false,
										},
										map[string]any{
											"name": "unstable_sort_by",
											"orig": "unstable__sort_by",
											"type": "`$STRING`",
											"kind": "query",
											"example": "relevance",
										},
										map[string]any{
											"name": "unstable_sort_dir",
											"orig": "unstable__sort_dir",
											"type": "`$STRING`",
											"kind": "query",
											"example": "desc",
										},
										map[string]any{
											"name": "unstable_tag",
											"orig": "unstable__tag",
											"type": "`$STRING`",
											"kind": "query",
										},
									},
								},
								"select": map[string]any{},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/stats/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"lit": "stats",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"stats",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{
									"$action": "stat",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
					"load": map[string]any{
						"input": "data",
						"name": "load",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/{identifier}/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"var": "id",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"{id}",
								},
								"rename": map[string]any{
									"param": map[string]any{
										"identifier": "id",
									},
								},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"params": []any{
										map[string]any{
											"name": "id",
											"orig": "identifier",
											"type": "`$STRING`",
											"kind": "param",
											"reqd": true,
											"example": "df2b0e6a-6543-4530-9982-5635b3a9f7da",
										},
									},
								},
								"select": map[string]any{
									"exist": []any{
										"id",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
							map[string]any{
								"kind": "http",
								"method": "GET",
								"orig": "/v1/images/oembed/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "images",
									},
									map[string]any{
										"lit": "oembed",
									},
								},
								"parts": []any{
									"v1",
									"images",
									"oembed",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{
									"query": []any{
										map[string]any{
											"name": "url",
											"orig": "url",
											"type": "`$STRING`",
											"kind": "query",
											"reqd": true,
											"field": true,
										},
									},
								},
								"select": map[string]any{
									"$action": "oembed",
									"exist": []any{
										"url",
									},
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"o_auth2_application": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "description",
						"title": "Description",
						"type": "`$STRING`",
						"req": true,
						"short": "A description of what you are trying to achieve with your project using the API.",
					},
					map[string]any{
						"name": "email",
						"title": "Email",
						"type": "`$STRING`",
						"req": true,
						"short": "A valid email that we can reach you at if we have any questions about your use case or data consumption.",
						"format": "email",
					},
					map[string]any{
						"name": "name",
						"title": "Name",
						"type": "`$STRING`",
						"req": true,
						"short": "A unique human-readable name for your application or project requiring access to the Openverse API.",
					},
				},
				"name": "o_auth2_application",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/auth_tokens/register/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "auth_tokens",
									},
									map[string]any{
										"lit": "register",
									},
								},
								"parts": []any{
									"v1",
									"auth_tokens",
									"register",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"body": map[string]any{
									"alternatives": []any{
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "email",
												},
												map[string]any{
													"name": "name",
												},
											},
											"kind": "multipart",
											"media": "multipart/form-data",
										},
										map[string]any{
											"fields": []any{
												map[string]any{
													"name": "description",
												},
												map[string]any{
													"name": "email",
												},
												map[string]any{
													"name": "name",
												},
											},
											"kind": "form",
											"media": "application/x-www-form-urlencoded",
										},
									},
									"kind": "json",
									"media": "application/json",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
			"o_auth2_token": map[string]any{
				"fields": []any{
					map[string]any{
						"name": "access_token",
						"title": "Access Token",
						"type": "`$STRING`",
						"req": true,
						"short": "The access token that can be used to authenticate requests.",
					},
					map[string]any{
						"name": "client_id",
						"title": "Client Id",
						"type": "`$STRING`",
						"req": true,
						"short": "The unique, public identifier of your application.",
					},
					map[string]any{
						"name": "client_secret",
						"title": "Client Secret",
						"type": "`$STRING`",
						"req": true,
						"short": "The secret key used to authenticate your application.",
					},
					map[string]any{
						"name": "expires_in",
						"title": "Expires In",
						"type": "`$INTEGER`",
						"req": true,
						"short": "The number of seconds until the token expires.",
					},
					map[string]any{
						"name": "grant_type",
						"title": "Grant Type",
						"type": "`$STRING`",
						"req": true,
						"short": "* `client_credentials` - client_credentials",
					},
					map[string]any{
						"name": "scope",
						"title": "Scope",
						"type": "`$STRING`",
						"req": true,
						"short": "The scope of the token.",
					},
					map[string]any{
						"name": "token_type",
						"title": "Token Type",
						"type": "`$STRING`",
						"req": true,
						"short": "The type of token.",
					},
				},
				"name": "o_auth2_token",
				"op": map[string]any{
					"create": map[string]any{
						"input": "data",
						"name": "create",
						"points": []any{
							map[string]any{
								"kind": "http",
								"method": "POST",
								"orig": "/v1/auth_tokens/token/",
								"segments": []any{
									map[string]any{
										"lit": "v1",
									},
									map[string]any{
										"lit": "auth_tokens",
									},
									map[string]any{
										"lit": "token",
									},
								},
								"parts": []any{
									"v1",
									"auth_tokens",
									"token",
								},
								"rename": map[string]any{},
								"transform": map[string]any{
									"req": "`reqdata`",
									"res": "`body`",
								},
								"args": map[string]any{},
								"select": map[string]any{},
								"body": map[string]any{
									"fields": []any{
										map[string]any{
											"name": "client_id",
										},
										map[string]any{
											"name": "client_secret",
										},
										map[string]any{
											"name": "grant_type",
										},
									},
									"kind": "form",
									"media": "application/x-www-form-urlencoded",
								},
								"response": map[string]any{
									"kind": "json",
									"media": "application/json",
								},
							},
						},
					},
				},
				"relations": map[string]any{
					"ancestors": []any{},
				},
			},
		},
	}
}

// The plugin definitions the model selected per feature, as []any so a
// feature package can consume them without core naming its types. Empty
// when no active feature declares active plugin groups for this target.
var featurePlugins = map[string][]any{
}

// FeaturePlugins is the definitions list for one feature's chain.
func FeaturePlugins(name string) []any {
	return featurePlugins[name]
}

var (
	sharedConfigOnce sync.Once
	sharedConfigVal  map[string]any
)

// SharedConfig returns the process-wide config, built once on first use.
// The SDK reads the config on every request and never writes to it, so one
// instance is shared by every client rather than rebuilt per client.
//
// The returned map is shared: treat it as read-only. Callers that need to
// mutate should use MakeConfig, which always returns a fresh copy.
func SharedConfig() map[string]any {
	sharedConfigOnce.Do(func() {
		sharedConfigVal = MakeConfig()
	})
	return sharedConfigVal
}

func makeFeature(name string) Feature {
	switch name {
	case "ratelimit":
		if NewRatelimitFeatureFunc != nil {
			return NewRatelimitFeatureFunc()
		}
	case "retry":
		if NewRetryFeatureFunc != nil {
			return NewRetryFeatureFunc()
		}
	case "test":
		if NewTestFeatureFunc != nil {
			return NewTestFeatureFunc()
		}
	case "timeout":
		if NewTimeoutFeatureFunc != nil {
			return NewTimeoutFeatureFunc()
		}
	default:
		if NewBaseFeatureFunc != nil {
			return NewBaseFeatureFunc()
		}
	}
	return nil
}
