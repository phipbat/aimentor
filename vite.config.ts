import fs from 'node:fs'
import path from 'node:path'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const BASE = '/aimentor/'

// ตัวแก้ไข Word ในเว็บ (SuperDoc) ใช้ build แบบ dist-cdn ที่โหลดตัว engine และ worker เป็นไฟล์แยก
// ต้องเสิร์ฟจาก origin เดียวกับเว็บ — Worker ข้าม origin ไม่ได้ และไม่ให้พึ่ง cdn.jsdelivr.net
// ตอน dev ส่งไฟล์ตรงจาก node_modules ตอน build คัดลอกลง dist/vendor (ขึ้น IIS ไปพร้อมเว็บ)
const SUPERDOC_VENDOR: Record<string, string> = {
  'vendor/superdoc': 'node_modules/superdoc/dist-cdn',
  'vendor/superdoc-engine/dist-cdn': 'node_modules/@superdoc/docx-engine/dist-cdn'
}
const VENDOR_MIME: Record<string, string> = {
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.wasm': 'application/wasm'
}

function superdocVendor(): Plugin {
  return {
    name: 'superdoc-vendor',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const url = decodeURIComponent((req.url || '').split('?')[0])
        for (const [prefix, dir] of Object.entries(SUPERDOC_VENDOR)) {
          const head = [`${BASE}${prefix}/`, `/${prefix}/`].find((candidate) => url.startsWith(candidate))
          if (!head) continue
          const root = path.resolve(dir)
          const file = path.resolve(root, url.slice(head.length))
          if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) break
          res.setHeader('Content-Type', VENDOR_MIME[path.extname(file)] || 'application/octet-stream')
          fs.createReadStream(file).pipe(res)
          return
        }
        next()
      })
    },
    writeBundle(options) {
      const outDir = options.dir || 'dist'
      for (const [prefix, dir] of Object.entries(SUPERDOC_VENDOR)) {
        // ตัวแก้ไข Word ในเว็บเป็นฟีเจอร์เสริม ถ้าแพ็กเกจยังไม่ได้ติดตั้งครบก็ไม่ควรล้มทั้ง build
        // เตือนให้เห็นชัดแทน ส่วนที่เหลือของเว็บยังใช้งานได้ตามปกติ
        if (!fs.existsSync(dir)) {
          this.warn(
            `ข้ามการคัดไฟล์ ${prefix}: ไม่พบ ${dir} — ตัวแก้ไข Word ในเว็บจะใช้ไม่ได้ ` +
            'ถ้าต้องการใช้ ให้รัน npm install ใหม่ให้ครบแล้ว build อีกครั้ง'
          )
          continue
        }
        fs.cpSync(dir, path.join(outDir, prefix), { recursive: true })
      }
    }
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), superdocVendor()],
  base: BASE,
  build: {
    chunkSizeWarningLimit: 1000,
    rolldownOptions: {
      output: {
        codeSplitting: true
      }
    }
  },
  server: {
    // backend อยู่ในโฟลเดอร์เดียวกัน ถ้าปล่อยให้ vite เฝ้าดูด้วย มันจะไปจับไฟล์ล็อกชั่วคราว
    // ที่ Word สร้างใน backend/uploads (msoXXXX.tmp) แล้วล้มทั้งเซิร์ฟเวอร์ด้วย EBUSY
    watch: {
      ignored: ['**/backend/**']
    },
    proxy: {
      // preview/production build บนเครื่อง: /aimentor/api → FastAPI โลคอล
      // (โหมด dev หลักยิง axios ตรงไป 127.0.0.1:8000 อยู่แล้ว)
      '/aimentor/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/aimentor/, '')
      },
      '/aimentor/uploads': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/aimentor/, '')
      },
      // API แบบฟอร์มเอกสารของเว็บ สวพ. (คนละระบบกับ AI Mentor chat)
      '/api/forms': {
        target: 'https://research.uru.ac.th',
        changeOrigin: true
      }
    }
  }
})
