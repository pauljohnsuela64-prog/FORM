import {defineConfig} from 'vite'
import {readFileSync,existsSync} from 'node:fs'
import {resolve} from 'node:path'

export default defineConfig({
  appType:'mpa',
  plugins:[{
    name:'form-static-404',
    configurePreviewServer(server){
      return ()=>server.middlewares.use((req,res,next)=>{
        const path=req.url?.split('?')[0]??''
        if(/^\/[a-z0-9/-]*\.html$/.test(path) && existsSync(resolve(server.config.root,server.config.build.outDir,'.'+path)))return next()
        res.statusCode=404
        res.setHeader('Content-Type','text/html; charset=utf-8')
        res.end(readFileSync(resolve(server.config.root,server.config.build.outDir,'404.html')))
      })
    }
  }]
})
