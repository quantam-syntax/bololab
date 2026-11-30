param(
    [ValidateRange(1024, 65535)][int]$Port = 8080,
    [switch]$NoBrowser
)

# One-command Windows launcher. Select a free localhost port, open the app,
# and keep the keyless static server running until Ctrl+C.
$selectedPort = $null
for ($candidate = $Port; $candidate -le [Math]::Min($Port + 20, 65535); $candidate++) {
    $probe = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $candidate)
    try {
        $probe.Start()
        $selectedPort = $candidate
        break
    } catch [System.Net.Sockets.SocketException] {
        # Another local process owns this port. Try the next one.
    } finally {
        $probe.Stop()
    }
}

if ($null -eq $selectedPort) {
    throw "No free localhost port found from $Port through $([Math]::Min($Port + 20, 65535))."
}

$url = "http://localhost:$selectedPort/"
Write-Host "Starting BoloLab at $url"
& (Join-Path $PSScriptRoot 'serve.ps1') -Port $selectedPort -OpenBrowser:(!$NoBrowser)
