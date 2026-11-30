param(
    [ValidateRange(1024, 65535)][int]$Port = 8080,
    [switch]$OpenBrowser
)

# A tiny localhost-only static server for Windows development.
# It serves an explicit allowlist; local environment files are never exposed.
$siteRoot = [System.IO.Path]::GetFullPath($PSScriptRoot)
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$allowedNames = @(
    'index.html', 'style.css', 'style-v2.css', 'style-v3.css', 'collect.html', 'collect.css', 'README.md',
    'tests.html', 'tests.js', 'extra-tests.js', 'extra-command-tests.js', 'integration.html', 'integration.js'
)

function Send-Response {
    param($Stream, [int]$Status, [string]$Reason, [byte[]]$Body, [string]$ContentType)
    $header = "HTTP/1.1 $Status $Reason`r`nContent-Type: $ContentType`r`nContent-Length: $($Body.Length)`r`nConnection: close`r`nX-Content-Type-Options: nosniff`r`n`r`n"
    $headerBytes = [System.Text.Encoding]::ASCII.GetBytes($header)
    $Stream.Write($headerBytes, 0, $headerBytes.Length)
    if ($Body.Length -gt 0) { $Stream.Write($Body, 0, $Body.Length) }
    $Stream.Flush()
}

try {
    $listener.Start()
    Write-Host "BoloLab is running at http://localhost:$Port/ (press Ctrl+C to stop)"
    if ($OpenBrowser) {
        $appUrl = "http://localhost:$Port/"
        $browserOpened = $false
        try {
            Start-Process $appUrl | Out-Null
            $browserOpened = $true
        } catch { }
        if (-not $browserOpened) {
            $browserPaths = @(
                'C:\Program Files\Google\Chrome\Application\chrome.exe',
                'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
                'C:\Program Files\Microsoft\Edge\Application\msedge.exe',
                'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe'
            )
            foreach ($browserPath in $browserPaths) {
                if (-not (Test-Path -LiteralPath $browserPath -PathType Leaf)) { continue }
                try {
                    Start-Process -FilePath $browserPath -ArgumentList $appUrl | Out-Null
                    $browserOpened = $true
                    break
                } catch { }
            }
        }
        if (-not $browserOpened) {
            Write-Warning "Could not open the browser automatically. Open $appUrl manually."
        }
    }
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 5000
            $stream = $client.GetStream()
            $reader = [System.IO.StreamReader]::new($stream, [System.Text.Encoding]::ASCII)
            $request = $reader.ReadLine()
            while ($true) {
                $line = $reader.ReadLine()
                if ([string]::IsNullOrEmpty($line)) { break }
            }

            if ($request -notmatch '^(GET|HEAD) ([^ ]+) HTTP/1\.[01]$') {
                Send-Response $stream 405 'Method Not Allowed' ([byte[]]@()) 'text/plain; charset=utf-8'
                continue
            }
            $method = $Matches[1]
            $urlPath = ($Matches[2] -split '\?')[0]
            $relative = [System.Uri]::UnescapeDataString($urlPath).TrimStart('/').Replace('\', '/')
            if ($relative -eq '') { $relative = 'index.html' }

            $allowed = $allowedNames -contains $relative
            if ($relative -match '^src/[A-Za-z0-9_-]+\.js$') { $allowed = $true }
            if ($relative -match '^docs/[A-Za-z0-9_-]+\.md$') { $allowed = $true }
            if (-not $allowed) {
                Send-Response $stream 404 'Not Found' ([byte[]]@()) 'text/plain; charset=utf-8'
                continue
            }

            $localPath = [System.IO.Path]::GetFullPath((Join-Path $siteRoot $relative))
            if (-not $localPath.StartsWith($siteRoot + [System.IO.Path]::DirectorySeparatorChar, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $localPath -PathType Leaf)) {
                Send-Response $stream 404 'Not Found' ([byte[]]@()) 'text/plain; charset=utf-8'
                continue
            }

            $body = [System.IO.File]::ReadAllBytes($localPath)
            $extension = [System.IO.Path]::GetExtension($localPath).ToLowerInvariant()
            $contentType = switch ($extension) {
                '.html' { 'text/html; charset=utf-8' }
                '.css'  { 'text/css; charset=utf-8' }
                '.js'   { 'text/javascript; charset=utf-8' }
                '.md'   { 'text/plain; charset=utf-8' }
                default { 'application/octet-stream' }
            }
            if ($method -eq 'HEAD') { $body = [byte[]]@() }
            Send-Response $stream 200 'OK' $body $contentType
        } catch {
            Write-Warning "Request failed: $($_.Exception.Message)"
        } finally {
            if ($client) { $client.Dispose() }
        }
    }
} finally {
    $listener.Stop()
}
