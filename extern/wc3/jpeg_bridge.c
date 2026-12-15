/* SPDX-License-Identifier: GPL-2.0-or-later
 * BLP1 JPEG stores untransformed B,G,R,A samples. Avoid CMYK conversion.
 * This software is based in part on the work of the Independent JPEG Group. */
#include "codec.h"
#include "jpeglib.h"
#include <setjmp.h>

typedef struct {
  struct jpeg_error_mgr base;
  jmp_buf recover;
  wc_result *out;
} wc_jerr;

static void failure(j_common_ptr ctx)
{
  wc_jerr *e = (wc_jerr *)ctx->err;
  ctx->err->format_message(ctx, e->out->error);
  longjmp(e->recover, 1);
}
static void configure(j_common_ptr ctx, wc_jerr *e, wc_result *out)
{
  ctx->err = jpeg_std_error(&e->base);
  ctx->err->error_exit = failure;
  e->out = out;
}
static int valid(unsigned w, unsigned h)
{
  return w && h && w <= 8192 && h <= 8192 && (size_t)w * h <= 16777216;
}

WC_EXPORT int wc_jpeg_read(const uint8_t *data, size_t size, unsigned w, unsigned h, wc_result *out)
{
  struct jpeg_decompress_struct ctx = {0};
  wc_jerr err;
  if (!valid(w, h) || !size || size > 134217728) return wc_fail(out, "Invalid JPEG dimensions or size");
  configure((j_common_ptr)&ctx, &err, out);
  if (setjmp(err.recover)) {
    jpeg_destroy_decompress(&ctx);
    return 0;
  }
  jpeg_create_decompress(&ctx);
  jpeg_mem_src(&ctx, data, size);
  jpeg_read_header(&ctx, TRUE);
  int n = ctx.num_components;
  if ((n != 4 && n != 3 && n != 1) || ctx.image_width != w || ctx.image_height != h) {
    jpeg_destroy_decompress(&ctx);
    return wc_fail(out, "JPEG dimensions or channels do not match the BLP header");
  }
  if (n == 4) ctx.jpeg_color_space = ctx.out_color_space = JCS_UNKNOWN;
  else ctx.out_color_space = JCS_RGB;
  jpeg_start_decompress(&ctx);
  out->size = (size_t)w * h * 4;
  out->bytes = malloc(out->size);
  if (!out->bytes) {
    jpeg_destroy_decompress(&ctx);
    return wc_fail(out, NULL);
  }
  while (ctx.output_scanline < h) {
    JSAMPROW row = out->bytes + ctx.output_scanline * w * 4;
    jpeg_read_scanlines(&ctx, &row, 1);
    if (n == 4) {
      for (unsigned i = 0; i < 4*w; i += 4) {
        uint8_t b = row[i];
        row[i] = row[i + 2];
        row[i + 2] = b;
      }
    }
    else {
      for (int x = (int)w - 1; x >= 0; --x) {
        memmove(row+4*x, row+3*x, 3);
        row[4*x+3] = 255;
      }
    }
  }
  jpeg_finish_decompress(&ctx);
  jpeg_destroy_decompress(&ctx);
  return 1;
}

WC_EXPORT int wc_jpeg_write(const uint8_t *bgra, size_t size, unsigned w, unsigned h, int quality,
                            wc_result *out)
{
  if (!valid(w, h) || size != (size_t)w * h * 4) return wc_fail(out, "Invalid BGRA data");
  struct jpeg_compress_struct ctx = {0};
  wc_jerr err;
  configure((j_common_ptr)&ctx, &err, out);
  if (setjmp(err.recover)) {
    jpeg_destroy_compress(&ctx);
    return 0;
  }
  jpeg_create_compress(&ctx);
  jpeg_mem_dest(&ctx, &out->bytes, &out->size);
  ctx.image_width = w;
  ctx.image_height = h;
  ctx.input_components = 4;
  ctx.in_color_space = JCS_UNKNOWN;
  jpeg_set_defaults(&ctx);
  jpeg_set_quality(&ctx, quality, TRUE);
  jpeg_start_compress(&ctx, TRUE);
  while (ctx.next_scanline < h) {
    JSAMPROW row = (JSAMPROW)(bgra + ctx.next_scanline * w * 4);
    jpeg_write_scanlines(&ctx, &row, 1);
  }
  jpeg_finish_compress(&ctx);
  jpeg_destroy_compress(&ctx);
  return 1;
}
