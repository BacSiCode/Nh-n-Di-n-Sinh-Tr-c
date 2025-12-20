module.exports = [
"[project]/lib/utils.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cn",
    ()=>cn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/clsx/dist/clsx.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/tailwind-merge/dist/bundle-mjs.mjs [app-ssr] (ecmascript)");
;
;
function cn(...inputs) {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$tailwind$2d$merge$2f$dist$2f$bundle$2d$mjs$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["twMerge"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$clsx$2f$dist$2f$clsx$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["clsx"])(inputs));
}
}),
"[project]/components/ui/card.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Card",
    ()=>Card
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
const Card = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, ...props }, ref)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])("rounded-lg border bg-card text-card-foreground shadow-sm", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/card.tsx",
        lineNumber: 5,
        columnNumber: 3
    }, ("TURBOPACK compile-time value", void 0)));
Card.displayName = "Card";
;
}),
"[project]/components/ui/button.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Button",
    ()=>Button,
    "buttonVariants",
    ()=>buttonVariants
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@radix-ui/react-slot/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/class-variance-authority/dist/index.mjs [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/utils.ts [app-ssr] (ecmascript)");
;
;
;
;
;
const buttonVariants = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$class$2d$variance$2d$authority$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cva"])("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
});
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["forwardRef"](({ className, variant, size, asChild = false, ...props }, ref)=>{
    const Comp = asChild ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$radix$2d$ui$2f$react$2d$slot$2f$dist$2f$index$2e$mjs__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Slot"] : "button";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Comp, {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$utils$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["cn"])(buttonVariants({
            variant,
            size,
            className
        })),
        ref: ref,
        ...props
    }, void 0, false, {
        fileName: "[project]/components/ui/button.tsx",
        lineNumber: 42,
        columnNumber: 7
    }, ("TURBOPACK compile-time value", void 0));
});
Button.displayName = "Button";
;
}),
"[project]/app/page.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/script.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@vladmandic/face-api/dist/face-api.esm.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/card.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/ui/button.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
function dist(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y);
}
function mean(arr) {
    if (!arr.length) return 0;
    return arr.reduce((s, v)=>s + v, 0) / arr.length;
}
function std(arr) {
    if (arr.length < 2) return 0;
    const m = mean(arr);
    const v = arr.reduce((s, x)=>s + (x - m) * (x - m), 0) / (arr.length - 1);
    return Math.sqrt(v);
}
function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
}
function pickChallenge() {
    const all = [
        "MOUTH",
        "TURN_LEFT",
        "TURN_RIGHT"
    ];
    return all[Math.floor(Math.random() * all.length)];
}
function challengeText(c) {
    if (c === "MOUTH") return "Thử thách: Đổi khẩu hình miệng (mở rồi đóng)";
    if (c === "TURN_LEFT") return "Thử thách: Quay đầu sang trái";
    return "Thử thách: Quay đầu sang phải";
}
function computeEAR(eye) {
    const A = dist(eye[1], eye[5]);
    const B = dist(eye[2], eye[4]);
    const C = dist(eye[0], eye[3]);
    return (A + B) / (2 * C);
}
function computeMAR(mouth) {
    return (dist(mouth[13], mouth[19]) + dist(mouth[14], mouth[18]) + dist(mouth[15], mouth[17])) / (3 * dist(mouth[12], mouth[16]));
}
function approxYaw(noseTip, leftEye, rightEye) {
    const lc = {
        x: (leftEye[0].x + leftEye[3].x) / 2,
        y: (leftEye[0].y + leftEye[3].y) / 2
    };
    const rc = {
        x: (rightEye[0].x + rightEye[3].x) / 2,
        y: (rightEye[0].y + rightEye[3].y) / 2
    };
    const mid = {
        x: (lc.x + rc.x) / 2,
        y: (lc.y + rc.y) / 2
    };
    const eyeD = Math.max(1e-6, dist(lc, rc));
    return clamp((noseTip.x - mid.x) / eyeD, -1, 1);
}
function analyzeSpoofingOpenCV(cv, ctx, box) {
    try {
        if (!cv || !cv.Mat) return 0;
        const imgData = ctx.getImageData(box.x, box.y, box.width, box.height);
        const src = cv.matFromImageData(imgData);
        const rgb = new cv.Mat();
        const hsv = new cv.Mat();
        cv.cvtColor(src, rgb, cv.COLOR_RGBA2RGB);
        cv.cvtColor(rgb, hsv, cv.COLOR_RGB2HSV);
        const channels = new cv.MatVector();
        cv.split(hsv, channels);
        const h = channels.get(0);
        const s = channels.get(1);
        const v = channels.get(2);
        let fakeScore = 0;
        // A. Brightness bất thường (màn hình thường sáng đều)
        const meanV = cv.mean(v)[0];
        if (meanV > 190) fakeScore += 0.35;
        // B. Glare / cháy sáng
        const maskGlare = new cv.Mat();
        cv.threshold(v, maskGlare, 245, 255, cv.THRESH_BINARY);
        const glareRatio = cv.countNonZero(maskGlare) / (box.width * box.height);
        if (glareRatio > 0.005) fakeScore += 0.45;
        // C. Laplacian variance (mất chi tiết tần số cao)
        const gray = new cv.Mat();
        cv.cvtColor(src, gray, cv.COLOR_RGBA2GRAY);
        const lap = new cv.Mat();
        cv.Laplacian(gray, lap, cv.CV_64F);
        const meanMat = new cv.Mat();
        const stdMat = new cv.Mat();
        cv.meanStdDev(lap, meanMat, stdMat);
        const lapVar = Math.pow(stdMat.data64F[0], 2);
        if (lapVar < 70) fakeScore += 0.20;
        // D. Gray std quá thấp (ảnh phẳng/đều)
        const meanGray = new cv.Mat();
        const stdGray = new cv.Mat();
        cv.meanStdDev(gray, meanGray, stdGray);
        const gStd = stdGray.data64F[0];
        if (gStd < 35) fakeScore += 0.10;
        // E. Saturation bất thường (màn hình/ảnh in có xu hướng bão hoà khác)
        const meanS = cv.mean(s)[0];
        if (meanS > 110 && meanV > 170) fakeScore += 0.10;
        // Cleanup
        src.delete();
        rgb.delete();
        hsv.delete();
        channels.delete();
        h.delete();
        s.delete();
        v.delete();
        maskGlare.delete();
        gray.delete();
        lap.delete();
        meanMat.delete();
        stdMat.delete();
        meanGray.delete();
        stdGray.delete();
        return Math.min(1, fakeScore);
    } catch  {
        return 0;
    }
}
function Page() {
    const videoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const canvasRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const running = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const cvRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Spoof smoothing + hysteresis
    const spoofEma = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const spoofHighFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Motion hint smoothing (để mượt)
    const motionEyeEma = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const motionMouthEma = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const motionLabel = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])("");
    const motionLastActiveAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Blink robust state
    const blinkClosedFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const blinkDetectedAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [loadStatus, setLoadStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        faceApi: false,
        openCv: false,
        error: ""
    });
    const [status, setStatus] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("IDLE");
    const [phase, setPhase] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("LOAD_CV");
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("Đang khởi tạo...");
    const [ear, setEar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [mar, setMar] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [spoofScore, setSpoofScore] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [moveNote, setMoveNote] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const lastMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])("");
    const setMessageSafe = (msg)=>{
        if (lastMsg.current !== msg) {
            lastMsg.current = msg;
            setMessage(msg);
        }
    };
    const lastMoveMsg = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])("");
    const setMoveNoteSafe = (msg)=>{
        if (lastMoveMsg.current !== msg) {
            lastMoveMsg.current = msg;
            setMoveNote(msg);
        }
    };
    const lastProcess = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const faceInsideSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const faceLostSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const outOfGuideSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const calStartedAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const challengeLocked = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const fastSpoofFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const stillFaceSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastCenter = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const lastLandmarks = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const relMotionEma = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const positionSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const mouthOpenFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const mouthCloseFrames = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const calEar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const calMar = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const earMean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const earStd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const marMean = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    const marStd = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(0);
    // Hist windows
    const marHist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const earHist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const centerHist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const yawHist = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const lastLiveActionAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Precheck: blink OR mouth-open-close để bắt đầu
    const precheckDone = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const preEarWin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const preMarWin = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])([]);
    const preBlinkClosed = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const preMouthOpen = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    const challenge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])("MOUTH");
    const challengeSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    // Replay/static suspicion
    const staticSince = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const initSystem = async ()=>{
            try {
                const modelPath = "/models";
                await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nets"].tinyFaceDetector.loadFromUri(modelPath);
                await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["nets"].faceLandmark68Net.loadFromUri(modelPath);
                setLoadStatus((prev)=>({
                        ...prev,
                        faceApi: true
                    }));
                const checkCv = setInterval(()=>{
                    if (window.cv && window.cv.Mat) {
                        cvRef.current = window.cv;
                        setLoadStatus((prev)=>({
                                ...prev,
                                openCv: true
                            }));
                        clearInterval(checkCv);
                    }
                }, 500);
            } catch  {
                setLoadStatus((prev)=>({
                        ...prev,
                        error: "LỖI: Không tìm thấy file trong public/models. Hãy kiểm tra lại tên file."
                    }));
            }
        };
        initSystem();
    }, []);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (loadStatus.faceApi && loadStatus.openCv) {
            setPhase("POSITION");
            setMessageSafe("Hệ thống sẵn sàng. Nhấn Bắt đầu.");
        }
    }, [
        loadStatus.faceApi,
        loadStatus.openCv
    ]);
    const stop = ()=>{
        running.current = false;
        setStatus("IDLE");
        setPhase("POSITION");
        setMessageSafe("Đã dừng");
        setMoveNote("");
        const s = videoRef.current?.srcObject;
        s?.getTracks().forEach((t)=>t.stop());
    };
    const end = (finalStatus, msg)=>{
        running.current = false;
        setStatus(finalStatus);
        setMessageSafe(msg);
        const s = videoRef.current?.srcObject;
        s?.getTracks().forEach((t)=>t.stop());
    };
    const start = async ()=>{
        if (!loadStatus.faceApi || !loadStatus.openCv) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                video: {
                    facingMode: "user",
                    width: {
                        ideal: 640
                    },
                    height: {
                        ideal: 480
                    }
                },
                audio: false
            });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
                await videoRef.current.play();
            }
            running.current = true;
            setStatus("RUNNING");
            setPhase("POSITION");
            setMessageSafe("Đưa khuôn mặt vào khung");
            setEar(0);
            setMar(0);
            setSpoofScore(0);
            setMoveNote("");
            spoofEma.current = 0;
            spoofHighFrames.current = 0;
            motionEyeEma.current = 0;
            motionMouthEma.current = 0;
            motionLabel.current = "";
            motionLastActiveAt.current = null;
            blinkClosedFrames.current = 0;
            blinkDetectedAt.current = null;
            faceInsideSince.current = null;
            faceLostSince.current = null;
            lastLiveActionAt.current = null;
            outOfGuideSince.current = null;
            calStartedAt.current = null;
            challengeLocked.current = false;
            fastSpoofFrames.current = 0;
            stillFaceSince.current = null;
            lastCenter.current = null;
            lastLandmarks.current = null;
            relMotionEma.current = 0;
            positionSince.current = null;
            mouthOpenFrames.current = 0;
            mouthCloseFrames.current = 0;
            calEar.current = [];
            calMar.current = [];
            earMean.current = 0;
            earStd.current = 0;
            marMean.current = 0;
            marStd.current = 0;
            marHist.current = [];
            earHist.current = [];
            centerHist.current = [];
            yawHist.current = [];
            precheckDone.current = false;
            preEarWin.current = [];
            preMarWin.current = [];
            preBlinkClosed.current = false;
            preMouthOpen.current = false;
            challenge.current = "MOUTH";
            challengeSince.current = null;
            staticSince.current = null;
            tick();
        } catch  {
            setMessageSafe("Lỗi: Không thể bật Camera");
        }
    };
    const tick = async ()=>{
        if (!running.current || !videoRef.current || !canvasRef.current) return;
        const now = Date.now();
        if (now - lastProcess.current < 80) {
            requestAnimationFrame(tick);
            return;
        }
        lastProcess.current = now;
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d", {
            willReadFrequently: true
        });
        if (!ctx) return;
        canvas.width = video.clientWidth;
        canvas.height = video.clientHeight;
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const guide = {
            x: canvas.width * 0.25,
            y: canvas.height * 0.15,
            w: canvas.width * 0.5,
            h: canvas.height * 0.6
        };
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 2;
        ctx.strokeRect(guide.x, guide.y, guide.w, guide.h);
        const det = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["detectSingleFace"](video, new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["TinyFaceDetectorOptions"]({
            inputSize: 224,
            scoreThreshold: 0.5
        })).withFaceLandmarks();
        if (!det) {
            if (!faceLostSince.current) faceLostSince.current = now;
            if (phase === "LIVENESS") {
                if (now - (faceLostSince.current || now) > 2000) {
                    end("FAKE", "Mất khuôn mặt quá lâu. Vui lòng thử lại.");
                    return;
                }
                setMessageSafe("Mất khuôn mặt tạm thời, đưa mặt lại vào khung");
                requestAnimationFrame(tick);
                return;
            }
            if (now - (faceLostSince.current || now) > 1000) {
                setPhase("POSITION");
                precheckDone.current = false;
                setMessageSafe("Không tìm thấy khuôn mặt");
            }
            requestAnimationFrame(tick);
            return;
        }
        faceLostSince.current = null;
        const { box } = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$vladmandic$2f$face$2d$api$2f$dist$2f$face$2d$api$2e$esm$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["resizeResults"](det, {
            width: canvas.width,
            height: canvas.height
        }).detection;
        const cx = box.x + box.width / 2;
        const cy = box.y + box.height / 2;
        const inside = cx > guide.x + guide.w * 0.1 && cx < guide.x + guide.w * 0.9 && cy > guide.y + guide.h * 0.1 && cy < guide.y + guide.h * 0.9;
        ctx.strokeStyle = inside ? "#00ff00" : "#ff0000";
        ctx.lineWidth = 3;
        ctx.strokeRect(box.x, box.y, box.width, box.height);
        if (!inside) {
            if (!outOfGuideSince.current) outOfGuideSince.current = now;
            if (phase === "CALIBRATING" || phase === "LIVENESS") {
                if (now - (outOfGuideSince.current || now) > 1500) {
                    end("FAKE", "Khuôn mặt ra khỏi khung quá lâu. Vui lòng thử lại.");
                    return;
                }
                setMessageSafe("Giữ khuôn mặt trong khung");
                requestAnimationFrame(tick);
                return;
            }
            setMessageSafe("Đưa mặt vào giữa khung");
            faceInsideSince.current = null;
            requestAnimationFrame(tick);
            return;
        }
        outOfGuideSince.current = null;
        if (!faceInsideSince.current) faceInsideSince.current = now;
        const stable = now - faceInsideSince.current > 500;
        if (phase === "POSITION" && stable && !positionSince.current) positionSince.current = now;
        // --- Anti-spoof (OpenCV) + smoothing ---
        let spoofRaw = 0;
        if (stable && loadStatus.openCv) spoofRaw = analyzeSpoofingOpenCV(cvRef.current, ctx, box);
        // FAST SPOOF: nếu spoofRaw rất cao (ảnh/màn hình rõ ràng) thì chặn cực nhanh
        if (spoofRaw > 0.85) fastSpoofFrames.current += 1;
        else fastSpoofFrames.current = Math.max(0, fastSpoofFrames.current - 1);
        // 2 frame liên tiếp (~160ms) là đủ để chặn
        if (fastSpoofFrames.current >= 2) {
            end("FAKE", "Phát hiện giả mạo (ảnh/màn hình) - FAST");
            return;
        }
        const spoofAlpha = 0.30;
        spoofEma.current = spoofAlpha * spoofRaw + (1 - spoofAlpha) * spoofEma.current;
        const spoof = clamp(spoofEma.current, 0, 1);
        setSpoofScore(spoof);
        const HARD_THR = 0.78;
        if (spoof > HARD_THR) spoofHighFrames.current += 1;
        else spoofHighFrames.current = Math.max(0, spoofHighFrames.current - 1);
        // Chặn mượt: yêu cầu liên tiếp nhiều frame
        if (spoofHighFrames.current >= 7) {
            end("FAKE", "Phát hiện giả mạo: Nghi ngờ màn hình/ảnh");
            return;
        }
        // --- Feature extraction ---
        const lEye = det.landmarks.getLeftEye();
        const rEye = det.landmarks.getRightEye();
        const mouth = det.landmarks.getMouth();
        const nose = det.landmarks.getNose();
        const noseTip = nose[3] || nose[Math.floor(nose.length / 2)];
        const yaw = approxYaw(noseTip, lEye, rEye);
        const e = (computeEAR(lEye) + computeEAR(rEye)) / 2;
        const m = computeMAR(mouth);
        setEar(e);
        setMar(m);
        // --- Kiểm tra "khuôn mặt trong khung xanh" có cử động thật hay không ---
        // Mục tiêu: nếu chỉ là ảnh tĩnh (dù điện thoại có rung/di chuyển nhẹ) thì landmark tương đối quanh tâm mặt gần như không đổi.
        // Ta đo "chuyển động tương đối" = độ lệch trung bình của (landmark - center) giữa 2 frame, chuẩn hoá theo kích thước mặt.
        const lm = det.landmarks.positions.map((p)=>({
                x: p.x,
                y: p.y
            }));
        const center = {
            x: cx,
            y: cy
        };
        if (lastCenter.current && lastLandmarks.current && lastLandmarks.current.length === lm.length) {
            const prevC = lastCenter.current;
            const prevL = lastLandmarks.current;
            let sum = 0;
            for(let i = 0; i < lm.length; i++){
                const dx = lm[i].x - center.x - (prevL[i].x - prevC.x);
                const dy = lm[i].y - center.y - (prevL[i].y - prevC.y);
                sum += Math.hypot(dx, dy);
            }
            // chuẩn hoá theo chiều rộng mặt để độc lập khoảng cách camera
            const relMotion = sum / lm.length / Math.max(1, box.width);
            const relAlpha = 0.25;
            relMotionEma.current = relAlpha * relMotion + (1 - relAlpha) * relMotionEma.current;
            // ngưỡng: càng nhỏ càng "đứng hình"
            const STILL_ON = 0.0023;
            const STILL_OFF = 0.0032;
            // Bổ sung: nếu EAR/MAR/yaw gần như không đổi trong thời gian dài => đứng hình
            const earAmpWin = earHist.current.length > 6 ? Math.max(...earHist.current) - Math.min(...earHist.current) : 0;
            const marAmpWin = marHist.current.length > 6 ? Math.max(...marHist.current) - Math.min(...marHist.current) : 0;
            const yawSpanWin = yawHist.current.length > 6 ? Math.max(...yawHist.current) - Math.min(...yawHist.current) : 0;
            const bioStill = earAmpWin < 0.010 && marAmpWin < 0.020 && yawSpanWin < 0.050;
            const isStill = bioStill || relMotionEma.current < (stillFaceSince.current ? STILL_OFF : STILL_ON);
            if (isStill) {
                if (!stillFaceSince.current) stillFaceSince.current = now;
            } else {
                stillFaceSince.current = null;
            }
            // Cảnh báo và chặn: nếu giữ cùng 1 khuôn gần như bất động quá lâu thì coi là nghi ảnh tĩnh / replay
            if (stable && stillFaceSince.current) {
                const dt = now - stillFaceSince.current;
                // chỉ cảnh báo trong UI trước
                if (dt > 1500 && dt <= 3500) {
                    // không đổi phase để tránh "nhảy", chỉ nhắc
                    setMessageSafe("Cảnh báo: Khuôn mặt trong khung không cử động (mắt/miệng). Vui lòng đổi khẩu hình.");
                }
                // chặn sớm nếu kéo dài (đặc biệt khi spoof đã cao)
                if (dt > 3500 && spoof > 0.35 || dt > 7000) {
                    end("FAKE", "Phát hiện giả mạo: Khuôn mặt trong khung đứng yên quá lâu");
                    return;
                }
            }
        }
        lastCenter.current = center;
        lastLandmarks.current = lm;
        earHist.current.push(e);
        if (earHist.current.length > 18) earHist.current.shift();
        marHist.current.push(m);
        if (marHist.current.length > 18) marHist.current.shift();
        centerHist.current.push({
            x: cx,
            y: cy
        });
        if (centerHist.current.length > 12) centerHist.current.shift();
        yawHist.current.push(yaw);
        if (yawHist.current.length > 12) yawHist.current.shift();
        const earAmp = earHist.current.length > 6 ? Math.max(...earHist.current) - Math.min(...earHist.current) : 0;
        const marAmp = marHist.current.length > 6 ? Math.max(...marHist.current) - Math.min(...marHist.current) : 0;
        const faceMove = centerHist.current.length > 5 ? Math.hypot(centerHist.current.at(-1).x - centerHist.current[0].x, centerHist.current.at(-1).y - centerHist.current[0].y) : 0;
        // --- Motion note (mượt) bằng EMA + hysteresis ---
        // EMA trên amplitude để tránh nhảy dòng
        const motionAlpha = 0.22;
        motionEyeEma.current = motionAlpha * earAmp + (1 - motionAlpha) * motionEyeEma.current;
        motionMouthEma.current = motionAlpha * marAmp + (1 - motionAlpha) * motionMouthEma.current;
        const EYE_ON = 0.022;
        const EYE_OFF = 0.015;
        const MOUTH_ON = 0.040;
        const MOUTH_OFF = 0.028;
        const eyeActive = motionEyeEma.current > (motionLabel.current.includes("mắt") ? EYE_OFF : EYE_ON);
        const mouthActive = motionMouthEma.current > (motionLabel.current.includes("miệng") ? MOUTH_OFF : MOUTH_ON);
        let nextLabel = "";
        if (eyeActive) nextLabel = "mắt";
        if (mouthActive) nextLabel = nextLabel ? "mắt + miệng" : "miệng";
        if (nextLabel) {
            motionLastActiveAt.current = now;
            motionLabel.current = nextLabel;
            setMoveNoteSafe(`Phát hiện chuyển động: ${nextLabel}`);
        } else {
            // Giữ note thêm 700ms sau lần active cuối để mượt
            if (motionLastActiveAt.current && now - motionLastActiveAt.current > 700) {
                motionLabel.current = "";
                motionLastActiveAt.current = null;
                setMoveNoteSafe("");
            }
        }
        // --- POSITION phase: cho phép blink OR mouth-open-close ---
        if (phase === "POSITION") {
            if (!stable) {
                setMessageSafe("Giữ yên khuôn mặt...");
                requestAnimationFrame(tick);
                return;
            }
            preEarWin.current.push(e);
            if (preEarWin.current.length > 12) preEarWin.current.shift();
            preMarWin.current.push(m);
            if (preMarWin.current.length > 12) preMarWin.current.shift();
            const earBase = mean(preEarWin.current);
            const marBase = mean(preMarWin.current);
            // Mouth open-close (debounce: phải giữ mở/đóng vài frame để tránh noise)
            const mouthOpenThr = Math.max(marBase * 1.28, marBase + 0.06);
            const mouthCloseThr = Math.max(marBase * 1.12, marBase + 0.03);
            if (m > mouthOpenThr) {
                mouthOpenFrames.current += 1;
                mouthCloseFrames.current = 0;
            } else if (m < mouthCloseThr) {
                mouthCloseFrames.current += 1;
                mouthOpenFrames.current = 0;
            } else {
                // vùng trung tính
                mouthOpenFrames.current = Math.max(0, mouthOpenFrames.current - 1);
                mouthCloseFrames.current = Math.max(0, mouthCloseFrames.current - 1);
            }
            // yêu cầu: mở >=2 frame rồi đóng >=2 frame
            if (!preMouthOpen.current && mouthOpenFrames.current >= 2) preMouthOpen.current = true;
            if (preMouthOpen.current && mouthCloseFrames.current >= 2) {
                precheckDone.current = true;
                preMouthOpen.current = false;
                mouthOpenFrames.current = 0;
                mouthCloseFrames.current = 0;
            }
            // Nếu không có hành vi sống trong POSITION quá lâu => coi là ảnh tĩnh / replay
            if (positionSince.current && now - positionSince.current > 6000) {
                end("FAKE", "Không có chuyển động nghi ảnh tĩnh/màn hình");
                return;
            }
            if (!precheckDone.current) {
                setMessageSafe("Mở miệng rồi đóng lại để bắt đầu");
            } else {
                setPhase("CALIBRATING");
                setMessageSafe("Đang hiệu chuẩn...");
                calStartedAt.current = null;
                calEar.current = [];
                calMar.current = [];
            }
            requestAnimationFrame(tick);
            return;
        }
        // --- CALIBRATING phase ---
        if (phase === "CALIBRATING") {
            if (!calStartedAt.current) calStartedAt.current = now;
            calEar.current.push(e);
            calMar.current.push(m);
            const MIN_SAMPLES = 12;
            const MIN_TIME_MS = 900;
            if (calEar.current.length < MIN_SAMPLES && now - (calStartedAt.current || now) < MIN_TIME_MS) {
                requestAnimationFrame(tick);
                return;
            }
            earMean.current = mean(calEar.current);
            earStd.current = std(calEar.current);
            marMean.current = mean(calMar.current);
            marStd.current = std(calMar.current);
            staticSince.current = null;
            blinkClosedFrames.current = 0;
            blinkDetectedAt.current = null;
            lastLiveActionAt.current = null;
            // Khóa thử thách: chỉ pick 1 lần / session để tránh "nhảy"
            if (!challengeLocked.current) {
                const c = pickChallenge();
                challenge.current = c;
                challengeLocked.current = true;
                challengeSince.current = now;
            }
            setPhase("LIVENESS");
            setMessageSafe(challengeText(challenge.current));
            requestAnimationFrame(tick);
            return;
        }
        // --- LIVENESS phase ---
        // Robust blink detection (closed >= 2 frames, rồi mở lại)
        const earThr = Math.max(0.1, earMean.current - 2.2 * earStd.current);
        if (e < earThr) blinkClosedFrames.current += 1;
        else {
            if (blinkClosedFrames.current >= 2) {
                blinkDetectedAt.current = now;
                lastLiveActionAt.current = now;
            }
            blinkClosedFrames.current = 0;
        }
        // Mouth movement (ưu tiên khẩu hình)
        const lipMove = marAmp > Math.max(0.05, 3 * marStd.current);
        if (lipMove) lastLiveActionAt.current = now;
        // Head movement
        const yawSpan = yawHist.current.length > 6 ? Math.max(...yawHist.current) - Math.min(...yawHist.current) : 0;
        const headTurn = yawSpan > 0.12 || Math.abs(yaw) > 0.18;
        if (headTurn) lastLiveActionAt.current = now;
        // Temporal replay/static suspicion (mượt, tránh false positive)
        const hm = centerHist.current.length > 5 ? Math.hypot(centerHist.current.at(-1).x - centerHist.current[0].x, centerHist.current.at(-1).y - centerHist.current[0].y) : 0;
        const earStdWin = std(earHist.current);
        const marStdWin = std(marHist.current);
        const tooStatic = hm < 1.2 && earStdWin < 0.0032 && marStdWin < 0.0042;
        if (tooStatic && spoof > 0.35) {
            if (!staticSince.current) staticSince.current = now;
        } else {
            staticSince.current = null;
        }
        if (staticSince.current && now - staticSince.current > 1700) {
            end("FAKE", "Nghi ngờ ảnh/video phát lại");
            return;
        }
        const c = challenge.current;
        const turnLeftOk = yaw < -0.18;
        const turnRightOk = yaw > 0.18;
        const smileOk = lipMove // đổi khẩu hình
        ;
        const satisfied = c === "MOUTH" && !!blinkOk || c === "MOUTH" && !!smileOk || c === "TURN_LEFT" && turnLeftOk || c === "TURN_RIGHT" && turnRightOk;
        // Cần có một chút motion để tránh đứng hình
        const hasSomeMotion = hm > 1.8 || Math.abs(yaw) > 0.08 || earAmp > 0.02 || marAmp > 0.03;
        if (satisfied && hasSomeMotion) {
            if (spoof > 0.50) setMessageSafe("Cảnh báo: Nghi ngờ màn hình/ảnh (ánh sáng/texture)");
            else {
                end("REAL", "Xác thực thành công (REAL)");
                return;
            }
        }
        // Timeout challenge
        if (!challengeSince.current) challengeSince.current = now;
        if (now - (challengeSince.current || now) > 7000) {
            end("FAKE", "Hết giờ: Không hoàn thành thử thách");
            return;
        }
        requestAnimationFrame(tick);
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-black text-white flex items-center justify-center p-4",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$script$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                src: "https://cdn.jsdelivr.net/npm/opencv.js@1.2.1/opencv.min.js",
                strategy: "lazyOnload"
            }, void 0, false, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 812,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$card$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Card"], {
                className: "p-6 w-full max-w-2xl bg-zinc-900 border-zinc-800 space-y-4",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-between items-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "text-xl font-bold",
                                children: "Hệ thống phát hiện chuyển động"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 816,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "text-xs space-y-1 text-right font-mono",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: loadStatus.faceApi ? "text-green-400" : "text-yellow-500",
                                        children: [
                                            "FaceAPI (Local): ",
                                            loadStatus.faceApi ? "OK" : "Loading..."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 818,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: loadStatus.openCv ? "text-green-400" : "text-yellow-500",
                                        children: [
                                            "OpenCV (CDN): ",
                                            loadStatus.openCv ? "OK" : "Loading..."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 821,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 817,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 815,
                        columnNumber: 9
                    }, this),
                    loadStatus.error && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-red-900/50 p-4 rounded border border-red-500 text-red-200 text-sm",
                        children: loadStatus.error
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 828,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative rounded bg-black aspect-video border border-zinc-700 overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                                ref: videoRef,
                                className: "absolute inset-0 w-full h-full object-cover scale-x-[-1]",
                                playsInline: true,
                                muted: true
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 834,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("canvas", {
                                ref: canvasRef,
                                className: "absolute inset-0 w-full h-full scale-x-[-1]"
                            }, void 0, false, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 835,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-2 left-2 bg-black/60 p-2 rounded text-xs font-mono",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            "EAR: ",
                                            ear.toFixed(2),
                                            " | MAR: ",
                                            mar.toFixed(2)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 838,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: spoofScore > 0.5 ? "text-red-500 font-bold" : "text-green-400",
                                        children: [
                                            "Spoof Score: ",
                                            (spoofScore * 100).toFixed(0),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 841,
                                        columnNumber: 13
                                    }, this),
                                    moveNote && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-1 text-white/90 text-[11px]",
                                        children: moveNote
                                    }, void 0, false, {
                                        fileName: "[project]/app/page.tsx",
                                        lineNumber: 844,
                                        columnNumber: 26
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/page.tsx",
                                lineNumber: 837,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 833,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-center font-bold text-lg min-h-[30px] text-blue-300",
                        children: message
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 848,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex justify-center gap-4",
                        children: status !== "RUNNING" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            onClick: start,
                            disabled: !loadStatus.faceApi || !loadStatus.openCv,
                            className: "w-full max-w-xs bg-blue-600 hover:bg-blue-700",
                            children: !loadStatus.faceApi || !loadStatus.openCv ? "Đang tải tài nguyên..." : "Bắt đầu định danh"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 852,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$ui$2f$button$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Button"], {
                            variant: "destructive",
                            onClick: stop,
                            children: "Dừng lại"
                        }, void 0, false, {
                            fileName: "[project]/app/page.tsx",
                            lineNumber: 860,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.tsx",
                        lineNumber: 850,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.tsx",
                lineNumber: 814,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.tsx",
        lineNumber: 811,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=_4fdbcb31._.js.map