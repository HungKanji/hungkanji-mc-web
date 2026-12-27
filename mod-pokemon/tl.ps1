# =====================================================================
# BO CAI TU DONG 1-CLICK MOD POKEMON COBBLEMON 3D 1.21.1 CHO TLAUNCHER
# Server HungKan (Port 25567) - Viet Hoa 100% + X3 FPS Laptop Yeu
# =====================================================================
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8

Write-Host ""
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host "  ⚡ CAI DAT 1-CLICK MOD POKEMON COBBLEMON 3D (1.21.1) CHO TLAUNCHER ⚡" -ForegroundColor Cyan
Write-Host "  • 43 Mod Pokemon + Mega + Gym + Den Huyen Thoai + Raid + X3 FPS" -ForegroundColor White
Write-Host "  • Tu cai Fabric 1.21.1 + Viet Hoa 100% + San IP 26.232.81.138:25567" -ForegroundColor Green
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host ""

# 1. Auto-detect TLauncher game directory
$mcDir = Join-Path $env:APPDATA ".minecraft"
$tlPropsPath = Join-Path $env:APPDATA ".tlauncher\tlauncher-2.0.properties"
if (Test-Path $tlPropsPath) {
    try {
        $tlLines = Get-Content -LiteralPath $tlPropsPath -Encoding UTF8 -ErrorAction SilentlyContinue
        foreach ($ln in $tlLines) {
            if ($ln -match '^minecraft\.gamedir=(.+)$') {
                $cand = $Matches[1].Trim().Replace('\:', ':').Replace('\\', '\')
                if ($cand -and (Test-Path (Split-Path $cand -Parent))) {
                    $mcDir = $cand
                }
            }
        }
    } catch {}
}

New-Item -ItemType Directory -Force -Path $mcDir | Out-Null
Write-Host "[1/6] Thu muc TLauncher: $mcDir" -ForegroundColor Cyan

# Also detect any existing TL Mods 1.21.1 isolated modpack folders if user created one
$targetDirs = @($mcDir)
$verRoot = Join-Path $mcDir "versions"
if (Test-Path $verRoot) {
    Get-ChildItem -LiteralPath $verRoot -Directory -ErrorAction SilentlyContinue | ForEach-Object {
        $tlAdd = Join-Path $_.FullName "TLauncherAdditional.json"
        if (Test-Path $tlAdd) {
            $rawAdd = Get-Content -LiteralPath $tlAdd -Raw -ErrorAction SilentlyContinue
            if ($rawAdd -match '1\.21\.1') {
                $targetDirs += $_.FullName
                Write-Host "      -> Phat hien them goi TL Mods 1.21.1: $($_.Name) (se dong bo cung!)" -ForegroundColor Green
            }
        }
    }
}

# 2. Install Fabric Loader 0.20.1 - 1.21.1 profiles + Maven libraries directly into TLauncher
Write-Host "[2/6] Dang cai dat phien ban Fabric 1.21.1 (Pokemon-HungKan-1.21.1)..." -ForegroundColor Cyan
$fabJson = @'
{"id":"fabric-loader-0.20.1-1.21.1","inheritsFrom":"1.21.1","releaseTime":"2026-12-27T03:37:18+0000","time":"2026-12-27T03:37:18+0000","type":"release","mainClass":"net.fabricmc.loader.impl.launch.knot.KnotClient","arguments":{"game":[],"jvm":["-XX:+UnlockDiagnosticVMOptions","-XX:-UseBASE64Intrinsics","-DFabricMcEmu= net.minecraft.client.main.Main "]},"libraries":[{"name":"org.ow2.asm:asm:9.10.1","url":"https://maven.fabricmc.net/","md5":"9cb72080438acf27f2607002e1444a7b","sha1":"ada2141c0cc52ee8f5c48cd5fa4ce0e794f22236","sha256":"ed825d10ab1399c8c0cb669e688cf0c8c82629b4c8399b58352b68e92ca10fcb","sha512":"8db6efa37d4d569bf2b95d90931b8064f87ed928d20bbf8d8e7fa6182e9a11d32e6a2cc034a3d173a38ee70ce2ea9f20f52f9d8730d9401d2bc6060674c18928","size":126151},{"name":"org.ow2.asm:asm-analysis:9.10.1","url":"https://maven.fabricmc.net/","md5":"6dd9011ec87f65e4b2e14e938c4118e4","sha1":"8d49f14d51f632cb1d87c88d1ceaf50db0d8af1b","sha256":"dede75a21306b65974ecd8f87114ff6970f09fb794157a4ca09ab25c888c2bfc","sha512":"0542a90be38f81e39ef43a9253630a2d59f82c17c24492f005c67619561308afbbd23bf8504d3e83b1d4cebe5746126da76037473ddac3071b028c2ae279296b","size":35140},{"name":"org.ow2.asm:asm-commons:9.10.1","url":"https://maven.fabricmc.net/","md5":"8eee0b1bdd046baf472eb83dd5e6bb44","sha1":"4229e4c55fd8e01c23f9fe9884075cc628aacc50","sha256":"6d0abefb7cbf972ea16edb37ec14835372505063a45f976ab7ea889ed9497895","sha512":"8540a8f9a63b22bae54fc501f2da405c2c1c45fa13921a1193629cfbfbb716473f8a19984559af7b0b1ea3814d439ec445ea1cfeb159bf922bb7e60a40acf823","size":74840},{"name":"org.ow2.asm:asm-tree:9.10.1","url":"https://maven.fabricmc.net/","md5":"62541e1dc62331408ef31317555bf4fa","sha1":"e244332a17564c1d1572449399a842de35881be2","sha256":"3dfb0d5b6a106cd40b5b250e39935fbf2f927f4477546a5369a3ac609cf0506b","sha512":"2ffe5bbfac53bbacc1e4e474628b4247fb1c5f592017f393a327b3f2d2a72a338263f2f6549a42cea57a42f676b967153a10a22aae46affed83608f74daf3768","size":51958},{"name":"org.ow2.asm:asm-util:9.10.1","url":"https://maven.fabricmc.net/","md5":"d0892ecb209867805e7d2418e5dc6c42","sha1":"7bb9d450e8d4cbf9f9e04096c44bbfe7fba80b15","sha256":"1bb99d091fba2597dc6d51193e9bbcf0d8447e7ed96bd8f0198b18152f09655c","sha512":"7330ded981ddeb01b302cba12d56b419207b6b02ebfaf814cbbc3d2d2d1055e055294ce108ac9e4de9e1d0f3c4e0064f133e87e8085922241c1a2e5fa1fedd2c","size":95628},{"name":"net.fabricmc:sponge-mixin:0.17.5+mixin.0.8.7","url":"https://maven.fabricmc.net/","md5":"5fd69fb11801c52d88a854ffe05eb839","sha1":"0cef8519a91129d0c21fa03bb9378f0e8ca810e5","sha256":"03f0065023bfc3045d71bfb99872451d9ad5a0800a5a0dac34ab8c7d5c134f5d","sha512":"5622080f7594eaaae6ca0eed5096ae341835f7ab357a103c3bbd87843684a8c0b9abaa29227104c0d45245a911c25752f8ab349ca5cd5b641e98d58dabc11a3b","size":1551593},{"name":"net.fabricmc:intermediary:1.21.1","url":"https://maven.fabricmc.net/"},{"name":"net.fabricmc:fabric-loader:0.20.1","url":"https://maven.fabricmc.net/"}]}
'@
$customJson = @'
{"id":"Pokemon-HungKan-1.21.1","inheritsFrom":"1.21.1","releaseTime":"2026-12-27T03:37:18+0000","time":"2026-12-27T03:37:18+0000","type":"release","mainClass":"net.fabricmc.loader.impl.launch.knot.KnotClient","arguments":{"game":[],"jvm":["-XX:+UnlockDiagnosticVMOptions","-XX:-UseBASE64Intrinsics","-DFabricMcEmu= net.minecraft.client.main.Main "]},"libraries":[{"name":"org.ow2.asm:asm:9.10.1","url":"https://maven.fabricmc.net/","md5":"9cb72080438acf27f2607002e1444a7b","sha1":"ada2141c0cc52ee8f5c48cd5fa4ce0e794f22236","sha256":"ed825d10ab1399c8c0cb669e688cf0c8c82629b4c8399b58352b68e92ca10fcb","sha512":"8db6efa37d4d569bf2b95d90931b8064f87ed928d20bbf8d8e7fa6182e9a11d32e6a2cc034a3d173a38ee70ce2ea9f20f52f9d8730d9401d2bc6060674c18928","size":126151},{"name":"org.ow2.asm:asm-analysis:9.10.1","url":"https://maven.fabricmc.net/","md5":"6dd9011ec87f65e4b2e14e938c4118e4","sha1":"8d49f14d51f632cb1d87c88d1ceaf50db0d8af1b","sha256":"dede75a21306b65974ecd8f87114ff6970f09fb794157a4ca09ab25c888c2bfc","sha512":"0542a90be38f81e39ef43a9253630a2d59f82c17c24492f005c67619561308afbbd23bf8504d3e83b1d4cebe5746126da76037473ddac3071b028c2ae279296b","size":35140},{"name":"org.ow2.asm:asm-commons:9.10.1","url":"https://maven.fabricmc.net/","md5":"8eee0b1bdd046baf472eb83dd5e6bb44","sha1":"4229e4c55fd8e01c23f9fe9884075cc628aacc50","sha256":"6d0abefb7cbf972ea16edb37ec14835372505063a45f976ab7ea889ed9497895","sha512":"8540a8f9a63b22bae54fc501f2da405c2c1c45fa13921a1193629cfbfbb716473f8a19984559af7b0b1ea3814d439ec445ea1cfeb159bf922bb7e60a40acf823","size":74840},{"name":"org.ow2.asm:asm-tree:9.10.1","url":"https://maven.fabricmc.net/","md5":"62541e1dc62331408ef31317555bf4fa","sha1":"e244332a17564c1d1572449399a842de35881be2","sha256":"3dfb0d5b6a106cd40b5b250e39935fbf2f927f4477546a5369a3ac609cf0506b","sha512":"2ffe5bbfac53bbacc1e4e474628b4247fb1c5f592017f393a327b3f2d2a72a338263f2f6549a42cea57a42f676b967153a10a22aae46affed83608f74daf3768","size":51958},{"name":"org.ow2.asm:asm-util:9.10.1","url":"https://maven.fabricmc.net/","md5":"d0892ecb209867805e7d2418e5dc6c42","sha1":"7bb9d450e8d4cbf9f9e04096c44bbfe7fba80b15","sha256":"1bb99d091fba2597dc6d51193e9bbcf0d8447e7ed96bd8f0198b18152f09655c","sha512":"7330ded981ddeb01b302cba12d56b419207b6b02ebfaf814cbbc3d2d2d1055e055294ce108ac9e4de9e1d0f3c4e0064f133e87e8085922241c1a2e5fa1fedd2c","size":95628},{"name":"net.fabricmc:sponge-mixin:0.17.5+mixin.0.8.7","url":"https://maven.fabricmc.net/","md5":"5fd69fb11801c52d88a854ffe05eb839","sha1":"0cef8519a91129d0c21fa03bb9378f0e8ca810e5","sha256":"03f0065023bfc3045d71bfb99872451d9ad5a0800a5a0dac34ab8c7d5c134f5d","sha512":"5622080f7594eaaae6ca0eed5096ae341835f7ab357a103c3bbd87843684a8c0b9abaa29227104c0d45245a911c25752f8ab349ca5cd5b641e98d58dabc11a3b","size":1551593},{"name":"net.fabricmc:intermediary:1.21.1","url":"https://maven.fabricmc.net/"},{"name":"net.fabricmc:fabric-loader:0.20.1","url":"https://maven.fabricmc.net/"}]}
'@
$fabLibs = @'
[{"rel":"org/ow2/asm/asm/9.10.1/asm-9.10.1.jar","url":"https://maven.fabricmc.net/org/ow2/asm/asm/9.10.1/asm-9.10.1.jar"},{"rel":"org/ow2/asm/asm-analysis/9.10.1/asm-analysis-9.10.1.jar","url":"https://maven.fabricmc.net/org/ow2/asm/asm-analysis/9.10.1/asm-analysis-9.10.1.jar"},{"rel":"org/ow2/asm/asm-commons/9.10.1/asm-commons-9.10.1.jar","url":"https://maven.fabricmc.net/org/ow2/asm/asm-commons/9.10.1/asm-commons-9.10.1.jar"},{"rel":"org/ow2/asm/asm-tree/9.10.1/asm-tree-9.10.1.jar","url":"https://maven.fabricmc.net/org/ow2/asm/asm-tree/9.10.1/asm-tree-9.10.1.jar"},{"rel":"org/ow2/asm/asm-util/9.10.1/asm-util-9.10.1.jar","url":"https://maven.fabricmc.net/org/ow2/asm/asm-util/9.10.1/asm-util-9.10.1.jar"},{"rel":"net/fabricmc/sponge-mixin/0.17.5+mixin.0.8.7/sponge-mixin-0.17.5+mixin.0.8.7.jar","url":"https://maven.fabricmc.net/net/fabricmc/sponge-mixin/0.17.5+mixin.0.8.7/sponge-mixin-0.17.5+mixin.0.8.7.jar"},{"rel":"net/fabricmc/intermediary/1.21.1/intermediary-1.21.1.jar","url":"https://maven.fabricmc.net/net/fabricmc/intermediary/1.21.1/intermediary-1.21.1.jar"},{"rel":"net/fabricmc/fabric-loader/0.20.1/fabric-loader-0.20.1.jar","url":"https://maven.fabricmc.net/net/fabricmc/fabric-loader/0.20.1/fabric-loader-0.20.1.jar"}]
'@ | ConvertFrom-Json

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$v1Dir = Join-Path $mcDir "versions\Pokemon-HungKan-1.21.1"
$v2Dir = Join-Path $mcDir "versions\fabric-loader-0.20.1-1.21.1"
New-Item -ItemType Directory -Force -Path $v1Dir, $v2Dir | Out-Null
[System.IO.File]::WriteAllText((Join-Path $v1Dir "Pokemon-HungKan-1.21.1.json"), $customJson, $utf8NoBom)
[System.IO.File]::WriteAllText((Join-Path $v2Dir "fabric-loader-0.20.1-1.21.1.json"), $fabJson, $utf8NoBom)

$wc = New-Object System.Net.WebClient
$wc.Headers.Add("User-Agent", "HungKanPokemonInstaller/1.0")
foreach ($lib in $fabLibs) {
    $libDest = Join-Path $mcDir ("libraries\" + ($lib.rel -replace '/', '\'))
    if (-not (Test-Path $libDest)) {
        New-Item -ItemType Directory -Force -Path (Split-Path $libDest -Parent) | Out-Null
        $wc.DownloadFile($lib.url, $libDest)
    }
}
Write-Host "      -> Da tao san phien ban 'Pokemon-HungKan-1.21.1' trong TLauncher!" -ForegroundColor Green

# 3. Safely back up any old conflicting mods (e.g., Forge 1.20.1 Tu Tien mods)
$modsList = @'
[{"name":"accessories-fabric-1.1.0-beta.54+1.21.1.jar","url":"https://cdn.modrinth.com/data/jtmvUHXj/versions/YZ9RWTNl/accessories-fabric-1.1.0-beta.54%2B1.21.1.jar","sha1":"e1165f3d5b31d4296f932ec1bc428f2a832c5def","size":1103673},{"name":"architectury-13.0.12-fabric.jar","url":"https://cdn.modrinth.com/data/lhGA9TYQ/versions/WklfM1A0/architectury-13.0.12-fabric.jar","sha1":"40207f77dcce4b19e64d2ad8ec53ecdf53147278","size":600949},{"name":"asymmetricbattles-fabric-1.5.8+1.21.1.jar","url":"https://cdn.modrinth.com/data/sI88vVWl/versions/Nv17Awzr/asymmetricbattles-fabric-1.5.8%2B1.21.1.jar","sha1":"76f1bcd76d19a17e38c7e4c799337a9814e5b1d3","size":1416128},{"name":"athena-fabric-1.21.1-4.0.6.jar","url":"https://cdn.modrinth.com/data/b1ZV3DIJ/versions/JfyYsWKP/athena-fabric-1.21.1-4.0.6.jar","sha1":"92534d85cad33ab1fee598068443c685f4bb06e0","size":88425},{"name":"balm-fabric-1.21.1-21.0.68.jar","url":"https://cdn.modrinth.com/data/MBAkmtvl/versions/miz9Tmdt/balm-fabric-1.21.1-21.0.68.jar","sha1":"a30164cf0428448970a5c8e816a9a078e49fddd9","size":808195},{"name":"cardinal-components-api-6.1.3.jar","url":"https://cdn.modrinth.com/data/K01OU20C/versions/nLsCe2VD/cardinal-components-api-6.1.3.jar","sha1":"e762f5205c0fd0f9bed1c04432bf9b51ec832882","size":229645},{"name":"catchrate-display-fabric-2.12.11.jar","url":"https://cdn.modrinth.com/data/vADO40xp/versions/kwuGXtUq/catchrate-display-fabric-2.12.11.jar","sha1":"677948cab28561c85f6968813d5c09b2c9b1c88b","size":317366},{"name":"chipped-fabric-1.21.1-4.0.2.jar","url":"https://cdn.modrinth.com/data/BAscRYKm/versions/6h2mVZcb/chipped-fabric-1.21.1-4.0.2.jar","sha1":"add18f65d7b131e05313cd98069cb71adac3483c","size":15016830},{"name":"cloth-config-15.0.166-fabric.jar","url":"https://cdn.modrinth.com/data/9s6osm5g/versions/cJ3qekXn/cloth-config-15.0.166-fabric.jar","sha1":"7953cdac56f2849b7232c68e8bebb9168c8e312f","size":1157952},{"name":"CobbleDollars-fabric-2.0.0+Beta-6.1+1.21.1.jar","url":"https://cdn.modrinth.com/data/s7N7AsqL/versions/NQdxKsW7/CobbleDollars-fabric-2.0.0%2BBeta-6.1%2B1.21.1.jar","sha1":"a3f33a9d51be927c47fe72e12de6789e8bab98f2","size":500815},{"name":"Cobblemon-fabric-1.8.4+1.21.1.jar","url":"https://cdn.modrinth.com/data/MdwFAVRL/versions/PdOzYHKU/Cobblemon-fabric-1.8.4%2B1.21.1.jar","sha1":"587973321ae6d0762b38a2e19632f5cfdce7c2df","size":139966403},{"name":"cobblemon-additions-5.0.0-RC4.jar","url":"https://cdn.modrinth.com/data/W2pr9jyL/versions/AgwIqfiD/cobblemon-additions-5.0.0-RC4.jar","sha1":"3de793d998985b52ae2b27ee733eba4f8c405c7a","size":7762401},{"name":"capturexp-fabric-1.8.4-1.3.0.jar","url":"https://cdn.modrinth.com/data/LBl4Qguc/versions/Sc6S9mBv/capturexp-fabric-1.8.4-1.3.0.jar","sha1":"43807c04a258f2ffebe1e155c47b17af4155d691","size":23382},{"name":"fightorflight-fabric-0.12.0.jar","url":"https://cdn.modrinth.com/data/cTdIg5HZ/versions/US2tkBJw/fightorflight-fabric-0.12.0.jar","sha1":"a7c43605f9a9b2303b836224d17017035c842b3a","size":1625099},{"name":"mega_showdown-fabric-1.4+1.8.4+1.21.1-release.jar","url":"https://cdn.modrinth.com/data/SszvX85I/versions/ZyP6pGGc/mega_showdown-fabric-1.4%2B1.8.4%2B1.21.1-release.jar","sha1":"2ee181051c1a7ac5bbb8d9ffabdf283631669d01","size":20276173},{"name":"cobblenav-fabric-2.5.1.jar","url":"https://cdn.modrinth.com/data/bI8Nt3uA/versions/Ow5L2W9n/cobblenav-fabric-2.5.1.jar","sha1":"e7a0db6ca6274f1b75a3604a6611a65a55b15775","size":1286687},{"name":"spawnnotification-fabric-1.8.4-2.3.0.jar","url":"https://cdn.modrinth.com/data/LPuJjiQz/versions/nHih61VP/spawnnotification-fabric-1.8.4-2.3.0.jar","sha1":"5ced076664b654e4d3676ea1d29a6d6fa7b0bea5","size":249530},{"name":"timcore-fabric-1.8.4-1.38.1.jar","url":"https://cdn.modrinth.com/data/lVP9aUaY/versions/S7h2evzC/timcore-fabric-1.8.4-1.38.1.jar","sha1":"316873808f0e04a6fb8373fe12d902a967f977aa","size":345303},{"name":"cobblemonraiddens-fabric-0.14.11+1.21.1.jar","url":"https://cdn.modrinth.com/data/GebWh45l/versions/u13EdYV8/cobblemonraiddens-fabric-0.14.11%2B1.21.1.jar","sha1":"652d708dcb9efa0b08a6b4cafe691aaefd095248","size":3145427},{"name":"entityculling-fabric-1.12.3-mc1.21.1.jar","url":"https://cdn.modrinth.com/data/NNAgCjsB/versions/THpz6wLh/entityculling-fabric-1.12.3-mc1.21.1.jar","sha1":"f4e1efe2c9423c83b9caa61b19f82634a8d18528","size":1536680},{"name":"fabric-api-0.116.19+1.21.1.jar","url":"https://cdn.modrinth.com/data/P7dR8mSH/versions/xAFIszFy/fabric-api-0.116.19%2B1.21.1.jar","sha1":"4f99f687dd94ef664b6c43f7ad038f1cf861e8cf","size":2453994},{"name":"fabric-language-kotlin-1.14.4+kotlin.2.5.0.jar","url":"https://cdn.modrinth.com/data/Ha28R6CL/versions/5gm6MHc3/fabric-language-kotlin-1.14.4%2Bkotlin.2.5.0.jar","sha1":"0f6486d270a42d8004139b593fee2367756a3b2b","size":8344584},{"name":"ferritecore-7.0.3-fabric.jar","url":"https://cdn.modrinth.com/data/uXXizFIs/versions/sOzRw3CG/ferritecore-7.0.3-fabric.jar","sha1":"a8a6a34fcda177da2828cedef44e0e538cf78aad","size":123450},{"name":"ForgeConfigAPIPort-v21.1.6-1.21.1-Fabric.jar","url":"https://cdn.modrinth.com/data/ohNO6lps/versions/N5qzq0XV/ForgeConfigAPIPort-v21.1.6-1.21.1-Fabric.jar","sha1":"18bf1f21cd2db6dcd4e42db85eae54e2a49a48ee","size":633065},{"name":"geckolib-fabric-1.21.1-4.9.6.jar","url":"https://cdn.modrinth.com/data/8BmcQJ2H/versions/RqHzSFlo/geckolib-fabric-1.21.1-4.9.6.jar","sha1":"8cad3c9fb8a9005fc9ce8f7f115f4186fac01c7a","size":669054},{"name":"ImmediatelyFast-Fabric-1.6.15+1.21.1.jar","url":"https://cdn.modrinth.com/data/5ZwdcRci/versions/aLnBqxFW/ImmediatelyFast-Fabric-1.6.15%2B1.21.1.jar","sha1":"5067bdff1d5cc6d2dd89986f98bd8bd7ae62fb98","size":342235},{"name":"Jade-1.21.1-Fabric-15.11.1.jar","url":"https://cdn.modrinth.com/data/nvQzSEkH/versions/UyQM9mfd/Jade-1.21.1-Fabric-15.11.1.jar","sha1":"6daea7dfb666e7579bbd8c00380d6b1226c2ee39","size":754374},{"name":"jei-1.21.1-fabric-19.76.1.484.jar","url":"https://cdn.modrinth.com/data/u6dRKJwZ/versions/VCxABAyw/jei-1.21.1-fabric-19.76.1.484.jar","sha1":"657edddc98fa3e387426548d0079aec60a803dbf","size":7141160},{"name":"legendarymonuments-fabric-1.21.1-8.2-Keep-Fighting.jar","url":"https://cdn.modrinth.com/data/m6RyHSbV/versions/dcZ53MPy/legendarymonuments-fabric-1.21.1-8.2-Keep-Fighting.jar","sha1":"e3bd0302cd39161c4f963025142eefaba94d0565","size":16931202},{"name":"lithium-fabric-0.15.4+mc1.21.1.jar","url":"https://cdn.modrinth.com/data/gvQqBUqZ/versions/N08Z8wog/lithium-fabric-0.15.4%2Bmc1.21.1.jar","sha1":"7d82a004403b7780d4443d8e40361a55cfd0ae63","size":797454},{"name":"lithostitched-1.8.1-fabric-21.1.jar","url":"https://cdn.modrinth.com/data/XaDC71GB/versions/GZFp8lnS/lithostitched-1.8.1-fabric-21.1.jar","sha1":"f295e89ad7f18a2ba20da2deb33efabfbe63ed43","size":1015426},{"name":"mezz_config-1.21.1-fabric-0.7.6.jar","url":"https://cdn.modrinth.com/data/7tEfOcA7/versions/PX8ilsBA/mezz_config-1.21.1-fabric-0.7.6.jar","sha1":"3e07ce752e802e66b4caf052cce88e676573851f","size":395153},{"name":"owo-lib-0.13.0-alpha.15.1+1.21.jar","url":"https://cdn.modrinth.com/data/ccKDOlHs/versions/7B3jQilk/owo-lib-0.13.0-alpha.15.1%2B1.21.jar","sha1":"5554b317bd0313ecb5ff09f4df4c3c3e99c60d8d","size":1966022},{"name":"packetfixer-3.3.1-1.20.5-1.21.X-merged.jar","url":"https://cdn.modrinth.com/data/c7m1mi73/versions/2C41Q8WX/packetfixer-3.3.1-1.20.5-1.21.X-merged.jar","sha1":"a8bb6e25807682e72c23bf4065f3cd5f6373ece3","size":46623},{"name":"rctapi-fabric-1.21.1-0.16.2-beta.jar","url":"https://cdn.modrinth.com/data/CBfM2yw7/versions/DoQNDXAU/rctapi-fabric-1.21.1-0.16.2-beta.jar","sha1":"3514532fea28e2e1160894428302eb1000af8459","size":267864},{"name":"rctmod-fabric-1.21.1-0.19.2-beta.jar","url":"https://cdn.modrinth.com/data/lRwTUnD7/versions/rgfBfnW9/rctmod-fabric-1.21.1-0.19.2-beta.jar","sha1":"dba27885e477a583dffe1a46c83b4df6af96fc4c","size":6807725},{"name":"resourcefullib-fabric-1.21-3.0.12.jar","url":"https://cdn.modrinth.com/data/G1hIVOrD/versions/Hf91FuVF/resourcefullib-fabric-1.21-3.0.12.jar","sha1":"cb67e1302b5116953f45556cc61dbcf40d986ecd","size":485586},{"name":"SimpleTMs-fabric-2.3.3.jar","url":"https://cdn.modrinth.com/data/yFqR0DNc/versions/uWiIETYV/SimpleTMs-fabric-2.3.3.jar","sha1":"3433763bf6e20639213fd31a45da187968e61ffe","size":821382},{"name":"sodium-fabric-0.8.15+mc1.21.1.jar","url":"https://cdn.modrinth.com/data/AANobbMI/versions/P6SEPTir/sodium-fabric-0.8.15%2Bmc1.21.1.jar","sha1":"b3010f80fdc0d2b152bdf8185a614b55a910a455","size":1578370},{"name":"travelersbackpack-fabric-1.21.1-10.1.41.jar","url":"https://cdn.modrinth.com/data/rlloIFEV/versions/BqIKn7m0/travelersbackpack-fabric-1.21.1-10.1.41.jar","sha1":"900079fd2c7fd9537315c099d5c5a8283055a992","size":1590588},{"name":"waystones-fabric-1.21.1-21.1.48.jar","url":"https://cdn.modrinth.com/data/LOpKHB2A/versions/uapItfsF/waystones-fabric-1.21.1-21.1.48.jar","sha1":"4ea6689788d6db2a543fe69a3d68781af2af4e8c","size":1284831},{"name":"xaerominimap-fabric-1.21.1-26.6.0.jar","url":"https://cdn.modrinth.com/data/1bokaNcj/versions/W4dcLcUs/xaerominimap-fabric-1.21.1-26.6.0.jar","sha1":"5fbb03dd3f22c0c3d5466d1366222d7d277a8df3","size":2234556},{"name":"xaeroworldmap-fabric-1.21.1-1.47.0.jar","url":"https://cdn.modrinth.com/data/NcUtCpym/versions/XIR7GzC3/xaeroworldmap-fabric-1.21.1-1.47.0.jar","sha1":"db7ad23fe512dbc13a8286844fd9277c08a7ef5a","size":1456162}]
'@ | ConvertFrom-Json

$validNames = @{}
foreach ($m in $modsList) { $validNames[$m.name.ToLower()] = $true }

$mainModsDir = Join-Path $mcDir "mods"
New-Item -ItemType Directory -Force -Path $mainModsDir | Out-Null
$oldJars = Get-ChildItem -LiteralPath $mainModsDir -Filter "*.jar" -File -ErrorAction SilentlyContinue | Where-Object { -not $validNames.ContainsKey($_.Name.ToLower()) }
if ($oldJars -and $oldJars.Count -gt 0) {
    $stamp = Get-Date -Format "yyyyMMdd_HHmmss"
    $backupDir = Join-Path $mcDir "mods_luu_tru_cu_$stamp"
    New-Item -ItemType Directory -Force -Path $backupDir | Out-Null
    foreach ($oj in $oldJars) {
        Move-Item -LiteralPath $oj.FullName -Destination (Join-Path $backupDir $oj.Name) -Force
    }
    Write-Host "[3/6] Da cat gon $($oldJars.Count) mod cu sang '$backupDir' de khong xung dot!" -ForegroundColor Yellow
} else {
    Write-Host "[3/6] Thu muc mods sach se, khong co mod cu xung dot." -ForegroundColor Green
}

# 4. Download all 43 Pokemon + X3 FPS Mods in parallel (6 threads) with SHA1 verification
Write-Host "[4/6] Dang tai 43 Mod Pokemon Cobblemon 3D + Bo X3 FPS tu CDN Modrinth..." -ForegroundColor Cyan
$toDownload = @()
foreach ($m in $modsList) {
    $dest = Join-Path $mainModsDir $m.name
    $need = $true
    if (Test-Path $dest) {
        $h = (Get-FileHash -LiteralPath $dest -Algorithm SHA1).Hash.ToLower()
        if ($h -eq $m.sha1) { $need = $false }
    }
    if ($need) { $toDownload += $m }
}

if ($toDownload.Count -eq 0) {
    Write-Host "      -> Toan bo 43/43 file Mod da co san va dung ma SHA1 100%!" -ForegroundColor Green
} else {
    Write-Host "      -> Can tai $($toDownload.Count)/43 file Mod (toc do cao da luong)..." -ForegroundColor White
    $pool = [RunspaceFactory]::CreateRunspacePool(1, 6)
    $pool.Open()
    $jobs = @()
    $dlBlock = {
        param($url, $dest, $sha1)
        [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
        $tmp = "$dest.part"
        $c = New-Object System.Net.WebClient
        $c.Headers.Add("User-Agent", "HungKanPokemonInstaller/1.0")
        $c.DownloadFile($url, $tmp)
        $actual = (Get-FileHash -LiteralPath $tmp -Algorithm SHA1).Hash.ToLower()
        if ($actual -ne $sha1) {
            Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
            throw "SHA1 mismatch for $dest"
        }
        Move-Item -LiteralPath $tmp -Destination $dest -Force
        return (Split-Path $dest -Leaf)
    }
    foreach ($m in $toDownload) {
        $ps = [PowerShell]::Create().AddScript($dlBlock).AddArgument($m.url).AddArgument((Join-Path $mainModsDir $m.name)).AddArgument($m.sha1)
        $ps.RunspacePool = $pool
        $jobs += [PSCustomObject]@{ Pipe = $ps; Handle = $ps.BeginInvoke(); Name = $m.name }
    }
    $doneCount = 43 - $toDownload.Count
    foreach ($j in $jobs) {
        $res = $j.Pipe.EndInvoke($j.Handle)
        $j.Pipe.Dispose()
        $doneCount++
        Write-Host ("      [{0,2}/43] Da tai xong: {1}" -f $doneCount, $j.Name) -ForegroundColor Gray
    }
    $pool.Close()
    $pool.Dispose()
    Write-Host "      -> Da tai du 43/43 Mod thanh cong 100%!" -ForegroundColor Green
}

# 5. Install 100% Vietnamese Resource Pack + Font-Safe X3 FPS Configs + Server IP
Write-Host "[5/6] Dang cai Goi Viet Hoa 100% + Chong Loi Font + IP Server 26.232.81.138:25567..." -ForegroundColor Cyan
$scriptRoot = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$bundleRoot = $scriptRoot

if (-not (Test-Path (Join-Path $bundleRoot "resourcepacks\VietHoa-ModPokemon-1.21.1-HungKan.zip"))) {
    # Running via 1-line web command -> fetch lightweight 652KB combo zip from GitHub Pages
    $tmpZip = Join-Path $env:TEMP "HungKan_Pokemon_VietHoa_FPS.zip"
    $tmpExt = Join-Path $env:TEMP "HungKan_Pokemon_VietHoa_Ext"
    if (Test-Path $tmpExt) { Remove-Item -LiteralPath $tmpExt -Recurse -Force }
    $wc.DownloadFile("https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/assets/downloads/Goi-VietHoa-ToiUu-FPS-Pokemon-1.21.1.zip", $tmpZip)
    Expand-Archive -LiteralPath $tmpZip -DestinationPath $tmpExt -Force
    $bundleRoot = $tmpExt
}

foreach ($tDir in $targetDirs) {
    New-Item -ItemType Directory -Force -Path (Join-Path $tDir "resourcepacks"), (Join-Path $tDir "config") | Out-Null
    Copy-Item -LiteralPath (Join-Path $bundleRoot "resourcepacks\VietHoa-ModPokemon-1.21.1-HungKan.zip") -Destination (Join-Path $tDir "resourcepacks\VietHoa-ModPokemon-1.21.1-HungKan.zip") -Force
    Copy-Item -Path (Join-Path $bundleRoot "config\*") -Destination (Join-Path $tDir "config\") -Recurse -Force
    Copy-Item -LiteralPath (Join-Path $bundleRoot "servers.dat") -Destination (Join-Path $tDir "servers.dat") -Force

    if ($tDir -ne $mcDir) {
        $subMods = Join-Path $tDir "mods"
        New-Item -ItemType Directory -Force -Path $subMods | Out-Null
        Copy-Item -Path (Join-Path $mainModsDir "*.jar") -Destination $subMods -Force
    }

    # Write or update options.txt strictly as UTF-8 NO BOM!
    $optFile = Join-Path $tDir "options.txt"
    if (-not (Test-Path $optFile)) {
        Copy-Item -LiteralPath (Join-Path $bundleRoot "options.txt") -Destination $optFile -Force
    } else {
        $rawOpt = [System.IO.File]::ReadAllText($optFile, [System.Text.Encoding]::UTF8).TrimStart([char]0xFEFF)
        $lines = $rawOpt -split "`r?`n"
        $outLines = New-Object System.Collections.Generic.List[string]
        $hasLang = $false; $hasRp = $false; $hasMip = $false
        foreach ($l in $lines) {
            if ($l -match '^lang:') { $outLines.Add('lang:vi_vn'); $hasLang = $true }
            elseif ($l -match '^resourcePacks:') { $outLines.Add('resourcePacks:["vanilla","fabric","file/VietHoa-ModPokemon-1.21.1-HungKan.zip"]'); $hasRp = $true }
            elseif ($l -match '^mipmapLevels:') { $outLines.Add('mipmapLevels:0'); $hasMip = $true }
            elseif ($l.Trim() -ne '') { $outLines.Add($l) }
        }
        if (-not $hasLang) { $outLines.Add('lang:vi_vn') }
        if (-not $hasRp) { $outLines.Add('resourcePacks:["vanilla","fabric","file/VietHoa-ModPokemon-1.21.1-HungKan.zip"]') }
        if (-not $hasMip) { $outLines.Add('mipmapLevels:0') }
        [System.IO.File]::WriteAllText($optFile, (($outLines -join "`n") + "`n"), $utf8NoBom)
    }
}

# 6. Auto-optimize TLauncher RAM & pre-select Pokemon-HungKan-1.21.1 if tlauncher-2.0.properties exists
if (Test-Path $tlPropsPath) {
    try {
        $rawTl = [System.IO.File]::ReadAllText($tlPropsPath, [System.Text.Encoding]::UTF8)
        if ($rawTl -match 'minecraft\.memory\.ram2=(\d+)') {
            $curRam = [int]$Matches[1]
            if ($curRam -lt 3584) {
                $rawTl = $rawTl -replace 'minecraft\.memory\.ram2=\d+', 'minecraft.memory.ram2=3840'
                Write-Host "[6/6] Da tu dong tang RAM TLauncher tu $curRam MB -> 3840 MB de choi muot khong vang!" -ForegroundColor Green
            }
        }
        if ($rawTl -match 'login\.version\.game=') {
            $rawTl = $rawTl -replace 'login\.version\.game=.*', 'login.version.game=Pokemon-HungKan-1.21.1'
        }
        [System.IO.File]::WriteAllText($tlPropsPath, $rawTl, $utf8NoBom)
    } catch {}
} else {
    Write-Host "[6/6] Luu y nho: Trong TLauncher -> Cai dat (bieu tuong banh rang), hay keo thanh RAM len 3500 - 4096 MB nhe!" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================================================" -ForegroundColor Green
Write-Host "  🎉 HOAN TAT 100%! DA CAI XONG MOD POKEMON 3D CHO TLAUNCHER!" -ForegroundColor Yellow
Write-Host "  👉 Buoc cuoi cung:" -ForegroundColor White
Write-Host "     1. Mo TLauncher (neu dang mo san thi tat di mo lai)" -ForegroundColor Cyan
Write-Host "     2. O danh sach phien ban, chon: version Pokemon-HungKan-1.21.1" -ForegroundColor Cyan
Write-Host "        (hoac Fabric 1.21.1) -> Bam VAO TRO CHOI (Enter the game)!" -ForegroundColor Cyan
Write-Host "     3. Vao Choi Mang (Multiplayer) da co san Server 26.232.81.138:25567!" -ForegroundColor Green
Write-Host "=====================================================================" -ForegroundColor Green
Write-Host ""
