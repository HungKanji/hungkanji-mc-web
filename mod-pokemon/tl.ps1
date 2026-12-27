# =====================================================================
# BO CAI TU DONG 1-CLICK PIXELMON REFORGED 3D 9.4.5 (1.21.1) TLAUNCHER
# NeoForge 21.1.269 - Server HungKan (Port 25567) - Viet Hoa + X3 FPS
# =====================================================================
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

Write-Host ""
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host "  ⚡ CAI DAT 1-CLICK PIXELMON 3D ULTIMATE 9.4.5 (1.21.1) TLAUNCHER ⚡" -ForegroundColor Cyan
Write-Host "  • Mo hinh Pokemon 3D Da Giac Muot + Mega/Tera/Z/Dynamax + Raid + Gym" -ForegroundColor White
Write-Host "  • Tu cai NeoForge 21.1.269 + 21 Mod + Viet Hoa + IP 26.232.81.138:25567" -ForegroundColor Green
Write-Host "=====================================================================" -ForegroundColor Yellow
Write-Host ""

# 1. Auto-detect TLauncher .minecraft directory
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

# 2. Find Java 21+ (or auto-download portable Temurin JRE 21 if missing)
function Test-Java21($exePath) {
    if (-not $exePath -or -not (Test-Path -LiteralPath $exePath)) { return $false }
    try {
        $p = New-Object System.Diagnostics.ProcessStartInfo
        $p.FileName = $exePath
        $p.Arguments = "-version"
        $p.RedirectStandardError = $true
        $p.RedirectStandardOutput = $true
        $p.UseShellExecute = $false
        $p.CreateNoWindow = $true
        $proc = [System.Diagnostics.Process]::Start($p)
        $out = $proc.StandardError.ReadToEnd() + "`n" + $proc.StandardOutput.ReadToEnd()
        $proc.WaitForExit(5000) | Out-Null
        if ($out -match 'version "(\d+)') {
            return ([int]$Matches[1] -ge 21)
        }
    } catch {}
    return $false
}

$javaExe = $null
$searchGlobs = @(
    (Join-Path $mcDir "jre21\bin\java.exe"),
    (Join-Path $env:APPDATA ".tlauncher\jvms\*\bin\java.exe"),
    (Join-Path $env:APPDATA ".tlauncher\jvms\*\*\bin\java.exe"),
    (Join-Path $mcDir "runtime\*\*\bin\java.exe"),
    (Join-Path $mcDir "runtime\*\*\*\bin\java.exe"),
    (Join-Path $env:USERPROFILE ".lunarclient\jre\*\*\bin\java.exe"),
    "C:\Program Files\Eclipse Adoptium\*\bin\java.exe",
    "C:\Program Files\Java\*\bin\java.exe"
)
foreach ($g in $searchGlobs) {
    $cands = Get-Item -Path $g -ErrorAction SilentlyContinue
    foreach ($c in $cands) {
        if (Test-Java21 $c.FullName) { $javaExe = $c.FullName; break }
    }
    if ($javaExe) { break }
}
if (-not $javaExe) {
    $cmdJava = Get-Command java -ErrorAction SilentlyContinue
    if ($cmdJava -and (Test-Java21 $cmdJava.Source)) { $javaExe = $cmdJava.Source }
}
if (-not $javaExe) {
    Write-Host "      -> May chua co Java 21, dang tu tai Portable Java 21 (~45 MB)..." -ForegroundColor Yellow
    $jreZip = Join-Path $env:TEMP "HungKan_Temurin_JRE21.zip"
    $jreExt = Join-Path $env:TEMP "HungKan_Temurin_JRE21_Ext"
    $jreDest = Join-Path $mcDir "jre21"
    $wcJ = New-Object System.Net.WebClient
    $wcJ.Headers.Add("User-Agent", "HungKanPixelmonInstaller/2.0")
    $wcJ.DownloadFile("https://api.adoptium.net/v3/binary/latest/21/ga/windows/x64/jre/hotspot/normal/eclipse", $jreZip)
    if (Test-Path $jreExt) { Remove-Item -LiteralPath $jreExt -Recurse -Force }
    Expand-Archive -LiteralPath $jreZip -DestinationPath $jreExt -Force
    $subJre = Get-ChildItem -LiteralPath $jreExt -Directory | Select-Object -First 1
    if (Test-Path $jreDest) { Remove-Item -LiteralPath $jreDest -Recurse -Force }
    Move-Item -LiteralPath $subJre.FullName -Destination $jreDest -Force
    $javaExe = Join-Path $jreDest "bin\java.exe"
}
Write-Host "      -> Su dung Java 21: $javaExe" -ForegroundColor Green

# 3. Install NeoForge 21.1.269 Client & Create 'Pixelmon-HungKan-1.21.1' Profile
Write-Host "[2/6] Dang cai dat NeoForge 21.1.269 (Pixelmon-HungKan-1.21.1)..." -ForegroundColor Cyan
$lpFile = Join-Path $mcDir "launcher_profiles.json"
if (-not (Test-Path $lpFile)) {
    [System.IO.File]::WriteAllText($lpFile, '{"profiles":{}}', $utf8NoBom)
}

$nfVerJson = Join-Path $mcDir "versions\neoforge-21.1.269\neoforge-21.1.269.json"
$nfClientJar = Join-Path $mcDir "libraries\net\neoforged\neoforge\21.1.269\neoforge-21.1.269-client.jar"
if (-not ((Test-Path $nfVerJson) -and (Test-Path $nfClientJar))) {
    $nfInstaller = Join-Path $env:TEMP "neoforge-21.1.269-installer.jar"
    Write-Host "      -> Dang tai & chay bo cai NeoForge 21.1.269 chinh thuc..." -ForegroundColor White
    $wcNf = New-Object System.Net.WebClient
    $wcNf.Headers.Add("User-Agent", "HungKanPixelmonInstaller/2.0")
    $wcNf.DownloadFile("https://maven.neoforged.net/releases/net/neoforged/neoforge/21.1.269/neoforge-21.1.269-installer.jar", $nfInstaller)
    $pNf = Start-Process -FilePath $javaExe -ArgumentList @("-jar", "`"$nfInstaller`"", "--installClient", "`"$mcDir`"") -NoNewWindow -Wait -PassThru
    if ($pNf.ExitCode -ne 0 -or -not (Test-Path $nfVerJson)) {
        throw "Khong the cai NeoForge 21.1.269 (ExitCode=$($pNf.ExitCode))"
    }
}

$customVerDir = Join-Path $mcDir "versions\Pixelmon-HungKan-1.21.1"
New-Item -ItemType Directory -Force -Path $customVerDir | Out-Null
$nfRawJson = [System.IO.File]::ReadAllText($nfVerJson, [System.Text.Encoding]::UTF8)
$pxRawJson = $nfRawJson -replace '"id"\s*:\s*"neoforge-21.1.269"', '"id": "Pixelmon-HungKan-1.21.1"'
[System.IO.File]::WriteAllText((Join-Path $customVerDir "Pixelmon-HungKan-1.21.1.json"), $pxRawJson, $utf8NoBom)

# Remove old Fabric or older NeoForge profile folders if left over so user doesn't click wrong loader
foreach ($oldP in @("Pokemon-HungKan-1.21.1", "neoforge-21.1.248", "fabric-loader-0.20.1-1.21.1")) {
    $oldDir = Join-Path $mcDir ("versions\" + $oldP)
    if (Test-Path $oldDir) { Remove-Item -LiteralPath $oldDir -Recurse -Force -ErrorAction SilentlyContinue }
}
Write-Host "      -> Da tao phien ban 'Pixelmon-HungKan-1.21.1' (NeoForge 21.1.269)!" -ForegroundColor Green

# 4. Back up any old mods (Fabric Cobblemon / Forge 1.20.1 Tu Tien) cleanly
$modsList = @'
[{"name":"balm-neoforge-1.21.1-21.0.68.jar","url":"https://cdn.modrinth.com/data/MBAkmtvl/versions/b9HO7oBA/balm-neoforge-1.21.1-21.0.68.jar","sha1":"be8a1146d9d551edb115096c3045711360775fb0","size":786009},{"name":"entityculling-neoforge-1.12.3-mc1.21.1.jar","url":"https://cdn.modrinth.com/data/NNAgCjsB/versions/pp9lpd91/entityculling-neoforge-1.12.3-mc1.21.1.jar","sha1":"70b0e98f8f44c7b2d00d9249a2c88b07ae2cf604","size":1526850},{"name":"ExplorersCompass-1.21.1-3.4.0-neoforge.jar","url":"https://cdn.modrinth.com/data/RV1qfVQ8/versions/hIJ2Ev1Q/ExplorersCompass-1.21.1-3.4.0-neoforge.jar","sha1":"9f62af344988a6e2d855b113e61cf0e1611c7e0f","size":174668},{"name":"ferritecore-7.0.3-neoforge.jar","url":"https://cdn.modrinth.com/data/uXXizFIs/versions/x7kQWVju/ferritecore-7.0.3-neoforge.jar","sha1":"9563692efb708b6b568df27a01ec52f6311928ef","size":121559},{"name":"ImmediatelyFast-NeoForge-1.6.15+1.21.1.jar","url":"https://cdn.modrinth.com/data/5ZwdcRci/versions/EJzmEPZV/ImmediatelyFast-NeoForge-1.6.15%2B1.21.1.jar","sha1":"f991166f7c82b493481c876e3c83c9fac4159671","size":368896},{"name":"Jade-1.21.1-NeoForge-15.11.0.jar","url":"https://cdn.modrinth.com/data/nvQzSEkH/versions/j3kLnyzH/Jade-1.21.1-NeoForge-15.11.0.jar","sha1":"10a85359f85e38b8e6fcbff4717c5c2a7c9494bf","size":738061},{"name":"jei-1.21.1-neoforge-19.76.1.484.jar","url":"https://cdn.modrinth.com/data/u6dRKJwZ/versions/Eynzc0hl/jei-1.21.1-neoforge-19.76.1.484.jar","sha1":"fddcd847175d82282d6f406c9efa3ff1a95b71de","size":7104181},{"name":"lithium-neoforge-0.15.4+mc1.21.1.jar","url":"https://cdn.modrinth.com/data/gvQqBUqZ/versions/DDUrRVCA/lithium-neoforge-0.15.4%2Bmc1.21.1.jar","sha1":"97212e45c963730bbfc7c44780df99317814c21b","size":774220},{"name":"lithostitched-1.8.1-neoforge-21.1.jar","url":"https://cdn.modrinth.com/data/XaDC71GB/versions/cZu4cHY3/lithostitched-1.8.1-neoforge-21.1.jar","sha1":"88cdded5b617e19b4d2676948b5550699de23578","size":1023751},{"name":"mezz_config-1.21.1-neoforge-0.7.6-standalone.jar","url":"https://cdn.modrinth.com/data/7tEfOcA7/versions/SRjy4ICI/mezz_config-1.21.1-neoforge-0.7.6-standalone.jar","sha1":"1253984011719f6b2f34836b68c0fd0bfbba96dd","size":347841},{"name":"modernfix-neoforge-5.29.2+mc1.21.1.jar","url":"https://cdn.modrinth.com/data/nmDcB62a/versions/sKWZJdbL/modernfix-neoforge-5.29.2%2Bmc1.21.1.jar","sha1":"c67a981224ddb21df19b08a62e7c30352f1a87da","size":633044},{"name":"NaturesCompass-1.21.1-3.4.0-neoforge.jar","url":"https://cdn.modrinth.com/data/fPetb5Kh/versions/nFniEtJV/NaturesCompass-1.21.1-3.4.0-neoforge.jar","sha1":"e19721873bebc4dbc1674bb101af39d0ea406b95","size":224657},{"name":"packetfixer-3.3.1-1.20.5-1.21.X-merged.jar","url":"https://cdn.modrinth.com/data/c7m1mi73/versions/2C41Q8WX/packetfixer-3.3.1-1.20.5-1.21.X-merged.jar","sha1":"a8bb6e25807682e72c23bf4065f3cd5f6373ece3","size":46623},{"name":"Pixelmon-1.21.1-9.4.5-universal.jar","url":"https://cdn.modrinth.com/data/59ZceYlU/versions/zttcl3SL/Pixelmon-1.21.1-9.4.5-universal.jar","sha1":"a599a941c0cec710cd0318f7008fe57d08793f29","size":409767996},{"name":"sodium-neoforge-0.8.15+mc1.21.1.jar","url":"https://cdn.modrinth.com/data/AANobbMI/versions/npJ9iftz/sodium-neoforge-0.8.15%2Bmc1.21.1.jar","sha1":"68c5a80d9b4d9a11ff585862cc2ad4b5d44f1d2e","size":1298426},{"name":"tectonic-3.0.28-neoforge-21.1.jar","url":"https://cdn.modrinth.com/data/lWDHr9jE/versions/n4iyW7aB/tectonic-3.0.28-neoforge-21.1.jar","sha1":"db15156eec4320c2997c4dd4948119472de01224","size":451757},{"name":"Terralith_1.21.1_v2.6.2_Neoforge.jar","url":"https://cdn.modrinth.com/data/8oi3bsk5/versions/IY93YaEe/Terralith_1.21.1_v2.6.2_Neoforge.jar","sha1":"d4a9fe71b841f70edfb4b280f9bf5c58e4a28224","size":2814865},{"name":"travelersbackpack-neoforge-1.21.1-10.1.43.jar","url":"https://cdn.modrinth.com/data/rlloIFEV/versions/AhoYalvq/travelersbackpack-neoforge-1.21.1-10.1.43.jar","sha1":"93fa6a83da1a92786498528e0d87a57ecd084c9b","size":1496493},{"name":"waystones-neoforge-1.21.1-21.1.48.jar","url":"https://cdn.modrinth.com/data/LOpKHB2A/versions/EpHwPiaA/waystones-neoforge-1.21.1-21.1.48.jar","sha1":"0ae4ae9ae6622e9dfca22cf611f995b0d5468919","size":1254655},{"name":"xaerominimap-neoforge-1.21.1-26.6.0.jar","url":"https://cdn.modrinth.com/data/1bokaNcj/versions/irjR7dHk/xaerominimap-neoforge-1.21.1-26.6.0.jar","sha1":"551e8e2aa3498b506cc949a74606cdc0380e5e00","size":2186351},{"name":"xaeroworldmap-neoforge-1.21.1-1.47.0.jar","url":"https://cdn.modrinth.com/data/NcUtCpym/versions/SnQ4SoDe/xaeroworldmap-neoforge-1.21.1-1.47.0.jar","sha1":"2936c9cb9dfbdab145fe6f1e8ae2c68915246a5f","size":1427078}]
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
    Write-Host "[3/6] Thu muc mods sach se, san sang!" -ForegroundColor Green
}

# 5. Download all 21 NeoForge Pixelmon 9.4.5 + X3 FPS Mods with SHA1 verification & live MB progress
Write-Host "[4/6] Dang kiem tra & tai 21 Mod Pixelmon 3D 9.4.5 + Bo X3 FPS tu CDN Modrinth..." -ForegroundColor Cyan
$idx = 0
$totalMods = $modsList.Count
foreach ($m in $modsList) {
    $idx++
    $dest = Join-Path $mainModsDir $m.name
    $ok = $false
    if (Test-Path $dest) {
        $h = (Get-FileHash -LiteralPath $dest -Algorithm SHA1).Hash.ToLower()
        if ($h -eq $m.sha1) { $ok = $true }
    }
    if ($ok) {
        Write-Host ("      [(0, 2)/1] Da co san: 2" -f $idx, $totalMods, $m.name) -ForegroundColor DarkGreen
        continue
    }

    $mbTotal = [math]::Round($m.size / 1MB, 1)
    $tmp = "$dest.part"
    if (Test-Path $tmp) { Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue }

    $req = [System.Net.HttpWebRequest]::Create($m.url)
    $req.UserAgent = "HungKanPixelmonInstaller/2.0"
    $req.Timeout = 60000
    $req.ReadWriteTimeout = 60000
    $resp = $req.GetResponse()
    $inStream = $resp.GetResponseStream()
    $outStream = [System.IO.File]::Create($tmp)
    $buf = New-Object byte[] 262144
    $readTotal = 0L
    $lastPct = -10
    try {
        while (($r = $inStream.Read($buf, 0, $buf.Length)) -gt 0) {
            $outStream.Write($buf, 0, $r)
            $readTotal += $r
            if ($m.size -gt 10MB) {
                $pct = [int](($readTotal * 100) / $m.size)
                if ($pct -ge $lastPct + 10) {
                    $lastPct = $pct
                    $mbNow = [math]::Round($readTotal / 1MB, 1)
                    Write-Host ("      [(0, 2)/1] Dang tai 2: 3 / 4 MB (5%)" -f $idx, $totalMods, $m.name, $mbNow, $mbTotal, $pct) -ForegroundColor Cyan
                }
            }
        }
    } finally {
        $outStream.Close()
        $inStream.Close()
        $resp.Close()
    }

    $actual = (Get-FileHash -LiteralPath $tmp -Algorithm SHA1).Hash.ToLower()
    if ($actual -ne $m.sha1) {
        Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
        throw "Loi SHA1 khi tai $($m.name)! Vui long chay lai file cai dat."
    }
    Move-Item -LiteralPath $tmp -Destination $dest -Force
    Write-Host ("      [(0, 2)/1] Da tai xong: 2 (3 MB)" -f $idx, $totalMods, $m.name, $mbTotal) -ForegroundColor Green
}

# 6. Install Vietnamese Localization Pack + Font-Safe X3 FPS Configs + Server IP
Write-Host "[5/6] Dang cai Goi Viet Hoa Pixelmon 3D + Chong Loi Font + IP 26.232.81.138:25567..." -ForegroundColor Cyan
$scriptRoot = if ($PSScriptRoot) { $PSScriptRoot } else { (Get-Location).Path }
$bundleRoot = $scriptRoot

if (-not (Test-Path (Join-Path $bundleRoot "resourcepacks\VietHoa-Pixelmon-1.21.1-HungKan.zip"))) {
    $tmpZip = Join-Path $env:TEMP "HungKan_Pixelmon_VietHoa_FPS.zip"
    $tmpExt = Join-Path $env:TEMP "HungKan_Pixelmon_VietHoa_Ext"
    if (Test-Path $tmpExt) { Remove-Item -LiteralPath $tmpExt -Recurse -Force }
    $wcB = New-Object System.Net.WebClient
    $wcB.Headers.Add("User-Agent", "HungKanPixelmonInstaller/2.0")
    $wcB.DownloadFile("https://hungkanji.github.io/hungkanji-mc-web/mod-pokemon/assets/downloads/Goi-VietHoa-ToiUu-FPS-Pokemon-1.21.1.zip", $tmpZip)
    Expand-Archive -LiteralPath $tmpZip -DestinationPath $tmpExt -Force
    $bundleRoot = $tmpExt
}

New-Item -ItemType Directory -Force -Path (Join-Path $mcDir "resourcepacks"), (Join-Path $mcDir "config") | Out-Null
Copy-Item -LiteralPath (Join-Path $bundleRoot "resourcepacks\VietHoa-Pixelmon-1.21.1-HungKan.zip") -Destination (Join-Path $mcDir "resourcepacks\VietHoa-Pixelmon-1.21.1-HungKan.zip") -Force
Copy-Item -Path (Join-Path $bundleRoot "config\*") -Destination (Join-Path $mcDir "config\") -Recurse -Force
Copy-Item -LiteralPath (Join-Path $bundleRoot "servers.dat") -Destination (Join-Path $mcDir "servers.dat") -Force

$optFile = Join-Path $mcDir "options.txt"
$rpLine = 'resourcePacks:["vanilla","mod_resources","file/VietHoa-Pixelmon-1.21.1-HungKan.zip"]'
if (-not (Test-Path $optFile)) {
    Copy-Item -LiteralPath (Join-Path $bundleRoot "options.txt") -Destination $optFile -Force
} else {
    $rawOpt = [System.IO.File]::ReadAllText($optFile, [System.Text.Encoding]::UTF8).TrimStart([char]0xFEFF)
    $lines = $rawOpt -split "`r?`n"
    $outLines = New-Object System.Collections.Generic.List[string]
    $hasLang = $false; $hasRp = $false; $hasMip = $false
    foreach ($l in $lines) {
        if ($l -match '^lang:') { $outLines.Add('lang:vi_vn'); $hasLang = $true }
        elseif ($l -match '^resourcePacks:') { $outLines.Add($rpLine); $hasRp = $true }
        elseif ($l -match '^mipmapLevels:') { $outLines.Add('mipmapLevels:0'); $hasMip = $true }
        elseif ($l.Trim() -ne '') { $outLines.Add($l) }
    }
    if (-not $hasLang) { $outLines.Add('lang:vi_vn') }
    if (-not $hasRp) { $outLines.Add($rpLine) }
    if (-not $hasMip) { $outLines.Add('mipmapLevels:0') }
    [System.IO.File]::WriteAllText($optFile, (($outLines -join "`n") + "`n"), $utf8NoBom)
}

# Auto-bump TLauncher RAM to 4096 MB & preselect Pixelmon-HungKan-1.21.1
if (Test-Path $tlPropsPath) {
    try {
        $rawTl = [System.IO.File]::ReadAllText($tlPropsPath, [System.Text.Encoding]::UTF8)
        if ($rawTl -match 'minecraft\.memory\.ram2=(\d+)') {
            $curRam = [int]$Matches[1]
            if ($curRam -lt 4096) {
                $rawTl = $rawTl -replace 'minecraft\.memory\.ram2=\d+', 'minecraft.memory.ram2=4096'
                Write-Host "[6/6] Da tu dong nang RAM TLauncher len 4096 MB de load muot 900+ Pokemon 3D!" -ForegroundColor Green
            }
        }
        if ($rawTl -match 'login\.version\.game=') {
            $rawTl = $rawTl -replace 'login\.version\.game=.*', 'login.version.game=Pixelmon-HungKan-1.21.1'
        }
        [System.IO.File]::WriteAllText($tlPropsPath, $rawTl, $utf8NoBom)
    } catch {}
} else {
    Write-Host "[6/6] Luu y: Trong TLauncher -> Cai dat (banh rang), hay keo thanh RAM len 4096 MB nhe!" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "=====================================================================" -ForegroundColor Green
Write-Host "  🎉 HOAN TAT 100%! DA CAI XONG PIXELMON 3D ULTIMATE CHO TLAUNCHER!" -ForegroundColor Yellow
Write-Host "  👉 Buoc cuoi cung:" -ForegroundColor White
Write-Host "     1. Mo TLauncher (neu dang mo san thi tat di mo lai)" -ForegroundColor Cyan
Write-Host "     2. O danh sach phien ban, chon: version Pixelmon-HungKan-1.21.1" -ForegroundColor Cyan
Write-Host "        (hoac release neoforge-21.1.269) -> Bam VAO TRO CHOI!" -ForegroundColor Cyan
Write-Host "     3. Vao Choi Mang (Multiplayer) da co san Server 26.232.81.138:25567!" -ForegroundColor Green
Write-Host "=====================================================================" -ForegroundColor Green
Write-Host ""
