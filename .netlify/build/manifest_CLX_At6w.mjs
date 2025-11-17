import '@astrojs/internal-helpers/path';
import '@astrojs/internal-helpers/remote';
import { N as NOOP_MIDDLEWARE_HEADER, h as decodeKey } from './chunks/astro/server_l1fuOFJt.mjs';
import 'clsx';
import 'cookie';
import 'es-module-lexer';
import 'html-escaper';

const NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
  const response = await next();
  response.headers.set(NOOP_MIDDLEWARE_HEADER, "true");
  return response;
};

const codeToStatusMap = {
  // Implemented from IANA HTTP Status Code Registry
  // https://www.iana.org/assignments/http-status-codes/http-status-codes.xhtml
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  PAYMENT_REQUIRED: 402,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  NOT_ACCEPTABLE: 406,
  PROXY_AUTHENTICATION_REQUIRED: 407,
  REQUEST_TIMEOUT: 408,
  CONFLICT: 409,
  GONE: 410,
  LENGTH_REQUIRED: 411,
  PRECONDITION_FAILED: 412,
  CONTENT_TOO_LARGE: 413,
  URI_TOO_LONG: 414,
  UNSUPPORTED_MEDIA_TYPE: 415,
  RANGE_NOT_SATISFIABLE: 416,
  EXPECTATION_FAILED: 417,
  MISDIRECTED_REQUEST: 421,
  UNPROCESSABLE_CONTENT: 422,
  LOCKED: 423,
  FAILED_DEPENDENCY: 424,
  TOO_EARLY: 425,
  UPGRADE_REQUIRED: 426,
  PRECONDITION_REQUIRED: 428,
  TOO_MANY_REQUESTS: 429,
  REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
  UNAVAILABLE_FOR_LEGAL_REASONS: 451,
  INTERNAL_SERVER_ERROR: 500,
  NOT_IMPLEMENTED: 501,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504,
  HTTP_VERSION_NOT_SUPPORTED: 505,
  VARIANT_ALSO_NEGOTIATES: 506,
  INSUFFICIENT_STORAGE: 507,
  LOOP_DETECTED: 508,
  NETWORK_AUTHENTICATION_REQUIRED: 511
};
Object.entries(codeToStatusMap).reduce(
  // reverse the key-value pairs
  (acc, [key, value]) => ({ ...acc, [value]: key }),
  {}
);

function sanitizeParams(params) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => {
      if (typeof value === "string") {
        return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
      }
      return [key, value];
    })
  );
}
function getParameter(part, params) {
  if (part.spread) {
    return params[part.content.slice(3)] || "";
  }
  if (part.dynamic) {
    if (!params[part.content]) {
      throw new TypeError(`Missing parameter: ${part.content}`);
    }
    return params[part.content];
  }
  return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
  const segmentPath = segment.map((part) => getParameter(part, params)).join("");
  return segmentPath ? "/" + segmentPath : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
  return (params) => {
    const sanitizedParams = sanitizeParams(params);
    let trailing = "";
    if (addTrailingSlash === "always" && segments.length) {
      trailing = "/";
    }
    const path = segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing;
    return path || "/";
  };
}

function deserializeRouteData(rawRouteData) {
  return {
    route: rawRouteData.route,
    type: rawRouteData.type,
    pattern: new RegExp(rawRouteData.pattern),
    params: rawRouteData.params,
    component: rawRouteData.component,
    generate: getRouteGenerator(rawRouteData.segments, rawRouteData._meta.trailingSlash),
    pathname: rawRouteData.pathname || void 0,
    segments: rawRouteData.segments,
    prerender: rawRouteData.prerender,
    redirect: rawRouteData.redirect,
    redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
    fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
      return deserializeRouteData(fallback);
    }),
    isIndex: rawRouteData.isIndex,
    origin: rawRouteData.origin
  };
}

function deserializeManifest(serializedManifest) {
  const routes = [];
  for (const serializedRoute of serializedManifest.routes) {
    routes.push({
      ...serializedRoute,
      routeData: deserializeRouteData(serializedRoute.routeData)
    });
    const route = serializedRoute;
    route.routeData = deserializeRouteData(serializedRoute.routeData);
  }
  const assets = new Set(serializedManifest.assets);
  const componentMetadata = new Map(serializedManifest.componentMetadata);
  const inlinedScripts = new Map(serializedManifest.inlinedScripts);
  const clientDirectives = new Map(serializedManifest.clientDirectives);
  const serverIslandNameMap = new Map(serializedManifest.serverIslandNameMap);
  const key = decodeKey(serializedManifest.key);
  return {
    // in case user middleware exists, this no-op middleware will be reassigned (see plugin-ssr.ts)
    middleware() {
      return { onRequest: NOOP_MIDDLEWARE_FN };
    },
    ...serializedManifest,
    assets,
    componentMetadata,
    inlinedScripts,
    clientDirectives,
    routes,
    serverIslandNameMap,
    key
  };
}

const manifest = deserializeManifest({"hrefRoot":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/","cacheDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/node_modules/.astro/","outDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/dist/","srcDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/src/","publicDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/public/","buildClientDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/dist/","buildServerDir":"file:///C:/Users/kend_/Documents/Web%20Development/Electro%20Electricity/.netlify/build/","adapterName":"@astrojs/netlify","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/?$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","_meta":{"trailingSlash":"ignore"}}},{"file":"privacy/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/privacy","isIndex":false,"type":"page","pattern":"^\\/privacy\\/?$","segments":[[{"content":"privacy","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/privacy.astro","pathname":"/privacy","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"terms/index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/terms","isIndex":false,"type":"page","pattern":"^\\/terms\\/?$","segments":[[{"content":"terms","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/terms.astro","pathname":"/terms","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}},{"file":"index.html","links":[],"scripts":[],"styles":[],"routeData":{"route":"/","isIndex":true,"type":"page","pattern":"^\\/$","segments":[],"params":[],"component":"src/pages/index.astro","pathname":"/","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"ignore"}}}],"base":"/","trailingSlash":"ignore","compressHTML":true,"componentMetadata":[["C:/Users/kend_/Documents/Web Development/Electro Electricity/src/pages/index.astro",{"propagation":"none","containsHead":true}],["C:/Users/kend_/Documents/Web Development/Electro Electricity/src/pages/privacy.astro",{"propagation":"none","containsHead":true}],["C:/Users/kend_/Documents/Web Development/Electro Electricity/src/pages/terms.astro",{"propagation":"none","containsHead":true}]],"renderers":[],"clientDirectives":[["idle","(()=>{var l=(n,t)=>{let i=async()=>{await(await n())()},e=typeof t.value==\"object\"?t.value:void 0,s={timeout:e==null?void 0:e.timeout};\"requestIdleCallback\"in window?window.requestIdleCallback(i,s):setTimeout(i,s.timeout||200)};(self.Astro||(self.Astro={})).idle=l;window.dispatchEvent(new Event(\"astro:idle\"));})();"],["load","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).load=e;window.dispatchEvent(new Event(\"astro:load\"));})();"],["media","(()=>{var n=(a,t)=>{let i=async()=>{await(await a())()};if(t.value){let e=matchMedia(t.value);e.matches?i():e.addEventListener(\"change\",i,{once:!0})}};(self.Astro||(self.Astro={})).media=n;window.dispatchEvent(new Event(\"astro:media\"));})();"],["only","(()=>{var e=async t=>{await(await t())()};(self.Astro||(self.Astro={})).only=e;window.dispatchEvent(new Event(\"astro:only\"));})();"],["visible","(()=>{var a=(s,i,o)=>{let r=async()=>{await(await s())()},t=typeof i.value==\"object\"?i.value:void 0,c={rootMargin:t==null?void 0:t.rootMargin},n=new IntersectionObserver(e=>{for(let l of e)if(l.isIntersecting){n.disconnect(),r();break}},c);for(let e of o.children)n.observe(e)};(self.Astro||(self.Astro={})).visible=a;window.dispatchEvent(new Event(\"astro:visible\"));})();"]],"entryModules":{"\u0000noop-middleware":"_noop-middleware.mjs","\u0000virtual:astro:actions/noop-entrypoint":"noop-entrypoint.mjs","\u0000@astro-page:src/pages/privacy@_@astro":"pages/privacy.astro.mjs","\u0000@astro-page:src/pages/terms@_@astro":"pages/terms.astro.mjs","\u0000@astro-page:src/pages/index@_@astro":"pages/index.astro.mjs","\u0000@astrojs-ssr-virtual-entry":"entry.mjs","\u0000@astro-renderers":"renderers.mjs","\u0000@astrojs-ssr-adapter":"_@astrojs-ssr-adapter.mjs","\u0000@astrojs-manifest":"manifest_CLX_At6w.mjs","C:/Users/kend_/Documents/Web Development/Electro Electricity/node_modules/unstorage/drivers/netlify-blobs.mjs":"chunks/netlify-blobs_DM36vZAS.mjs","C:/Users/kend_/Documents/Web Development/Electro Electricity/src/components/ContactForm.astro?astro&type=script&index=0&lang.ts":"_astro/ContactForm.astro_astro_type_script_index_0_lang.DirvvTw8.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["C:/Users/kend_/Documents/Web Development/Electro Electricity/src/components/ContactForm.astro?astro&type=script&index=0&lang.ts","const d={name:{required:!0,minLength:2,maxLength:100},email:{required:!0,pattern:/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/},phone:{required:!0,pattern:/^\\(?([0-9]{3})\\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/},serviceDescription:{required:!0,minLength:10,maxLength:500}};function o(e,r){const t=d[e];if(t.required&&!r.trim())return\"This field is required\";if(\"minLength\"in t&&r.trim().length<t.minLength){if(e===\"name\")return\"Name must be at least 2 characters\";if(e===\"serviceDescription\")return\"Please provide at least 10 characters describing your needs\"}if(\"maxLength\"in t&&r.trim().length>t.maxLength)return`Maximum ${t.maxLength} characters allowed`;if(\"pattern\"in t&&!t.pattern.test(r.trim())){if(e===\"email\")return\"Please enter a valid email address\";if(e===\"phone\")return\"Please enter a valid phone number (e.g., 555-123-4567)\"}return null}function a(e,r){const t=document.getElementById(e),n=document.getElementById(`${e}-error`),s=n?.querySelector(\".label-text-alt\");t&&t.classList.add(\"input-error\",\"border-error\"),n&&s&&(s.textContent=r,n.classList.remove(\"hidden\"))}function c(e){const r=document.getElementById(e),t=document.getElementById(`${e}-error`);r&&r.classList.remove(\"input-error\",\"border-error\"),t&&t.classList.add(\"hidden\")}function u(){[\"name\",\"email\",\"phone\",\"serviceDescription\"].forEach(r=>c(r))}function m(e){const r={};return Object.keys(e).forEach(t=>{const n=o(t,e[t]);n&&(r[t]=n)}),r}function l(){const e=document.getElementById(\"contact-form\");e&&e.reset()}function f(){const e=document.getElementById(\"success-message\");e&&(e.classList.remove(\"hidden\"),setTimeout(()=>{e.classList.add(\"hidden\")},1e4))}function g(){const e=document.getElementById(\"error-message\");e&&(e.classList.remove(\"hidden\"),setTimeout(()=>{e.classList.add(\"hidden\")},1e4))}function h(){const e=document.getElementById(\"success-message\"),r=document.getElementById(\"error-message\");e&&e.classList.add(\"hidden\"),r&&r.classList.add(\"hidden\")}async function p(e){e.preventDefault(),h(),u();const r=e.target,t=new FormData(r),n={name:t.get(\"name\"),email:t.get(\"email\"),phone:t.get(\"phone\"),serviceDescription:t.get(\"serviceDescription\")},s=m(n);if(Object.keys(s).length>0){Object.keys(s).forEach(i=>{s[i]&&a(i,s[i])});return}try{l(),f()}catch{g()}}function L(){[\"name\",\"email\",\"phone\",\"serviceDescription\"].forEach(r=>{const t=document.getElementById(r);t&&(t.addEventListener(\"blur\",()=>{const n=o(r,t.value);n?a(r,n):c(r)}),t.addEventListener(\"input\",()=>{const n=document.getElementById(`${r}-error`);n&&!n.classList.contains(\"hidden\")&&(o(r,t.value)||c(r))}))})}document.addEventListener(\"DOMContentLoaded\",()=>{const e=document.getElementById(\"contact-form\");e&&(e.addEventListener(\"submit\",p),L())});"]],"assets":["/_astro/index.TFaCDJlL.css","/_astro/index.CLt2T9xM.css","/favicon.svg","/hero-electrician.svg","/admin/config.yml","/admin/index.html","/privacy/index.html","/terms/index.html","/index.html"],"buildFormat":"directory","checkOrigin":true,"allowedDomains":[],"serverIslandNameMap":[],"key":"nBhYo9hdNffwFYslVPUHfC9ogYJcZjx41uwtsM3qzL8=","sessionConfig":{"driver":"netlify-blobs","options":{"name":"astro-sessions","consistency":"strong"}}});
if (manifest.sessionConfig) manifest.sessionConfig.driverModule = () => import('./chunks/netlify-blobs_DM36vZAS.mjs');

export { manifest };
