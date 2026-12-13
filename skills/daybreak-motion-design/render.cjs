#!/usr/bin/env node
'use strict'
/* Render a trusted, self-contained, approved HTML scene to a silent local MP4.
   The scene must provide window.renderFrame(index, fps). No hosted APIs. */
const fs = require('node:fs')
const path = require('node:path')
const {pathToFileURL}=require('node:url')
const {spawn, spawnSync}=require('node:child_process')
const {once}=require('node:events')
const {createHash}=require('node:crypto')
const {parseArgs}=require('node:util')
const sizes={proof:[640,360],hd:[1920,1080],uhd:[3840,2160],portrait:[1080,1920],square:[1080,1080]}
const {values:opts}=parseArgs({options:{input:{type:'string'},out:{type:'string'},size:{type:'string',default:'hd'},seconds:{type:'string',default:'3'},fps:{type:'string',default:'30'},help:{type:'boolean'}}})
if(opts.help){
 console.log('node render.cjs [--input approved.html] [--out daybreak.mp4] [--size proof|hd|uhd|square|portrait] [--seconds 3] [--fps 30]')
 process.exit(0)
}
function check(condition,reason){if(!condition)throw Error(reason)}
function command(exe,args){
 const r=spawnSync(exe,args,{encoding:'utf8',maxBuffer:5000000})
 if(r.error)throw Error(exe+' is required. '+r.error.message)
 check(r.status===0,exe+' failed. '+r.stderr.slice(-380))
 return r.stdout
}
function chrome(){
 const candidate=[process.env.CHROME_PATH,
   '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
   '/Applications/Chromium.app/Contents/MacOS/Chromium',
   '/usr/bin/google-chrome','/usr/bin/google-chrome-stable','/usr/bin/chromium','/usr/bin/chromium-browser',
   ...[process.env.PROGRAMFILES,process.env['PROGRAMFILES(X86)'],process.env.LOCALAPPDATA].filter(Boolean).map(s=>path.join(s,'Google','Chrome','Application','chrome.exe'))]
 const found=candidate.find(q=>q&&fs.existsSync(q))
 check(found,'Set CHROME_PATH to a local Chrome or Chromium executable.')
 return found
}
async function main(){
 const input=path.resolve(opts.input||path.join(__dirname,'example','daybreak.html'))
 const output=path.resolve(opts.out||'daybreak.mp4')
 const duration=Number(opts.seconds),fps=Number(opts.fps),n=Math.round(duration*fps)
 check(Object.hasOwn(sizes,opts.size),'Unknown size. See --help.')
 check(Number.isInteger(fps)&&fps>=1&&fps<=120&&duration>0&&duration<=300&&n>=2,'Invalid duration or frame rate.')
 check(fs.existsSync(input)&&/\.html?$/i.test(input),'Choose an existing local HTML file.')
 check(!fs.existsSync(output)&&/\.mp4$/i.test(output)&&fs.existsSync(path.dirname(output)),'Use a new .mp4 filename in an existing directory.')
 const [width,height]=sizes[opts.size]
 check(command('ffmpeg',['-hide_banner','-encoders']).includes('libx264 '),'This FFmpeg build needs the libx264 encoder.')
 command('ffprobe',['-version'])
 let chromium
 try{({chromium}=require('playwright-core'))}catch{throw Error('Install playwright-core in the project containing this skill. The included package.json lists the dependency.')}
 const browser=await chromium.launch({executablePath:chrome(),headless:true,args:['--disable-background-networking','--disable-component-update','--no-first-run','--mute-audio','--disable-gpu']})
 let encoder,ended,framesOK=false
 try{
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,offline:true,serviceWorkers:'block',reducedMotion:'reduce'})
  const errors=[]
  page.on('pageerror',err=>errors.push(String(err)))
  await page.goto(pathToFileURL(input).href,{waitUntil:'load'})
  await page.evaluate(async()=>{
   if(typeof window.renderFrame!=='function')throw Error('The HTML must expose window.renderFrame(index, fps).')
   await document.fonts.ready
   await Promise.all(Array.from(document.images,img=>img.decode()))
  })
  const args=['-hide_banner','-loglevel','error','-nostdin','-n','-f','image2pipe','-framerate',String(fps),'-vcodec','png','-threads','1','-i','pipe:0','-an','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-threads','2','-preset','veryfast','-crf','16','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',output]
  encoder=spawn('ffmpeg',args,{stdio:['pipe','ignore','pipe']})
  let diagnostic='',pipeError=''
  encoder.stderr.on('data',c=>diagnostic=(diagnostic+c.toString()).slice(-1000))
  encoder.stdin.on('error',e=>{pipeError=e.message})
  ended=once(encoder,'close')
  const pictures=new Set()
  for(let k=0;k<n;k++){
   await page.evaluate(async({k,fps})=>{await window.renderFrame(k,fps)},{k,fps})
   check(!errors.length,errors[0]||'Browser drawing error')
   const png=await page.screenshot({type:'png',animations:'disabled',scale:'css'})
   check(png.readUInt32BE(16)===width&&png.readUInt32BE(20)===height,'Browser returned a cropped frame.')
   check(!pipeError&&encoder.exitCode===null,diagnostic||pipeError||'FFmpeg exited early.')
   pictures.add(createHash('sha256').update(png).digest('hex'))
   if(!encoder.stdin.write(png))await once(encoder.stdin,'drain')
   if((k+1)%Math.max(1,Math.round(fps/2))===0||k===n-1)console.log((k+1)+' / '+n+' frames')
  }
  encoder.stdin.end()
  const [exitCode]=await ended
  framesOK=true
  check(exitCode===0,diagnostic||'FFmpeg failed.')
  check(pictures.size>1,'All browser frames are identical. Inspect renderFrame().')
  const info=JSON.parse(command('ffprobe',['-v','error','-threads','1','-select_streams','v:0','-count_frames','-show_entries','stream=width,height,codec_name,nb_read_frames,duration,avg_frame_rate','-of','json',output])).streams[0]
  const [a,b]=info.avg_frame_rate.split('/').map(Number)
  check(info.codec_name==='h264'&&+info.nb_read_frames===n&&info.width===width&&info.height===height&&Math.abs(+info.duration-n/fps)<.01&&a/b===fps,'Export verification failed.')
  console.log(JSON.stringify({file:output,width,height,fps,frames:n,seconds:+info.duration,codec:info.codec_name,distinctBrowserFrames:pictures.size},null,2))
 }finally{
  if(encoder&&!framesOK){encoder.stdin.destroy();encoder.kill();if(ended)await ended.catch(()=>{})}
  await browser.close()
 }
}
main().catch(err=>{console.error(err.message);process.exitCode=1})
