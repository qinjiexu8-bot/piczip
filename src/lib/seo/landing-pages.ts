export type LandingPageFaq = {
  question: string;
  answer: string;
};

export type LandingPageTips = {
  title: string;
  items: Array<{
    heading: string;
    body: string;
  }>;
};

export type LandingPageCopy = {
  bullets: string[];
  guideTitle: string;
  guide: string[];
  tipsSection: LandingPageTips;
  faqs: LandingPageFaq[];
};

export const enLandingPages: Record<
  | "compress-jpg"
  | "compress-png"
  | "compress-webp"
  | "compress-image-to-50kb"
  | "compress-image-to-100kb"
  | "compress-image-to-200kb"
  | "compress-image-without-upload"
  | "local-image-compressor"
  | "batch-image-compressor",
  LandingPageCopy
> = {
  "compress-jpg": {
    bullets: [
      "Tuned for camera photos, portraits, and product photography.",
      "Strips unnecessary EXIF metadata while keeping color balance natural.",
      "Exact KB target search finds the highest quality that fits your limit.",
      "100% browser-local JPG compression with no server upload.",
    ],
    guideTitle: "How to compress a JPG without obvious blur",
    guide: [
      "Drop one or more JPG or JPEG photos into the compressor. Output is preset to JPG.",
      "Set Quality around 78–85 for general web use, or enter a Target size in KB for strict portals.",
      "If a 4000px+ camera photo still looks heavy, lower Max width to 1600px–1920px and re-run.",
      "Inspect the size reduction and download each photo or export the whole batch as one ZIP.",
    ],
    tipsSection: {
      title: "Practical JPG compression settings",
      items: [
        {
          heading: "Quality 78–85 is the sweet spot",
          body: "Dropping a camera JPG from quality 95 to 82 often cuts file size by 40%–65% with almost no visible banding on portraits or landscapes.",
        },
        {
          heading: "Resize before pushing quality too low",
          body: "A 1920px JPG at quality 80 looks much sharper than a 4000px JPG crushed down to quality 35 to hit the same file size.",
        },
        {
          heading: "Avoid re-saving JPG repeatedly",
          body: "Because JPG is lossy, always start from the original photo rather than compressing an already heavily compressed copy.",
        },
      ],
    },
    faqs: [
      {
        question: "What quality level is best for compressing JPG photos?",
        answer:
          "For most websites, blogs, and email attachments, quality 78 to 85 delivers a large reduction in file size while keeping faces, gradients, and textures clean.",
      },
      {
        question: "Does compressing a JPG remove EXIF camera metadata?",
        answer:
          "Yes. Re-encoding a JPG through the browser canvas drops camera EXIF headers such as GPS coordinates, camera model, and embedded thumbnails, which also reduces file size and protects privacy.",
      },
      {
        question: "When should I keep JPG instead of switching to WebP?",
        answer:
          "Keep JPG when uploading to government portals, job sites, legacy CMS tools, or email clients that reject WebP files. Use WebP when optimizing your own website for faster loading.",
      },
      {
        question: "Why did my already-small JPG barely shrink?",
        answer:
          "Photos downloaded from social media or messaging apps are already heavily compressed. To shrink them further, set a lower Max width or choose a smaller Target KB.",
      },
    ],
  },
  "compress-png": {
    bullets: [
      "Preserves full alpha-channel transparency for logos and UI assets.",
      "Ideal for crisp interface screenshots, diagrams, and email signatures.",
      "Resize by Max width when lossless PNG encoding alone is not enough.",
      "Runs locally in your browser so internal screenshots stay private.",
    ],
    guideTitle: "How to shrink a PNG without breaking transparency",
    guide: [
      "Add your PNG screenshots, icons, or transparent logos. Output is preset to PNG.",
      "To keep exact transparency and sharp text, set Target size to 0 and match Max width to the displayed size.",
      "If the file is a photograph saved as PNG, switch Output to JPG or WebP for an immediate 70%–90% size drop.",
      "Preview the reduced file size and download individually or as a ZIP archive.",
    ],
    tipsSection: {
      title: "Why PNG behaves differently from JPG",
      items: [
        {
          heading: "PNG encoding is lossless",
          body: "Standard browser PNG encoding ignores the lossy quality slider. That keeps text and edges razor-sharp, but means pixel dimensions drive most of the file size.",
        },
        {
          heading: "Right-size screenshots & signatures",
          body: "Retina screenshots are often 2x wider than needed. Halving Max width removes 75% of the pixels and dramatically cuts PNG weight while keeping transparency.",
        },
        {
          heading: "Photos in PNG are always huge",
          body: "If your PNG is a camera photo with no transparent background, converting to JPG or WebP will shrink it far more than any PNG optimizer can.",
        },
      ],
    },
    faqs: [
      {
        question: "Will PicZip keep my PNG transparent background?",
        answer:
          "Yes. When Output is set to PNG (or WebP), the alpha transparency channel is preserved. Only converting to JPG replaces transparency with a solid background.",
      },
      {
        question: "Why didn't changing the Quality slider shrink my PNG?",
        answer:
          "Browser PNG export is lossless and does not use the quality slider. To reduce a true PNG further, lower Max width to match its display size or switch to WebP if transparency is still needed.",
      },
      {
        question: "How do I compress a PNG screenshot without blurry text?",
        answer:
          "Keep Output on PNG and avoid scaling down to awkward fractions. If you must resize, check the downloaded screenshot at 100% zoom to confirm small labels stay crisp.",
      },
      {
        question: "Should I use PNG or WebP for transparent website graphics?",
        answer:
          "WebP supports transparency at a fraction of PNG's file size and works in all modern browsers. Stick to PNG for email signatures or platforms that explicitly require .png files.",
      },
    ],
  },
  "compress-webp": {
    bullets: [
      "Built for fast web pages, Shopify stores, and Core Web Vitals (LCP).",
      "Supports both lossy compression and alpha transparency in one format.",
      "Typically 25%–35% smaller than equivalent JPGs and much smaller than PNGs.",
      "Batch convert and compress locally with zero upload waiting time.",
    ],
    guideTitle: "How to optimize WebP images for the web",
    guide: [
      "Drop WebP, JPG, or PNG files into PicZip and keep Output set to WebP.",
      "Choose quality 78–84 for hero banners and product photos, or enter a Target KB budget per image.",
      "Cap Max width to your layout's largest container (for example 1600px for hero banners, 1200px for blog images).",
      "Download optimized WebP files one by one or in a single ZIP package.",
    ],
    tipsSection: {
      title: "WebP tips for faster sites",
      items: [
        {
          heading: "Match your layout container width",
          body: "Serving a 1200px WebP instead of a 3200px original improves Largest Contentful Paint (LCP) on mobile without visible softness.",
        },
        {
          heading: "Replace heavy transparent PNGs",
          body: "WebP preserves alpha transparency while using lossy color compression, often cutting transparent graphics by 70%–85% compared to PNG.",
        },
        {
          heading: "Check destination compatibility",
          body: "All modern browsers support WebP, but older email clients and some government upload forms still require JPG or PNG.",
        },
      ],
    },
    faqs: [
      {
        question: "How much smaller is WebP compared to JPG and PNG?",
        answer:
          "At similar visual quality, lossy WebP is commonly 25%–35% smaller than JPG and 60%–85% smaller than transparent or photographic PNGs.",
      },
      {
        question: "Does WebP keep transparency when compressed?",
        answer:
          "Yes. WebP supports an alpha channel, so transparent logos and product cutouts retain their transparent background after compression.",
      },
      {
        question: "What target size should I aim for on blog and product images?",
        answer:
          "Aim for under 100KB–150KB for standard blog or catalog thumbnails, and under 200KB–250KB for full-width hero banners to keep mobile pages fast.",
      },
      {
        question: "Can I batch convert JPG and PNG files into WebP here?",
        answer:
          "Yes. Drop up to 50 JPG, PNG, or WebP files at once with Output set to WebP, then download all converted files in a single ZIP.",
      },
    ],
  },
  "compress-image-to-50kb": {
    bullets: [
      "Preset to 50KB JPG for strict exam, passport, visa, and PAN card portals.",
      "Private by design: ID photos and signatures never leave your device.",
      "Automatic quality search fits under 50KB (51,200 bytes) cleanly.",
      "Combine with Max width (300px–800px) to keep faces and signatures sharp.",
    ],
    guideTitle: "How to compress a photo to under 50KB cleanly",
    guide: [
      "Add your ID photo, passport headshot, or scanned signature. Target size is preset to 50 KB and Output to JPG.",
      "For passport or exam portals (SSC, UPSC, PAN, visa), set Max width to 600px or 800px first so the face stays clear.",
      "Click Compress images. PicZip searches for the highest quality setting that stays under 50KB.",
      "Verify the output size in KB and inspect the downloaded photo at 100% before uploading to your form.",
    ],
    tipsSection: {
      title: "Passing strict 20KB–50KB portal checks",
      items: [
        {
          heading: "Use JPG, not PNG, for ID photos",
          body: "Most government and exam portals require .jpg and reject WebP or oversized PNGs. Keeping Output on JPG guarantees form acceptance.",
        },
        {
          heading: "Lower Max width for crisp portraits",
          body: "A 400×500px or 600×600px headshot at 45KB looks dramatically clearer than a 2000px photo crushed to hit 50KB.",
        },
        {
          heading: "Leave a small buffer below 50KB",
          body: "Some portals measure 1 KB as 1,000 bytes (50,000 bytes) instead of 1,024 bytes. If a form rejects 49.5KB, set Target size to 46 KB.",
        },
      ],
    },
    faqs: [
      {
        question: "Is it safe to compress my passport or ID photo here?",
        answer:
          "Yes. PicZip runs entirely inside your browser using local workers. Your passport photo, government ID, or signature is never uploaded to a remote server.",
      },
      {
        question: "Why did my portal reject a 49KB photo when the limit is 50KB?",
        answer:
          "Some portals calculate 50KB as 50,000 bytes (decimal) rather than 51,200 bytes (binary). Set Target size to 45 or 46 KB to stay safely under both limits.",
      },
      {
        question: "How do I keep a 50KB passport photo from looking blurry?",
        answer:
          "Lower Max width to 500px–800px (or the exact pixel dimensions required by your form) before compressing. Fewer excess pixels let the encoder keep higher visual quality.",
      },
      {
        question: "Can I also hit 20KB or 30KB for a signature upload?",
        answer:
          "Yes. Change Target size from 50 to 20 or 30 KB, set Max width to 300px–500px, and keep Output on JPG for crisp signature scans.",
      },
    ],
  },
  "compress-image-to-100kb": {
    bullets: [
      "Preset to 100KB for job applications, government forms, and profile uploads.",
      "Binary search finds the cleanest quality under 100KB automatically.",
      "Switch between Auto, JPG, or WebP depending on portal format rules.",
      "Zero server uploads so resumes, IDs, and documents stay private.",
    ],
    guideTitle: "How to compress an image to under 100KB",
    guide: [
      "Drop your JPG, PNG, or WebP file into the compressor—Target size is already set to 100 KB.",
      "Keep Output on Auto for the smallest file, or select JPG explicitly if the upload form only accepts .jpg.",
      "Click Compress images. If a very large photo still misses 100KB or looks soft, lower Max width to 1200px–1600px and run again.",
      "Check the final KB readout and download your file (or export a batch as ZIP).",
    ],
    tipsSection: {
      title: "Getting the sharpest result at 100KB",
      items: [
        {
          heading: "Binary vs decimal 100KB",
          body: "PicZip targets 102,400 bytes (100 × 1024). If a strict website enforces 100,000 bytes, enter 95 KB as your target for a safe margin.",
        },
        {
          heading: "Pick JPG when portals reject WebP",
          body: "Auto often chooses WebP because it is smaller, but older HR, visa, and university portals require JPG. Select JPG explicitly for forms.",
        },
        {
          heading: "Trim oversized camera dimensions",
          body: "Modern phone photos are 3000px–4000px wide. Setting Max width to 1200px or 1600px lets a 100KB image stay crisp and clean.",
        },
      ],
    },
    faqs: [
      {
        question: "Why did PicZip output 99KB instead of exactly 100KB?",
        answer:
          "100KB is treated as a maximum ceiling so your upload passes. PicZip stops at the highest quality step that fits just below 100KB (102,400 bytes).",
      },
      {
        question: "What if my 5MB photo still stays over 100KB?",
        answer:
          "Very high-resolution photos or lossless PNGs may not fit under 100KB at full width. Lower Max width to 1200px and switch Output from PNG to JPG or WebP.",
      },
      {
        question: "Can I compress multiple images to 100KB at the same time?",
        answer:
          "Yes. Add up to 50 files at once with the 100KB target enabled, then download all of them together in one ZIP file.",
      },
      {
        question: "Need an even stricter limit like 50KB?",
        answer:
          "You can type 50 directly into Target size or open our dedicated 50KB compressor preset tailored for passport and exam forms.",
      },
    ],
  },
  "compress-image-to-200kb": {
    bullets: [
      "Preset to 200KB for resumes, e-commerce listings, and CMS uploads.",
      "Preserves high visual clarity on 1200px–1920px photos and banners.",
      "Supports batch compression of up to 50 files with one-click ZIP export.",
      "100% client-side processing with no watermarks or daily caps.",
    ],
    guideTitle: "How to compress an image to 200KB",
    guide: [
      "Select one or more photos or graphics. Target size is prefilled to 200 KB.",
      "Leave Output on Auto for web publishing, or switch to JPG for strict document and job portals.",
      "Keep Max width at 2400px for high-res photos, or set 1600px for faster web thumbnails.",
      "Run compression locally and download individual images or a single ZIP archive.",
    ],
    tipsSection: {
      title: "Why 200KB is ideal for web & forms",
      items: [
        {
          heading: "High detail without page bloat",
          body: "At 200KB, a 1600px–1920px JPG or WebP keeps rich texture for hero images, real estate listings, and portfolio shots.",
        },
        {
          heading: "Faster email & form submissions",
          body: "Compressing 10 camera photos from 4MB each down to 200KB turns a blocked 40MB email into a fast 2MB attachment.",
        },
        {
          heading: "Consistent batch budgets",
          body: "Using a 200KB ceiling across product galleries keeps every listing fast on mobile networks without manually tuning each photo.",
        },
      ],
    },
    faqs: [
      {
        question: "Will a 200KB image still look sharp on a laptop screen?",
        answer:
          "Yes. For most photographs at 1200px–1920px wide, 200KB in JPG or WebP is plenty of data to preserve sharp details and smooth gradients.",
      },
      {
        question: "What if my image is already smaller than 200KB?",
        answer:
          "PicZip will not inflate a smaller file unnecessarily; if your image already fits comfortably below 200KB, you can also set Target size to 0 and tune Quality manually.",
      },
      {
        question: "Which format works best for a 200KB target?",
        answer:
          "Use WebP for modern websites and blogs, and choose JPG for resumes, government forms, and email attachments where universal compatibility matters.",
      },
      {
        question: "Are my files uploaded when targeting 200KB?",
        answer:
          "No. All encoding and target-size iterations run locally inside your browser worker.",
      },
    ],
  },
  "compress-image-without-upload": {
    bullets: [
      "Zero network uploads: images are decoded and re-encoded on your device.",
      "Safe for passports, medical records, contracts, and internal UI screenshots.",
      "Verifiable in your browser DevTools Network tab—zero image POST requests.",
      "No accounts, no cloud retention, and no third-party storage buckets.",
    ],
    guideTitle: "How zero-upload browser compression works",
    guide: [
      "Pick images from your computer or phone. Your browser only exposes the files you explicitly select.",
      "PicZip decodes pixels locally with createImageBitmap and compresses them inside a dedicated Web Worker.",
      "Download the compressed files directly from browser memory—nothing is sent to or stored on a server.",
    ],
    tipsSection: {
      title: "Built for privacy-sensitive workflows",
      items: [
        {
          heading: "Verify it yourself in DevTools",
          body: "Open Chrome or Firefox DevTools → Network tab before clicking Compress. You will see zero image uploads leaving your machine.",
        },
        {
          heading: "Ideal for confidential documents",
          body: "Compress tax scans, government IDs, client prototypes, and unreleased product screenshots without violating company security policies.",
        },
        {
          heading: "No temporary cloud links",
          body: "Unlike server-based tools that keep your files for 1–24 hours on remote buckets, PicZip results vanish the moment you close the tab.",
        },
      ],
    },
    faqs: [
      {
        question: "How can I be sure my images are not uploaded?",
        answer:
          "You can inspect the Network tab in your browser's Developer Tools while compressing, or even disconnect your internet after the page loads—compression still works completely offline.",
      },
      {
        question: "Why does the page still load scripts if it's no-upload?",
        answer:
          "Your browser downloads the static HTML and JavaScript code needed to run the compressor locally. Once loaded, your selected image bytes stay strictly inside local memory.",
      },
      {
        question: "Is browser-side compression slower than cloud tools?",
        answer:
          "Usually it is faster. Because you skip uploading and downloading multi-megabyte originals over the network, small and medium batches finish in seconds.",
      },
      {
        question: "Does PicZip store a history of my compressed images?",
        answer:
          "No. There is no user account and no server database. Closing or refreshing the tab clears processed files from browser memory.",
      },
    ],
  },
  "local-image-compressor": {
    bullets: [
      "Runs entirely on your local CPU and RAM—works even offline after page load.",
      "No upload bandwidth bottlenecks for large DSLR or Retina batches.",
      "No desktop software installation required on Windows, Mac, or Linux.",
      "Consistent target-KB and batch ZIP controls in any modern browser.",
    ],
    guideTitle: "How to run local image compression in your browser",
    guide: [
      "Open PicZip in Chrome, Safari, Edge, or Firefox—no app download or installer needed.",
      "Drop up to 50 local images into the queue and configure target KB, format, or max width.",
      "Run compression on your device's local worker thread and save results directly to disk.",
    ],
    tipsSection: {
      title: "Why choose a local browser compressor",
      items: [
        {
          heading: "Zero upload latency",
          body: "On slow Wi-Fi or mobile hotspots, uploading 30 photos to a cloud tool can take minutes. Local processing starts immediately.",
        },
        {
          heading: "Works on locked-down work laptops",
          body: "No admin permissions or desktop installers needed—run local compression directly inside your corporate browser.",
        },
        {
          heading: "Hardware-friendly batching",
          body: "PicZip processes files sequentially in a Web Worker so your browser tab stays responsive and avoids RAM spikes.",
        },
      ],
    },
    faqs: [
      {
        question: "Does the local image compressor work offline?",
        answer:
          "Yes. Once the page is loaded in your browser, you can turn off Wi-Fi or enable airplane mode and continue compressing images locally.",
      },
      {
        question: "Do I need to install a Mac or Windows app?",
        answer:
          "No. PicZip uses standard browser APIs (Web Workers, OffscreenCanvas/Canvas, and client-side ZIP packaging), so it works on macOS, Windows, Linux, iOS, and Android.",
      },
      {
        question: "Are there file size or daily usage limits?",
        answer:
          "PicZip enforces no daily quotas or paywalls. You can process up to 50 images per batch, limited only by your device's available memory.",
      },
      {
        question: "How is local compression different from desktop tools like ImageOptim?",
        answer:
          "You get instant cross-platform access without installing software, plus built-in KB target search, format conversion, and batch ZIP export in one place.",
      },
    ],
  },
  "batch-image-compressor": {
    bullets: [
      "Compress up to 50 JPG, PNG, or WebP images in a single run.",
      "Export every compressed image together in one clean ZIP archive.",
      "Apply one consistent KB target, format, and max width across the whole batch.",
      "Zero upload wait—processes locally in a background Web Worker.",
    ],
    guideTitle: "How to batch compress images and export a ZIP",
    guide: [
      "Drag and drop up to 50 JPG, PNG, or WebP images into the drop zone at once.",
      "Set your shared Target size (for example 200 KB), Output format, and Max width once for the entire batch.",
      "Click Compress images to process the queue locally without freezing your browser.",
      "Review per-file savings in the list, then click Download ZIP to save all compressed images in one click.",
    ],
    tipsSection: {
      title: "Best practices for bulk image optimization",
      items: [
        {
          heading: "E-commerce & Shopify catalogs",
          body: "Set Output to WebP (or JPG), Max width to 1600px, and Target size to 200KB to make an entire product shoot load fast on mobile.",
        },
        {
          heading: "Email attachment bundles",
          body: "Drop 20–50 event or inspection photos, target 150KB–200KB, and export one ZIP file that easily clears 10MB–25MB email attachment caps.",
        },
        {
          heading: "Need resize + watermark + compress?",
          body: "For repeatable multi-step jobs, chain compression with resizing, cropping, or watermarking using PicZip's Batch Workflow tool.",
        },
      ],
    },
    faqs: [
      {
        question: "How many images can I batch compress at once?",
        answer:
          "You can queue up to 50 images per batch and export all compressed files together in one ZIP archive. You can run as many batches as you need for free.",
      },
      {
        question: "Will batch compression freeze my browser tab?",
        answer:
          "No. PicZip processes the batch sequentially inside a dedicated Web Worker thread and updates progress row by row so the interface stays responsive.",
      },
      {
        question: "Can I mix JPG, PNG, and WebP files in the same batch?",
        answer:
          "Yes. You can drop mixed formats into one batch and either keep Auto output or standardize every file into a single format like JPG or WebP.",
      },
      {
        question: "Are original filenames preserved inside the ZIP file?",
        answer:
          "Yes. Each compressed image keeps its base filename (with the updated extension if you converted formats) so it is easy to replace assets in your project.",
      },
    ],
  },
};
