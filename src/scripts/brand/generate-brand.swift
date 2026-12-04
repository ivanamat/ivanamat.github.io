// Genera los logotipos, favicons e imagen social del sitio a partir del icono original de la app,
// creado con Icon Composer (assets/brand/source/app-icon-1024.png). No redibuja nada: solo escala,
// recorta y compone. Solo funciona en macOS:
//
//   swift scripts/brand/generate-brand.swift
//
// El icono sigue la cuadrícula de macOS: 1024 px con el cuerpo («squircle») de 824 px centrado.
import AppKit
import UniformTypeIdentifiers

let root = URL(fileURLWithPath: #filePath).deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
let brand = root.appendingPathComponent("assets/brand")
let sourceURL = brand.appendingPathComponent("source/app-icon-1024.png")
guard let src = CGImageSourceCreateWithURL(sourceURL as CFURL, nil),
      let icon = CGImageSourceCreateImageAtIndex(src, 0, nil), icon.width == 1024, icon.height == 1024 else {
    fatalError("Falta assets/brand/source/app-icon-1024.png (1024 × 1024)")
}
let body = CGRect(x: 100, y: 100, width: 824, height: 824) // cuerpo del icono, sin el margen ni la sombra
let brandRed = CGColor(srgbRed: 198 / 255, green: 63 / 255, blue: 85 / 255, alpha: 1)   // #C63F55
let ink = CGColor(srgbRed: 29 / 255, green: 29 / 255, blue: 31 / 255, alpha: 1)        // #1D1D1F

func context(_ w: Int, _ h: Int) -> CGContext {
    let ctx = CGContext(data: nil, width: w, height: h, bitsPerComponent: 8, bytesPerRow: 0,
                        space: CGColorSpace(name: CGColorSpace.sRGB)!,
                        bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue)!
    ctx.interpolationQuality = .high
    return ctx
}

func png(_ ctx: CGContext) -> Data {
    let data = NSMutableData()
    let dest = CGImageDestinationCreateWithData(data, UTType.png.identifier as CFString, 1, nil)!
    CGImageDestinationAddImage(dest, ctx.makeImage()!, nil)
    CGImageDestinationFinalize(dest)
    return data as Data
}

/// Icono completo (con el margen de macOS) a `size` px.
func full(_ size: Int) -> Data {
    let ctx = context(size, size)
    ctx.draw(icon, in: CGRect(x: 0, y: 0, width: size, height: size))
    return png(ctx)
}

/// Solo el cuerpo del icono, a `size` px: se lee mejor en tamaños pequeños. `scale` < 1 deja margen;
/// `background` rellena el fondo (iOS y Android no admiten transparencia en esos iconos).
func tile(_ size: Int, scale: CGFloat = 1, background: CGColor? = nil) -> Data {
    let ctx = context(size, size)
    if let bg = background { ctx.setFillColor(bg); ctx.fill(CGRect(x: 0, y: 0, width: size, height: size)) }
    let s = CGFloat(size), k = s * scale / body.width     // píxeles de salida por píxel del original
    let rect = CGRect(x: (s - s * scale) / 2 - body.minX * k, y: (s - s * scale) / 2 - body.minY * k,
                      width: 1024 * k, height: 1024 * k)
    ctx.draw(icon, in: rect)
    return png(ctx)
}

/// ICO con PNG embebidos (admitido por todos los navegadores actuales).
func ico(_ images: [(Int, Data)]) -> Data {
    var d = Data()
    func u16(_ v: Int) { d.append(contentsOf: [UInt8(v & 0xFF), UInt8((v >> 8) & 0xFF)]) }
    func u32(_ v: Int) { u16(v & 0xFFFF); u16(v >> 16) }
    u16(0); u16(1); u16(images.count)
    var offset = 6 + 16 * images.count
    for (size, data) in images {
        d.append(UInt8(size)); d.append(UInt8(size)); d.append(0); d.append(0)
        u16(1); u16(32); u32(data.count); u32(offset); offset += data.count
    }
    for (_, data) in images { d.append(data) }
    return d
}

/// Imagen social (Open Graph y Twitter), 1200 × 630: icono a la izquierda y texto a la derecha.
func social() -> Data {
    let (w, h) = (1200, 630)
    let ctx = context(w, h)
    ctx.setFillColor(ink); ctx.fill(CGRect(x: 0, y: 0, width: w, height: h))
    ctx.draw(icon, in: CGRect(x: 40, y: (CGFloat(h) - 480) / 2, width: 480, height: 480))
    NSGraphicsContext.current = NSGraphicsContext(cgContext: ctx, flipped: false)
    func text(_ s: String, _ size: CGFloat, _ weight: NSFont.Weight, _ alpha: CGFloat, _ y: CGFloat) {
        NSAttributedString(string: s, attributes: [
            .font: NSFont.systemFont(ofSize: size, weight: weight),
            .foregroundColor: NSColor(white: 1, alpha: alpha),
            .kern: size * -0.01,
        ]).draw(at: CGPoint(x: 560, y: y))
    }
    text("macOS apps", 100, .heavy, 1, 300)
    text("Iván Amat", 48, .semibold, 0.9, 232)
    text("ivanamat.github.io/macos", 30, .regular, 0.7, 150)
    NSGraphicsContext.current = nil
    return png(ctx)
}

var written = 0
func save(_ data: Data, _ rel: String) {
    let url = brand.appendingPathComponent(rel)
    try! FileManager.default.createDirectory(at: url.deletingLastPathComponent(), withIntermediateDirectories: true)
    try! data.write(to: url); written += 1
}

for size in [64, 128, 256, 512, 1024] { save(full(size), "png/logo-\(size).png") }
for size in [16, 32, 48, 64, 128] { save(tile(size), "png/logo-tile-\(size).png") }
save(ico([16, 32, 48].map { ($0, tile($0)) }), "favicon/favicon.ico")
save(tile(32), "favicon/favicon-32.png")
save(tile(180, background: brandRed), "favicon/apple-touch-icon.png")
save(tile(192), "favicon/icon-192.png")
save(tile(512), "favicon/icon-512.png")
save(tile(512, scale: 0.8, background: brandRed), "favicon/icon-maskable-512.png")
save(social(), "social/og-image.png")
print("Generados \(written) archivos en assets/brand/ a partir de source/app-icon-1024.png")
