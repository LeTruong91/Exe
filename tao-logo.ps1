# Tao logo thung rac do cho extension (chay 1 lan sau khi git pull)
Add-Type -AssemblyName System.Drawing
$dir = Join-Path $PSScriptRoot 'icons'
New-Item -ItemType Directory -Force -Path $dir | Out-Null
foreach ($size in 16, 32, 48, 128) {
    $k = $size / 512.0
    $bmp = New-Object System.Drawing.Bitmap($size, $size)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
    $red = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(217, 45, 32))
    $white = [System.Drawing.Brushes]::White
    # Nen do bo goc
    $r = 110 * $k; $m = 16 * $k; $w = $size - 2 * $m
    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddArc($m, $m, 2*$r, 2*$r, 180, 90)
    $path.AddArc($m + $w - 2*$r, $m, 2*$r, 2*$r, 270, 90)
    $path.AddArc($m + $w - 2*$r, $m + $w - 2*$r, 2*$r, 2*$r, 0, 90)
    $path.AddArc($m, $m + $w - 2*$r, 2*$r, 2*$r, 90, 90)
    $path.CloseFigure()
    $g.FillPath($red, $path)
    # Than thung rac
    $body = @(
        (New-Object System.Drawing.PointF((150*$k), (190*$k))),
        (New-Object System.Drawing.PointF((362*$k), (190*$k))),
        (New-Object System.Drawing.PointF((338*$k), (420*$k))),
        (New-Object System.Drawing.PointF((174*$k), (420*$k)))
    )
    $g.FillPolygon($white, $body)
    # Nap + tay cam
    $g.FillRectangle($white, (128*$k), (150*$k), (256*$k), (38*$k))
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::White, (26*$k))
    $g.DrawRectangle($pen, (216*$k), (108*$k), (80*$k), (44*$k))
    # Khe doc mau do
    foreach ($x in 205, 243, 281) {
        $g.FillRectangle($red, ($x*$k), (235*$k), (26*$k), (140*$k))
    }
    $bmp.Save((Join-Path $dir "icon$size.png"), [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose(); $bmp.Dispose()
}
Write-Host 'Da tao logo trong thu muc icons. Gio vao chrome://extensions bam Reload.'
