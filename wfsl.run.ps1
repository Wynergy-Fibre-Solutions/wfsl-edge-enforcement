param (
    [Parameter(Mandatory = $true)]
    [string]$BoundarySpec,

    [Parameter(Mandatory = $true)]
    [string]$IngressSample
)

Write-Host "[WFSL] Initialising Edge Enforcement (authoritative run)"

pwsh -NoProfile -File ".\scripts\wfsl-edge-harness.ps1" `
  -BoundarySpec $BoundarySpec `
  -IngressSample $IngressSample

if ($LASTEXITCODE -ne 0) {
    Write-Error "[WFSL] Edge enforcement failed"
    exit 1
}

Write-Host "[WFSL] Edge enforcement complete"
exit 0
