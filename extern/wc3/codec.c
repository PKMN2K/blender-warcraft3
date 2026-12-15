/* SPDX-License-Identifier: GPL-2.0-or-later */
#include "codec.h"
#include "quickjs.h"
#include <time.h>

/* No QuickJS std/os, file loading, network, or script supplied by the model.
 * Only the bundled, fixed parser is compiled. The input is a data argument. */
static const unsigned char program[] = {
#include "embedded.inc"
};

static int interrupt(JSRuntime *rt, void *opaque)
{
  (void)rt;
  return difftime(time(NULL), *(time_t *)opaque) > 15.0;
}

WC_EXPORT void wc_free(wc_result *out)
{
  free(out->bytes);
  memset(out, 0, sizeof(*out));
}

WC_EXPORT int wc_convert(int mode, const uint8_t *src, size_t size, wc_result *out)
{
  if (mode < 0 || mode > 3 || size > 128U * 1024 * 1024 || !size)
    return wc_fail(out, "Invalid or oversized model");
  JSRuntime *rt = JS_NewRuntime();
  if (!rt) return wc_fail(out, NULL);
  JS_SetMemoryLimit(rt, 384U * 1024 * 1024);
  JS_SetMaxStackSize(rt, 512U * 1024);
  time_t started = time(NULL);
  JS_SetInterruptHandler(rt, interrupt, &started);
  JSContext *cx = JS_NewContext(rt);
  if (!cx) {
    JS_FreeRuntime(rt);
    return wc_fail(out, NULL);
  }
  JSValue ret = JS_Eval(cx, (const char *)program, sizeof(program) - 1,
                        "<wc3codec>", JS_EVAL_TYPE_GLOBAL);
  if (!JS_IsException(ret)) {
    JS_FreeValue(cx, ret);
    JSValue global = JS_GetGlobalObject(cx);
    JSValue fn = JS_GetPropertyStr(cx, global, "convert");
    JSValue argv[2] = {JS_NewInt32(cx, mode),
                      mode == 0 ? JS_NewArrayBufferCopy(cx, src, size) :
                                  JS_NewStringLen(cx, (const char *)src, size)};
    ret = JS_IsException(argv[1]) ? JS_EXCEPTION : JS_Call(cx, fn, JS_UNDEFINED, 2, argv);
    JS_FreeValue(cx, argv[1]);
    JS_FreeValue(cx, fn);
    JS_FreeValue(cx, global);
  }
  if (JS_IsException(ret)) {
    JSValue error = JS_GetException(cx);
    const char *message = JS_ToCString(cx, error);
    wc_fail(out, message);
    if (message) JS_FreeCString(cx, message);
    JS_FreeValue(cx, error);
  }
  else {
    size_t count = 0;
    const uint8_t *bytes = mode == 2 ? JS_GetArrayBuffer(cx, &count, ret) :
                                      (const uint8_t *)JS_ToCStringLen(cx, &count, ret);
    if (bytes && count && (out->bytes = malloc(count))) {
      memcpy(out->bytes, bytes, count);
      out->size = count;
    }
    else wc_fail(out, "Could not serialize model");
    if (mode != 2 && bytes) JS_FreeCString(cx, (const char *)bytes);
  }
  JS_FreeValue(cx, ret);
  JS_FreeContext(cx);
  JS_FreeRuntime(rt);
  return out->bytes != NULL;
}
