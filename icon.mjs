import {readFileSync, writeFileSync, copyFileSync} from 'node:fs'
const page = 'apps/web/out/index.html'
const html = readFileSync(page, 'utf8')
const link = '<link rel="icon" type="image/png" href="/vilavi-cafe-taubate/mark.png"/>'
copyFileSync('apps/web/public/mark.png', 'apps/web/out/mark.png')
if (!html.includes(link)) writeFileSync(page, html.replace('</head>', link + '</head>'))
