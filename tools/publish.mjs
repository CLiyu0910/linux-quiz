import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { check } from './check.mjs';
import { createInterface } from 'node:readline/promises';

const root = fileURLToPath(new URL('../',import.meta.url));
const dest = new URL('../public/index.html',import.meta.url);
const sync = fileURLToPath(new URL('./sync.mjs',import.meta.url));
const git = (...args) => execFileSync('git',args,{cwd:root, encoding:'utf8',maxBuffer:16*1024*1024,stdio:['ignore','pipe','inherit']}).trim();
function ensure(ok, message){ if(!ok)throw new Error(message) }
const origin='https://github.com/CLiyu0910/linux-quiz.git';
const url='https://linux-quiz.cliyu0910o-o.workers.dev/';
const download='https://github.com/CLiyu0910/linux-quiz/releases/latest/download/linux-quiz.html';
async function run(){
  ensure(git('branch','--show-current')==='main','当前分支不是 main，已停止。');
  ensure(git('remote','get-url','origin')===origin && git('remote','get-url','--push','--all','origin')===origin,'仓库地址改变，已停止。');
  git('fetch','--quiet','origin','main');
  const base=git('rev-parse','origin/main');
  const head=git('rev-parse','HEAD');
  const clean=git('status','--porcelain','--untracked-files=no');
  const retry=head!==base && git('log','-1','--format=%P')===base &&
    git('diff','--name-only',base,head)==='public/index.html' &&
    git('log','-1','--format=%s')==='同步桌面 Linux 复习题库';
  ensure(base===head || retry,'GitHub 和本机有其他改动，请先同步版本。');
  ensure(!clean || (!retry && clean==='M public/index.html' && !git('diff','--cached','--name-only')),'有其他未提交修改，已停止。');
  execFileSync(process.execPath,[sync],{cwd:root,stdio:'inherit'});
  const checked=check(dest);
  if(!retry && !git('diff','--name-only','HEAD','--','public/index.html')){
    console.log('线上源文件没有变化，无需重复发布。');return;
  }
  ensure(!retry || !git('diff','--name-only','HEAD'),'有上次待推送的版本，请先检查版本差异。');
  const old=git('show',base+':public/index.html');
  const previous=JSON.parse(old.match(/<script[^>]+id="bank"[^>]*>([\s\S]*?)<\/script>/)[1]);
  const incoming=new Map(checked.map(q=>[q.id,q]));
  ensure(previous.every(q=>incoming.get(q.id)?.t===q.t),'题号缺失或类型发生改变，请先检查进度兼容性。');
  const question=createInterface({input:process.stdin, output:process.stdout});
  let ok;
  try{ok=await question.question('将公开发布网页版和离线题库。\n'+url+'\n'+download+'\n输入 Y 并回车确认，直接回车取消。 ')}finally{question.close()}
  if(ok.trim().toLowerCase()!=='y'){console.log('已取消，没有上传。');return}
  ensure(head===git('rev-parse','HEAD'),'等待期间版本发生变化，已停止。');
  if(!retry){
    git('-c','user.name=CLiyu0910','-c','user.email=CLiyu0910@users.noreply.github.com','commit','--only','-m','同步桌面 Linux 复习题库','--','public/index.html');
  }
  git('push','origin','main');
  console.log('GitHub 已收到更新。两项自动发布成功后，可使用以下链接。\n在线练习 '+url+'\n下载新版 '+download);
}
run().catch(err=>{ console.error('未完成发布。'+err.message); process.exitCode=1; });
