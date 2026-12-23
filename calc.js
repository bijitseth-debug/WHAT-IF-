const Calc={
num(v,label,max=1e12){const s=String(v??'').trim(),n=Number(s);if(!s)throw Error(label+' is required.');if(!isFinite(n)||n<0||n>max)throw Error(`${label} must be a number from 0 to ${max}.`);return n},
rows(text,n,label){return String(text||'').split('\n').filter(l=>l.trim()).map((l,i)=>{const p=l.split('|').map(x=>x.trim());if(p.length!==n||!p[0])throw Error(`${label}, line ${i+1}: use ${n} parts separated by |`);return p})},
// Balance after each month = previous + income - expenses. "changes" replace both from a given month.
money(d){const N=this.num.bind(this),sum=(t,l)=>this.rows(t,2,l).reduce((a,r)=>a+N(r[1],r[0]),0);
 let inc=N(d.income,'Monthly income')+sum(d.moreIncome,'Income sources'),exp=N(d.fixed,'Fixed expenses')+N(d.variable,'Variable expenses')+sum(d.categories,'Expense categories');
 const start=N(d.start,'Starting balance'),once=N(d.oneTime,'One-time expenses'),months=N(d.months,'Months',600);if(!Number.isInteger(months)||!months)throw Error('Months must be a whole number from 1 to 600.');
 const ch=this.rows(d.changes,3,'Changes').map(r=>[N(r[0],'Change month',600),N(r[1],'New income'),N(r[2],'New expenses')]);
 const first={income:inc,expenses:exp};let bal=start-once,ti=0,te=once;const series=[bal];
 for(let m=1;m<=months;m++){for(const c of ch)if(c[0]===m)[,inc,exp]=c;bal+=inc-exp;ti+=inc;te+=exp;series.push(bal)}
 return{start,months,cashFlow:first.income-first.expenses,savingsRate:first.income?(first.income-first.expenses)/first.income*100:null,totalIncome:ti,totalExpenses:te,totalSavings:ti-te,balance:bal,series}},
addMonths(iso,n){const[y,m,d]=iso.split('-').map(Number),last=new Date(Date.UTC(y,m+n,0)).getUTCDate();return new Date(Date.UTC(y,m-1+n,Math.min(d,last))).toISOString().slice(0,10)},
// Criteria with any missing value are dropped and the other weights renormalised.
score(options,crit){const use=crit.filter(c=>c.w>0&&options.every(o=>Number.isFinite(o[c.key]))),total=use.reduce((a,c)=>a+c.w,0);if(!total)throw Error('No weighted criterion has a value for every option.');
 return{used:use.map(c=>c.key),scores:options.map(o=>100*use.reduce((a,c)=>{const x=options.map(p=>p[c.key]),lo=Math.min(...x),hi=Math.max(...x),r=c.low?(hi===lo?1:1-(o[c.key]-lo)/(hi-lo)):o[c.key]/100;return a+c.w/total*Math.min(1,Math.max(0,r))},0))}}
};
if(typeof module!=='undefined')module.exports=Calc;
