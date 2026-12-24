// Canvas encoders default to a screen density. Attach the intended print density
// without resampling or re-encoding the exported photo.
export async function setPrintDensity(blob: Blob, dpi: number): Promise<Blob> {
  const data = new Uint8Array(await blob.arrayBuffer())
  const view = new DataView(data.buffer)
  if (blob.type === 'image/jpeg' && view.getUint16(0) === 0xffd8) {
    if (view.getUint16(2) === 0xffe0 && view.getUint32(6) === 0x4a464946) {
      data[13] = 1
      view.setUint16(14, dpi)
      view.setUint16(16, dpi)
      return new Blob([data], { type: blob.type })
    }
    const jfif = new Uint8Array([0xff, 0xe0, 0, 16, 74, 70, 73, 70, 0, 1, 1, 1, dpi >> 8, dpi, dpi >> 8, dpi, 0, 0])
    return new Blob([data.subarray(0, 2), jfif, data.subarray(2)], { type: blob.type })
  }
  if (blob.type !== 'image/png' || view.getUint32(0) !== 0x89504e47) return blob

  // pHYs stores pixels per metre. Its CRC covers the type and payload only.
  const chunk = new Uint8Array(21)
  const fields = new DataView(chunk.buffer)
  fields.setUint32(0, 9)
  fields.setUint32(4, 0x70485973)
  fields.setUint32(8, Math.round(dpi / 0.0254))
  fields.setUint32(12, Math.round(dpi / 0.0254))
  chunk[16] = 1
  let crc = 0xffffffff
  for (const byte of chunk.subarray(4, 17)) {
    crc ^= byte
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0)
  }
  fields.setUint32(17, ~crc)
  for (let offset = 8; offset + 12 <= data.length; ) {
    const type = view.getUint32(offset + 4)
    const end = offset + 12 + view.getUint32(offset)
    // Replace an existing pHYs or insert before IDAT.
    if (type === 0x70485973 || type === 0x49444154) {
      return new Blob([data.subarray(0, offset), chunk, data.subarray(type === 0x70485973 ? end : offset)], { type: blob.type })
    }
    offset = end
  }
  return blob
}
