# projeler/ klasörünü tarar ve data/medya.js dosyasını üretir.
# Doğrudan çalıştırma: medya-guncelle.bat dosyasına çift tıkla.

$ErrorActionPreference = 'Stop'
$kok = Split-Path -Parent $PSScriptRoot
$projeKlasoru = Join-Path $kok 'projeler'
$cikti = Join-Path $kok 'data\medya.js'

$gorselUz = @('.jpg', '.jpeg', '.png', '.webp', '.gif', '.avif')
$videoUz  = @('.mp4', '.webm', '.mov', '.m4v')
$modelUz  = @('.glb', '.gltf')

function JsonStr([string]$s) {
  '"' + ($s -replace '\\', '\\' -replace '"', '\"') + '"'
}
function JsonList($arr) {
  if (-not $arr -or $arr.Count -eq 0) { return '[]' }
  '[' + (($arr | ForEach-Object { JsonStr $_ }) -join ', ') + ']'
}

$satirlar = @()
if (Test-Path $projeKlasoru) {
  Get-ChildItem -Path $projeKlasoru -Directory | Sort-Object Name | ForEach-Object {
    $ad = $_.Name
    $dosyalar = Get-ChildItem -Path $_.FullName -File -Recurse | Sort-Object FullName
    $gorseller = @(); $videolar = @(); $modeller = @(); $kapak = $null
    foreach ($d in $dosyalar) {
      $goreli = $d.FullName.Substring($kok.Length + 1) -replace '\\', '/'
      $uz = $d.Extension.ToLower()
      if ($gorselUz -contains $uz) {
        if ($d.BaseName.ToLower() -eq 'kapak' -or $d.BaseName.ToLower() -eq 'cover') { $kapak = $goreli }
        else { $gorseller += $goreli }
      }
      elseif ($videoUz -contains $uz) { $videolar += $goreli }
      elseif ($modelUz -contains $uz) { $modeller += $goreli }
    }
    $kapakJs = if ($kapak) { JsonStr $kapak } else { 'null' }
    $satirlar += "  $(JsonStr $ad): { kapak: $kapakJs, gorseller: $(JsonList $gorseller), videolar: $(JsonList $videolar), modeller: $(JsonList $modeller) }"
    Write-Host ("  {0,-30} {1} gorsel, {2} video, {3} model" -f $ad, ($gorseller.Count + [int][bool]$kapak), $videolar.Count, $modeller.Count)
  }
}

$icerik = "/* OTOMATIK URETILDI - elle duzenleme, medya-guncelle.bat ile yenile. */`nwindow.MEDYA = {`n" + ($satirlar -join ",`n") + "`n};`n"
[IO.File]::WriteAllText($cikti, $icerik, (New-Object System.Text.UTF8Encoding($false)))
Write-Host ""
Write-Host "Tamam: data/medya.js guncellendi." -ForegroundColor Green
