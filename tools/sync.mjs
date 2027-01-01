import { execFileSync } from 'node:child_process';
import { copyFileSync, readFileSync, renameSync, unlinkSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { check } from './check.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const input=process.argv[2] ? resolve(process.argv[2]) :
 join(execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-Command',
   '[Console]::OutputEncoding = [System.Text.Encoding]::UTF8; [Environment]::GetFolderPath("Desktop")'
 ],{encoding:'utf8',windowsHide:true}).trim(), 'Linux系统及应用-期末复习题库.html');
const dest=join(root,'public','index.html');
const current=readFileSync(dest);
const incoming=check(input);
if (current.equals(readFileSync(input))) {
 console.log('电脑上的题库和发布目录已一致。');
} else {
 const dirty=execFileSync('git',['status','--porcelain','--','public/index.html'],{cwd:root,encoding:'utf8'});
 if(dirty.trim()) throw Error('发布文件有未提交的修改，请先核对。');
 const prior=check(dest);
 const ids=new Set(incoming.map(q=>q.id));
 if(prior.some(q=>!ids.has(q.id))) throw Error('新文件缺少原有题号，请先核对版本。');
 const temp=join(root,'.sync-'+process.pid+'.bak');
 copyFileSync(input,temp);
 try {
  check(temp);
  renameSync(temp,dest);
 } catch(e) {unlinkSync(temp); throw e}
 console.log('已更新 public/index.html，尚未上传。');
}
