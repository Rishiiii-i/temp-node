//synchronous way
const {readFileSync, writeFileSync}=require('fs');

const first=readFileSync('./content/subfolder/first.txt','utf8');
const second=readFileSync('./content/subfolder/second.txt','utf8');

writeFileSync('./content/result-sync.txt',`Here is the result : ${first}, ${second}`);


//asynchronous way
const {readFile,writeFile}=require('fs');
readFile('./content/subfolder/first.txt','utf8',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(result);
});
writeFile('./content/subfolder/result-async.txt','this is the result of async write file',(err,result)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(result);
});