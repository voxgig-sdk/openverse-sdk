<?php
declare(strict_types=1);

// Image entity test

require_once __DIR__ . '/../openverse_sdk.php';
require_once __DIR__ . '/Runner.php';

use PHPUnit\Framework\TestCase;
use Voxgig\Struct\Struct as Vs;

class ImageEntityTestFailHook extends OpenverseBaseFeature
{
    public int $unexpected = 0;

    public function __construct()
    {
        parent::__construct();
        $this->name = 'failhook';
    }

    public function init(OpenverseContext $ctx, array $options): void
    {
    }

    public function PreSpec(OpenverseContext $ctx): void
    {
        throw new \RuntimeException('image hook failed');
    }

    public function PreUnexpected(OpenverseContext $ctx): void
    {
        $this->unexpected++;
    }
}

class ImageEntityTest extends TestCase
{
    // main.kit.test.live.strict is true (the default is true): a live
    // request that fails, or a live test missing an input it needs,
    // fails the test.
    // An account with no record for a test to read skips it either way.
    private const LIVE_STRICT = true;

    public function test_create_instance(): void
    {
        $testsdk = OpenverseSDK::test(null, null);
        $ent = $testsdk->Image(null);
        $this->assertNotNull($ent);
    }

    // Feature #4: the entity stream(action, ...) method runs the op pipeline
    // and yields result items. With the streaming feature active it yields the
    // feature's incremental output; otherwise it falls back to the materialised
    // list so stream always yields.
    public function test_stream(): void
    {
        $seed = [
            "entity" => [
                "image" => [
                    "s1" => ["id" => "s1"],
                    "s2" => ["id" => "s2"],
                    "s3" => ["id" => "s3"],
                ],
            ],
        ];

        // Fallback: streaming inactive -> yields the materialised list items.
        $base = OpenverseSDK::test($seed, null);
        $seen = iterator_to_array($base->Image(null)->stream("list", null, null), false);
        $this->assertCount(3, $seen);

        // Inbound: streaming active -> yields each item from the feature.
        $cfg = OpenverseConfig::shared_config();
        if (isset($cfg["feature"]) && is_array($cfg["feature"]) && isset($cfg["feature"]["streaming"])) {
            $sdk = OpenverseSDK::test($seed, ["feature" => ["streaming" => ["active" => true]]]);
            $got = [];
            foreach ($sdk->Image(null)->stream("list", null, null) as $item) {
                if (is_array($item) && array_is_list($item)) {
                    foreach ($item as $sub) {
                        $got[] = $sub;
                    }
                } else {
                    $got[] = $item;
                }
            }
            $this->assertCount(3, $got);
        }
    }

    public function test_stream_error(): void
    {
        $offline = ["net" => ["offline" => true]];
        $streamerr = null;
        try {
            iterator_to_array(OpenverseSDK::test($offline, null)->Image(null)
                ->stream("list", null, null), false);
        } catch (\Throwable $e) {
            $streamerr = $e;
        }
        $this->assertNotNull($streamerr, 'the stream should raise the transport failure');
        $this->assertStringContainsString('offline', $streamerr->getMessage());

        iterator_to_array(OpenverseSDK::test($offline, null)->Image(null)
            ->stream("list", null, ["ctrl" => ["throw" => false]]), false);

        $cfg = OpenverseConfig::shared_config();
        if (isset($cfg["feature"]["rbac"])) {
            $denied = OpenverseSDK::test(null, ["feature" => ["rbac" => ["active" => true, "deny" => true]]]);
            $denyerr = null;
            try {
                iterator_to_array($denied->Image(null)->stream("list", null, null), false);
            } catch (\Throwable $e) {
                $denyerr = $e;
            }
            $this->assertSame('rbac_denied', $denyerr->sdk_code ?? null);
        }
    }

    public function test_stream_ctrl(): void
    {
        $ctrl = ["explain" => []];
        iterator_to_array(OpenverseSDK::test(null, null)->Image(null)
            ->stream("list", null, ["ctrl" => $ctrl]), false);
        $this->assertSame(["explain"], array_keys($ctrl));
    }

    public function test_unexpected(): void
    {
        $hook = new ImageEntityTestFailHook();
        $client = new OpenverseSDK(["feature" => ["test" => ["active" => true]], "extend" => [$hook]]);

        $err = null;
        try {
            $client->Image(null)->list(null, null);
        } catch (\Throwable $e) {
            $err = $e;
        }
        $this->assertNotNull($err, 'the throwing hook should fail the operation');
        $this->assertStringContainsString('hook failed', $err->getMessage());
        $this->assertGreaterThan(0, $hook->unexpected, 'PreUnexpected did not fire');

        $fired = $hook->unexpected;
        $this->assertNull($client->Image(null)->list(null, ["throw" => false]));
        $this->assertGreaterThan($fired, $hook->unexpected, 'PreUnexpected did not fire');
    }

    public function test_cost_commits_a_throwing_transport(): void
    {
        $cfg = OpenverseConfig::shared_config();
        if (!isset($cfg["feature"]["cost"])) {
            $this->markTestSkipped('feature not present in this SDK: cost');
        }
        $client = new OpenverseSDK([
            "test" => ["active" => true],
            "feature" => ["cost" => ["active" => true, "unit" => 1]],
            "utility" => ["fetcher" => function ($ctx, $url, $fetchdef) {
                throw new \RuntimeException('image transport failed');
            }],
        ]);

        $err = null;
        try {
            $client->Image(null)->list(null, null);
        } catch (\Throwable $e) {
            $err = $e;
        }
        $this->assertInstanceOf(OpenverseError::class, $err);
        $this->assertStringContainsString('transport failed', $err->getMessage());

        $client->Image(null)->list(null, ["throw" => false]);
        $this->assertSame(2, $client->_cost["total"]["calls"]);
        $this->assertSame(2, $client->_cost["total"]["attempts"]);
    }

    public function test_validate(): void
    {
        $cfg = OpenverseConfig::shared_config();
        if (!isset($cfg["feature"]["validate"])) {
            $this->markTestSkipped('feature not present in this SDK: validate');
        }
        $client = OpenverseSDK::test(null, ["feature" => ["validate" => ["active" => true]]]);
        $err = null;
        try {
            $client->Image(null)->list(["aspect_ratio" => 1], null);
        } catch (\Throwable $e) {
            $err = $e;
        }
        $this->assertSame('validate_failed', $err->sdk_code ?? null);
    }

    public function test_basic_flow(): void
    {
        $setup = image_basic_setup(null);
        // Per-op sdk-test-control.json skip.
        $_live = !empty($setup["live"]);
        foreach (["create", "list", "load"] as $_op) {
            [$_shouldSkip, $_reason] = Runner::is_control_skipped("entityOp", "image." . $_op, $_live ? "live" : "unit");
            if ($_shouldSkip) {
                $this->markTestSkipped($_reason ?? "skipped via sdk-test-control.json");
                return;
            }
        }
        if (!empty($setup["live"]) && getenv('VOXGIG_GETONLY_GUARD') === "TRUE") {
            fwrite(STDOUT, 'LIVE STEP {"id":"image.create.0","state":"excluded","attempted":false,"reason":"GET-only live run: needs POST /v1/images/{identifier}/report/"}' . "\n");
        $client = $setup["client"];
        if (!empty($setup["live"])) {
            $_liveId = empty($setup["synthetic_only"]) ? ($setup["idmap"]["image01"] ?? null) : null;
            $_liveId = $_liveId ?? 'df2b0e6a-6543-4530-9982-5635b3a9f7da';
            Runner::live_pace();
            Runner::live_existing($setup, self::LIVE_STRICT, "image",
                fn() => $client->Image(null)->list([], null), "id", $_liveId);
        }

        // Bootstrap entity data from existing test data.
        $image_ref01_data_raw = Vs::items(Helpers::to_map(
            Vs::getpath($setup["data"], "existing.image")));
        $image_ref01_data = null;
        if (count($image_ref01_data_raw) > 0) {
            $image_ref01_data = Helpers::to_map($image_ref01_data_raw[0][1]);
        }

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // LIST
        $image_ref01_ent = $client->Image(null);
        $image_ref01_match = [];

        $image_ref01_list_result = $image_ref01_ent->list($image_ref01_match, null);
        $this->assertIsArray($image_ref01_list_result);

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // LOAD
        $image_ref01_match_dt0 = [
            "id" => $image_ref01_data["id"],
        ];
        $image_ref01_data_dt0_loaded = $image_ref01_ent->load($image_ref01_match_dt0, null);
        $image_ref01_data_dt0_load_result = Helpers::to_map(is_object($image_ref01_data_dt0_loaded) && method_exists($image_ref01_data_dt0_loaded, 'data_get') ? $image_ref01_data_dt0_loaded->data_get() : $image_ref01_data_dt0_loaded);
        $this->assertNotNull($image_ref01_data_dt0_load_result);
        $this->assertTrue(Runner::live_same_id($image_ref01_data_dt0_load_result["id"] ?? null, $image_ref01_data["id"]));

            return;
        }

        if (!empty($setup["live"])) {
            foreach (["identifier01"] as $_liveKey) {
                if (!empty($setup["synthetic_only"]) || null === ($setup["idmap"][$_liveKey] ?? null)) {
                    Runner::live_miss(self::LIVE_STRICT, "Live entity test blocked: needs " . $_liveKey . " via OPENVERSE_TEST_IMAGE_ENTID");
                }
            }
        }
        $client = $setup["client"];

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // CREATE
        $image_ref01_ent = $client->Image(null);
        $image_ref01_data = Helpers::to_map(Vs::getprop(
            Vs::getpath($setup["data"], "new.image"), "image_ref01"));
        $image_ref01_data["identifier"] = $setup["idmap"]["identifier01"];

        $image_ref01_data_result = $image_ref01_ent->create($image_ref01_data, null);
        $image_ref01_data = Helpers::to_map(is_object($image_ref01_data_result) && method_exists($image_ref01_data_result, 'data_get') ? $image_ref01_data_result->data_get() : $image_ref01_data_result);
        $this->assertNotNull($image_ref01_data);
        $this->assertNotNull($image_ref01_data["id"]);

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // LIST
        $image_ref01_match = [];

        $image_ref01_list_result = $image_ref01_ent->list($image_ref01_match, null);
        $this->assertIsArray($image_ref01_list_result);

        $found_item = sdk_select(
            Runner::entity_list_to_data($image_ref01_list_result),
            ["id" => $image_ref01_data["id"]]);
        $this->assertNotEmpty($found_item);

        if (!empty($setup["live"])) {
            Runner::live_pace();
        }
        // LOAD
        $image_ref01_match_dt0 = [
            "id" => $image_ref01_data["id"],
        ];
        $image_ref01_data_dt0_loaded = $image_ref01_ent->load($image_ref01_match_dt0, null);
        $image_ref01_data_dt0_load_result = Helpers::to_map(is_object($image_ref01_data_dt0_loaded) && method_exists($image_ref01_data_dt0_loaded, 'data_get') ? $image_ref01_data_dt0_loaded->data_get() : $image_ref01_data_dt0_loaded);
        $this->assertNotNull($image_ref01_data_dt0_load_result);
        $this->assertTrue(Runner::live_same_id($image_ref01_data_dt0_load_result["id"] ?? null, $image_ref01_data["id"]));

    }
}

function image_basic_setup($extra)
{
    Runner::load_env_local();

    $entity_data_file = __DIR__ . '/../../.sdk/test/entity/image/ImageTestData.json';
    $entity_data_source = file_get_contents($entity_data_file);
    $entity_data = json_decode($entity_data_source, true);

    $options = [];
    $options["entity"] = $entity_data["existing"];

    $client = OpenverseSDK::test($options, $extra);

    // Generate idmap.
    $idmap = [];
    foreach (["image01", "image02", "image03", "identifier01"] as $k) {
        $idmap[$k] = strtoupper($k);
    }

    // Whether *_ENTID supplied the idmap, read before env_override consumes
    // it: without it, the ids a live flow binds are the fixture's synthetic ones.
    $entid_env_raw = getenv("OPENVERSE_TEST_IMAGE_ENTID");
    $idmap_overridden = $entid_env_raw !== false && str_starts_with(trim($entid_env_raw), "{");

    $env = Runner::env_override([
        "OPENVERSE_TEST_IMAGE_ENTID" => $idmap,
        "OPENVERSE_TEST_LIVE" => "FALSE",
        "OPENVERSE_TEST_EXPLAIN" => "FALSE",
        "OPENVERSE_APIKEY" => "",
    ]);

    $idmap_resolved = Helpers::to_map(
        $env["OPENVERSE_TEST_IMAGE_ENTID"]);
    if ($idmap_resolved === null) {
        $idmap_resolved = Helpers::to_map($idmap);
    }

    if ($env["OPENVERSE_TEST_LIVE"] === "TRUE") {
        $merged_opts = Vs::merge([
            // FIRST, so the generated fields below win: sdk-test-control.json's
            // test.client.options adds to the live client, it does not redirect it.
            Runner::live_client_options(),
            [
                "apikey" => $env["OPENVERSE_APIKEY"],
            ],
            // ismap, not a plain "?? []" default: an empty PHP array is a
            // LIST, and a non-map later entry REPLACES the accumulated map in
            // merge - so the no-extras call discarded live_client_options()
            // and the apikey/server map above it.
            Vs::ismap($extra) ? $extra : new \stdClass(),
        ]);
        // "?? []" because merge legitimately answers with a stdClass when every
        // contributing entry is an EMPTY map - an SDK with no apikey and no
        // server variables generates an empty middle entry, so that is the
        // common case, not the edge one. to_map returns null for a non-array by
        // design, and the constructor takes a non-nullable array, so without the
        // fallback every such SDK died on "must be of type array, null given"
        // the moment live mode was switched on. Offline mode never reaches this
        // branch, which is why the offline suite stayed green.
        $client = new OpenverseSDK(Helpers::to_map($merged_opts) ?? []);
    }

    $live = $env["OPENVERSE_TEST_LIVE"] === "TRUE";
    return [
        "client" => $client,
        "data" => $entity_data,
        "idmap" => $idmap_resolved,
        "env" => $env,
        "explain" => $env["OPENVERSE_TEST_EXPLAIN"] === "TRUE",
        "live" => $live,
        "synthetic_only" => $live && !$idmap_overridden,
        "now" => (int)(microtime(true) * 1000),
    ];
}
