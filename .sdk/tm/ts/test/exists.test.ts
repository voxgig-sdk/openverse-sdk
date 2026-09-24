
import { test, describe } from 'node:test'
import { equal } from 'node:assert'


import { OpenverseSDK } from '..'


describe('exists', async () => {

  test('test-mode', () => {
    const testsdk = OpenverseSDK.test()
    equal(testsdk instanceof OpenverseSDK, true,
      'OpenverseSDK.test() must return a client synchronously')
  })

})
