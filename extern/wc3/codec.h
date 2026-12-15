/* SPDX-License-Identifier: GPL-2.0-or-later */
#pragma once
#include <stdlib.h>
#include <stdint.h>
#include <stdio.h>
#include <string.h>
#ifdef _WIN32
#  define WC_EXPORT __declspec(dllexport)
#else
#  define WC_EXPORT __attribute__((visibility("default")))
#endif
/* All returned buffers belong to this library until wc_free. */
typedef struct wc_result {
  uint8_t *bytes;
  size_t size;
  char error[512];
} wc_result;
static inline int wc_fail(wc_result *out, const char *msg)
{
  snprintf(out->error, sizeof(out->error), "%s", msg ? msg : "Out of memory");
  return 0;
}
