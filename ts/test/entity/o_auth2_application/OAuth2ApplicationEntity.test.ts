

import Path from 'node:path'
import * as Fs from 'node:fs'

import { test, describe, afterEach } from 'node:test'
import assert from 'node:assert'
import { createLiveTransport } from '../../live-runner'
import { runLiveEntity } from '../../live-entity'


import { OpenverseSDK, BaseFeature, stdutil } from '../../..'

import {
  envOverride,
  liveClientOptions,
  liveDelay,
  loadEnvLocal,
  makeCtrl,
  makeMatch,
  makeReqdata,
  makeStepData,
  makeValid,
  maybeSkipControl,
} from '../../utility'


loadEnvLocal(__dirname + '/../../../.env.local')


describe('OAuth2ApplicationEntity', async () => {

  // Per-test live pacing. Delay is read from sdk-test-control.json's
  // `test.live.delayMs`; only sleeps when OPENVERSE_TEST_LIVE=TRUE.
  afterEach(liveDelay('OPENVERSE_TEST_LIVE'))

  test('instance', async () => {
    const testsdk = OpenverseSDK.test()
    const ent = testsdk.OAuth2Application()
    assert(null != ent)
  })


  test('basic', async (t) => {

    const live = 'TRUE' === process.env.OPENVERSE_TEST_LIVE
    for (const op of ['create']) {
      if (!live && maybeSkipControl(t, 'entityOp', 'o_auth2_application.' + op, live)) return
    }

    
    const setup = basicSetup()
    if (setup.live) {
      return runLiveEntity(setup, {"active":true,"alias":{"field":{}},"fields":{"description":{"a":true,"h":"Description","n":"description","r":true,"sh":"A description of what you are trying to achieve with your project using the API.","t":"`$STRING`","key$":"description","index$":0},"email":{"a":true,"fo":"email","h":"Email","n":"email","r":true,"sh":"A valid email that we can reach you at if we have any questions about your use case or data consumption.","t":"`$STRING`","key$":"email","index$":1},"name":{"a":true,"h":"Name","n":"name","r":true,"sh":"A unique human-readable name for your application or project requiring access to the Openverse API.","t":"`$STRING`","key$":"name","index$":2}},"name":"o_auth2_application","op":{"create":{"input":"data","name":"create","points":[{"a":true,"co":{"id":"POST /v1/auth_tokens/register/","source":"openapi3","version":2},"g":{},"k":"http","m":"POST","o":"/v1/auth_tokens/register/","q":{},"r":{},"s":[{"lit":"v1"},{"lit":"auth_tokens"},{"lit":"register"}],"t":{"req":"`reqdata`","res":"`body`"},"index$":0}],"key$":"create"}},"relations":{"ancestors":[]},"key$":"o_auth2_application","name__orig":"o_auth2_application","Name":"OAuth2Application","name_":"o_auth2_application","name-":"o-auth2-application","NAME":"O_AUTH2_APPLICATION","index$":2}, {"active":true,"entity":"o_auth2_application","key$":"BasicOAuth2ApplicationFlow","kind":"basic","name":"BasicOAuth2ApplicationFlow","param":{},"step":[{"a":true,"d":{},"i":{"ref":"o_auth2_application_ref01"},"m":{},"o":"create","s":[],"v":[],"index$":0}]}, 'OAuth2Application', {"POST /v1/auth_tokens/register/":{"protocol":"http","operationId":"register","requestBody":{"content":{"application/json":{"schema":{"type":"object","properties":{"name":{"type":"string","description":"A unique human-readable name for your application or project requiring access to the Openverse API.","maxLength":150,"key$":"name"},"description":{"type":"string","description":"A description of what you are trying to achieve with your project using the API. Please provide as much detail as possible!","maxLength":10000,"key$":"description"},"email":{"type":"string","format":"email","description":"A valid email that we can reach you at if we have any questions about your use case or data consumption.","maxLength":254,"key$":"email"}},"required":["description","email","name"],"x-ref":"#/components/schemas/OAuth2Registration","index$":1}},"application/x-www-form-urlencoded":{"schema":{"type":"object","properties":{"name":{"type":"string","description":"A unique human-readable name for your application or project requiring access to the Openverse API.","maxLength":150,"key$":"name"},"description":{"type":"string","description":"A description of what you are trying to achieve with your project using the API. Please provide as much detail as possible!","maxLength":10000,"key$":"description"},"email":{"type":"string","format":"email","description":"A valid email that we can reach you at if we have any questions about your use case or data consumption.","maxLength":254,"key$":"email"}},"required":["description","email","name"],"x-ref":"#/components/schemas/OAuth2Registration"}},"multipart/form-data":{"schema":{"type":"object","properties":{"name":{"type":"string","description":"A unique human-readable name for your application or project requiring access to the Openverse API.","maxLength":150,"key$":"name"},"description":{"type":"string","description":"A description of what you are trying to achieve with your project using the API. Please provide as much detail as possible!","maxLength":10000,"key$":"description"},"email":{"type":"string","format":"email","description":"A valid email that we can reach you at if we have any questions about your use case or data consumption.","maxLength":254,"key$":"email"}},"required":["description","email","name"],"x-ref":"#/components/schemas/OAuth2Registration"}}},"required":true},"responses":{"201":{"content":{"application/json":{"schema":{"type":"object","properties":{"client_id":{"type":"string","description":"The unique, public identifier of your application."},"client_secret":{"type":"string","description":"The secret key used to authenticate your application."},"name":{"type":"string","description":"The name of your application or project."},"msg":{"type":"string","description":"Some additional information about the application."}},"required":["client_id","client_secret","msg","name"],"x-ref":"#/components/schemas/OAuth2Application"},"examples":{"Created":{"value":{"name":"My amazing project","client_id":"<Openverse API client ID>","client_secret":"<Openverse API client secret>"}}}}},"description":"Created"},"400":{"content":{"application/json":{"schema":{"title":"ValidationError","type":"object","properties":{"detail":{"oneOf":[{"type":"string","description":"A description of what went wrong."},{"type":"object","additionalProperties":true}]}},"x-ref":"#/components/schemas/ValidationError"},"examples":{"BadRequest":{"value":{"detail":{"<request parameter>":"<error details>"}},"summary":"Bad Request"}}}},"description":"Bad Request"},"401":{"content":{"application/json":{"schema":{"type":"object","properties":{"error":{"type":"string"}}}}},"description":"Unauthorized"},"429":{"content":{"application/json":{"schema":{"title":"APIException","type":"object","properties":{"detail":{"type":"string","description":"A description of what went wrong."}},"x-ref":"#/components/schemas/APIException"}}},"description":"Too Many Requests"}},"parameters":[],"security":[{}],"securitySource":"operation","securitySchemes":{"Openverse API Token":{"type":"http","scheme":"bearer"}}}})
    }
    const client = setup.client
    const struct = setup.struct

    const isempty = struct.isempty
    const select = struct.select


    // CREATE
    const o_auth2_application_ref01_ent = client.OAuth2Application()
    let o_auth2_application_ref01_data = setup.data.new.o_auth2_application['o_auth2_application_ref01']

    o_auth2_application_ref01_data = (await o_auth2_application_ref01_ent.create(o_auth2_application_ref01_data)).data()
    assert(null != o_auth2_application_ref01_data)


  })
})



function basicSetup(extra?: any) {
  // TODO: fix test def options
  const options: any = {} // null

  // TODO: needs test utility to resolve path
  const entityDataFile =
    Path.resolve(__dirname, 
      '../../../../.sdk/test/entity/o_auth2_application/OAuth2ApplicationTestData.json')

  // TODO: file ready util needed?
  const entityDataSource = Fs.readFileSync(entityDataFile).toString('utf8')

  // TODO: need a xlang JSON parse utility in voxgig/struct with better error msgs
  const entityData = JSON.parse(entityDataSource)

  options.entity = entityData.existing

  let client = OpenverseSDK.test(options, extra)
  const struct = client.utility().struct
  const merge = struct.merge
  const transform = struct.transform

  let idmap = transform(
    ['o_auth2_application01','o_auth2_application02','o_auth2_application03'],
    {
      '`$PACK`': ['', {
        '`$KEY`': '`$COPY`',
        '`$VAL`': ['`$FORMAT`', 'upper', '`$COPY`']
      }]
    })

  const env = envOverride({
    'OPENVERSE_TEST_O_AUTH2_APPLICATION_ENTID': idmap,
    'OPENVERSE_TEST_LIVE': 'FALSE',
    'OPENVERSE_TEST_EXPLAIN': 'FALSE',
    'OPENVERSE_APIKEY': '',
  })

  idmap = env['OPENVERSE_TEST_O_AUTH2_APPLICATION_ENTID']

  const live = 'TRUE' === env.OPENVERSE_TEST_LIVE

  const transport = createLiveTransport()
  if (live) {
    const rawIds = process.env['OPENVERSE_TEST_O_AUTH2_APPLICATION_ENTID']
    idmap = rawIds && rawIds.trim() ? JSON.parse(rawIds) : {}
    if (!idmap || Array.isArray(idmap) || typeof idmap !== 'object') {
      throw new Error('Live ENTID must be a JSON object')
    }
    client = new OpenverseSDK(merge([
      // FIRST, so the generated fields below win: sdk-test-control.json's
      // test.client.options adds to the live client, it does not redirect it.
      liveClientOptions(),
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
    ]))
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
  }

  return setup
}
  
