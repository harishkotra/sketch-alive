(function(){var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)},n=class e{static read_bytes(t,n){let r=new e;return r.buf=t.getUint32(n,!0),r.buf_len=t.getUint32(n+4,!0),r}static read_bytes_array(t,n,r){let i=[];for(let a=0;a<r;a++)i.push(e.read_bytes(t,n+8*a));return i}},r=class e{static read_bytes(t,n){let r=new e;return r.buf=t.getUint32(n,!0),r.buf_len=t.getUint32(n+4,!0),r}static read_bytes_array(t,n,r){let i=[];for(let a=0;a<r;a++)i.push(e.read_bytes(t,n+8*a));return i}},i=class{head_length(){return 24}name_length(){return this.dir_name.byteLength}write_head_bytes(e,t){e.setBigUint64(t,this.d_next,!0),e.setBigUint64(t+8,this.d_ino,!0),e.setUint32(t+16,this.dir_name.length,!0),e.setUint8(t+20,this.d_type)}write_name_bytes(e,t,n){e.set(this.dir_name.slice(0,Math.min(this.dir_name.byteLength,n)),t)}constructor(e,t,n){this.d_ino=0n;let r=new TextEncoder().encode(t);this.d_next=e,this.d_namlen=r.byteLength,this.d_type=n,this.dir_name=r}},a=class{write_bytes(e,t){e.setUint8(t,this.fs_filetype),e.setUint16(t+2,this.fs_flags,!0),e.setBigUint64(t+8,this.fs_rights_base,!0),e.setBigUint64(t+16,this.fs_rights_inherited,!0)}constructor(e,t){this.fs_rights_base=0n,this.fs_rights_inherited=0n,this.fs_filetype=e,this.fs_flags=t}},o=class{write_bytes(e,t){e.setBigUint64(t,this.dev,!0),e.setBigUint64(t+8,this.ino,!0),e.setUint8(t+16,this.filetype),e.setBigUint64(t+24,this.nlink,!0),e.setBigUint64(t+32,this.size,!0),e.setBigUint64(t+38,this.atim,!0),e.setBigUint64(t+46,this.mtim,!0),e.setBigUint64(t+52,this.ctim,!0)}constructor(e,t){this.dev=0n,this.ino=0n,this.nlink=0n,this.atim=0n,this.mtim=0n,this.ctim=0n,this.filetype=e,this.size=t}},s=class{write_bytes(e,t){e.setUint32(t,this.pr_name.byteLength,!0)}constructor(e){this.pr_name=new TextEncoder().encode(e)}},c=class e{static dir(t){let n=new e;return n.tag=0,n.inner=new s(t),n}write_bytes(e,t){e.setUint32(t,this.tag,!0),this.inner.write_bytes(e,t+4)}};let l=class{enable(e){this.log=u(e===void 0||e,this.prefix)}get enabled(){return this.isEnabled}constructor(e){this.isEnabled=e,this.prefix=`wasi:`,this.enable(e)}};function u(e,t){return e?console.log.bind(console,`%c%s`,`color: #265BA0`,t):()=>{}}let d=new l(!1);var f=class extends Error{constructor(e){super(`exit with exit code `+e),this.code=e}};let p=class{start(e){this.inst=e;try{return e.exports._start(),0}catch(e){if(e instanceof f)return e.code;throw e}}initialize(e){this.inst=e,e.exports._initialize&&e.exports._initialize()}constructor(e,t,i,a={}){this.args=[],this.env=[],this.fds=[],d.enable(a.debug),this.args=e,this.env=t,this.fds=i;let o=this;this.wasiImport={args_sizes_get(e,t){let n=new DataView(o.inst.exports.memory.buffer);n.setUint32(e,o.args.length,!0);let r=0;for(let e of o.args)r+=e.length+1;return n.setUint32(t,r,!0),d.log(n.getUint32(e,!0),n.getUint32(t,!0)),0},args_get(e,t){let n=new DataView(o.inst.exports.memory.buffer),r=new Uint8Array(o.inst.exports.memory.buffer),i=t;for(let i=0;i<o.args.length;i++){n.setUint32(e,t,!0),e+=4;let a=new TextEncoder().encode(o.args[i]);r.set(a,t),n.setUint8(t+a.length,0),t+=a.length+1}return d.enabled&&d.log(new TextDecoder(`utf-8`).decode(r.slice(i,t))),0},environ_sizes_get(e,t){let n=new DataView(o.inst.exports.memory.buffer);n.setUint32(e,o.env.length,!0);let r=0;for(let e of o.env)r+=e.length+1;return n.setUint32(t,r,!0),d.log(n.getUint32(e,!0),n.getUint32(t,!0)),0},environ_get(e,t){let n=new DataView(o.inst.exports.memory.buffer),r=new Uint8Array(o.inst.exports.memory.buffer),i=t;for(let i=0;i<o.env.length;i++){n.setUint32(e,t,!0),e+=4;let a=new TextEncoder().encode(o.env[i]);r.set(a,t),n.setUint8(t+a.length,0),t+=a.length+1}return d.enabled&&d.log(new TextDecoder(`utf-8`).decode(r.slice(i,t))),0},clock_res_get(e,t){let n;switch(e){case 1:n=5000n;break;case 0:n=1000000n;break;default:return 52}return new DataView(o.inst.exports.memory.buffer).setBigUint64(t,n,!0),0},clock_time_get(e,t,n){let r=new DataView(o.inst.exports.memory.buffer);if(e===0)r.setBigUint64(n,BigInt((/* @__PURE__ */ new Date()).getTime())*1000000n,!0);else if(e==1){let e;try{e=BigInt(Math.round(performance.now()*1e6))}catch{e=0n}r.setBigUint64(n,e,!0)}else r.setBigUint64(n,0n,!0);return 0},fd_advise(e,t,n,r){return o.fds[e]==null?8:0},fd_allocate(e,t,n){return o.fds[e]==null?8:o.fds[e].fd_allocate(t,n)},fd_close(e){if(o.fds[e]!=null){let t=o.fds[e].fd_close();return o.fds[e]=void 0,t}return 8},fd_datasync(e){return o.fds[e]==null?8:o.fds[e].fd_sync()},fd_fdstat_get(e,t){if(o.fds[e]!=null){let{ret:n,fdstat:r}=o.fds[e].fd_fdstat_get();return r?.write_bytes(new DataView(o.inst.exports.memory.buffer),t),n}return 8},fd_fdstat_set_flags(e,t){return o.fds[e]==null?8:o.fds[e].fd_fdstat_set_flags(t)},fd_fdstat_set_rights(e,t,n){return o.fds[e]==null?8:o.fds[e].fd_fdstat_set_rights(t,n)},fd_filestat_get(e,t){if(o.fds[e]!=null){let{ret:n,filestat:r}=o.fds[e].fd_filestat_get();return r?.write_bytes(new DataView(o.inst.exports.memory.buffer),t),n}return 8},fd_filestat_set_size(e,t){return o.fds[e]==null?8:o.fds[e].fd_filestat_set_size(t)},fd_filestat_set_times(e,t,n,r){return o.fds[e]==null?8:o.fds[e].fd_filestat_set_times(t,n,r)},fd_pread(e,t,r,i,a){let s=new DataView(o.inst.exports.memory.buffer),c=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let l=n.read_bytes_array(s,t,r),u=0;for(let t of l){let{ret:n,data:r}=o.fds[e].fd_pread(t.buf_len,i);if(n!=0)return s.setUint32(a,u,!0),n;if(c.set(r,t.buf),u+=r.length,i+=BigInt(r.length),r.length!=t.buf_len)break}return s.setUint32(a,u,!0),0}return 8},fd_prestat_get(e,t){let n=new DataView(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let{ret:r,prestat:i}=o.fds[e].fd_prestat_get();return i?.write_bytes(n,t),r}return 8},fd_prestat_dir_name(e,t,n){if(o.fds[e]!=null){let{ret:r,prestat:i}=o.fds[e].fd_prestat_get();if(i==null)return r;let a=i.inner.pr_name;return new Uint8Array(o.inst.exports.memory.buffer).set(a.slice(0,n),t),a.byteLength>n?37:0}return 8},fd_pwrite(e,t,n,i,a){let s=new DataView(o.inst.exports.memory.buffer),c=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let l=r.read_bytes_array(s,t,n),u=0;for(let t of l){let n=c.slice(t.buf,t.buf+t.buf_len),{ret:r,nwritten:l}=o.fds[e].fd_pwrite(n,i);if(r!=0)return s.setUint32(a,u,!0),r;if(u+=l,i+=BigInt(l),l!=n.byteLength)break}return s.setUint32(a,u,!0),0}return 8},fd_read(e,t,r,i){let a=new DataView(o.inst.exports.memory.buffer),s=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let c=n.read_bytes_array(a,t,r),l=0;for(let t of c){let{ret:n,data:r}=o.fds[e].fd_read(t.buf_len);if(n!=0)return a.setUint32(i,l,!0),n;if(s.set(r,t.buf),l+=r.length,r.length!=t.buf_len)break}return a.setUint32(i,l,!0),0}return 8},fd_readdir(e,t,n,r,i){let a=new DataView(o.inst.exports.memory.buffer),s=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let c=0;for(;;){let{ret:l,dirent:u}=o.fds[e].fd_readdir_single(r);if(l!=0)return a.setUint32(i,c,!0),l;if(u==null)break;if(n-c<u.head_length()){c=n;break}let d=new ArrayBuffer(u.head_length());if(u.write_head_bytes(new DataView(d),0),s.set(new Uint8Array(d).slice(0,Math.min(d.byteLength,n-c)),t),t+=u.head_length(),c+=u.head_length(),n-c<u.name_length()){c=n;break}u.write_name_bytes(s,t,n-c),t+=u.name_length(),c+=u.name_length(),r=u.d_next}return a.setUint32(i,c,!0),0}return 8},fd_renumber(e,t){if(o.fds[e]!=null&&o.fds[t]!=null){let n=o.fds[t].fd_close();return n==0?(o.fds[t]=o.fds[e],o.fds[e]=void 0,0):n}return 8},fd_seek(e,t,n,r){let i=new DataView(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let{ret:a,offset:s}=o.fds[e].fd_seek(t,n);return i.setBigInt64(r,s,!0),a}return 8},fd_sync(e){return o.fds[e]==null?8:o.fds[e].fd_sync()},fd_tell(e,t){let n=new DataView(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let{ret:r,offset:i}=o.fds[e].fd_tell();return n.setBigUint64(t,i,!0),r}return 8},fd_write(e,t,n,i){let a=new DataView(o.inst.exports.memory.buffer),s=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let c=r.read_bytes_array(a,t,n),l=0;for(let t of c){let n=s.slice(t.buf,t.buf+t.buf_len),{ret:r,nwritten:c}=o.fds[e].fd_write(n);if(r!=0)return a.setUint32(i,l,!0),r;if(l+=c,c!=n.byteLength)break}return a.setUint32(i,l,!0),0}return 8},path_create_directory(e,t,n){let r=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let i=new TextDecoder(`utf-8`).decode(r.slice(t,t+n));return o.fds[e].path_create_directory(i)}return 8},path_filestat_get(e,t,n,r,i){let a=new DataView(o.inst.exports.memory.buffer),s=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let c=new TextDecoder(`utf-8`).decode(s.slice(n,n+r)),{ret:l,filestat:u}=o.fds[e].path_filestat_get(t,c);return u?.write_bytes(a,i),l}return 8},path_filestat_set_times(e,t,n,r,i,a,s){let c=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let l=new TextDecoder(`utf-8`).decode(c.slice(n,n+r));return o.fds[e].path_filestat_set_times(t,l,i,a,s)}return 8},path_link(e,t,n,r,i,a,s){let c=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null&&o.fds[i]!=null){let l=new TextDecoder(`utf-8`).decode(c.slice(n,n+r)),u=new TextDecoder(`utf-8`).decode(c.slice(a,a+s)),{ret:d,inode_obj:f}=o.fds[e].path_lookup(l,t);return f==null?d:o.fds[i].path_link(u,f,!1)}return 8},path_open(e,t,n,r,i,a,s,c,l){let u=new DataView(o.inst.exports.memory.buffer),f=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let p=new TextDecoder(`utf-8`).decode(f.slice(n,n+r));d.log(p);let{ret:m,fd_obj:h}=o.fds[e].path_open(t,p,i,a,s,c);if(m!=0)return m;o.fds.push(h);let g=o.fds.length-1;return u.setUint32(l,g,!0),0}return 8},path_readlink(e,t,n,r,i,a){let s=new DataView(o.inst.exports.memory.buffer),c=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let l=new TextDecoder(`utf-8`).decode(c.slice(t,t+n));d.log(l);let{ret:u,data:f}=o.fds[e].path_readlink(l);if(f!=null){let e=new TextEncoder().encode(f);if(e.length>i)return s.setUint32(a,0,!0),8;c.set(e,r),s.setUint32(a,e.length,!0)}return u}return 8},path_remove_directory(e,t,n){let r=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let i=new TextDecoder(`utf-8`).decode(r.slice(t,t+n));return o.fds[e].path_remove_directory(i)}return 8},path_rename(e,t,n,r,i,a){let s=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null&&o.fds[r]!=null){let c=new TextDecoder(`utf-8`).decode(s.slice(t,t+n)),l=new TextDecoder(`utf-8`).decode(s.slice(i,i+a)),{ret:u,inode_obj:d}=o.fds[e].path_unlink(c);if(d==null)return u;if(u=o.fds[r].path_link(l,d,!0),u!=0&&o.fds[e].path_link(c,d,!0)!=0)throw`path_link should always return success when relinking an inode back to the original place`;return u}return 8},path_symlink(e,t,n,r,i){let a=new Uint8Array(o.inst.exports.memory.buffer);return o.fds[n]==null?8:(new TextDecoder(`utf-8`).decode(a.slice(e,e+t)),new TextDecoder(`utf-8`).decode(a.slice(r,r+i)),58)},path_unlink_file(e,t,n){let r=new Uint8Array(o.inst.exports.memory.buffer);if(o.fds[e]!=null){let i=new TextDecoder(`utf-8`).decode(r.slice(t,t+n));return o.fds[e].path_unlink_file(i)}return 8},poll_oneoff(e,t,n){throw`async io not supported`},proc_exit(e){throw new f(e)},proc_raise(e){throw`raised signal `+e},sched_yield(){},random_get(e,t){let n=new Uint8Array(o.inst.exports.memory.buffer);for(let r=0;r<t;r++)n[e+r]=Math.random()*256|0},sock_recv(e,t,n){throw`sockets not supported`},sock_send(e,t,n){throw`sockets not supported`},sock_shutdown(e,t){throw`sockets not supported`},sock_accept(e,t){throw`sockets not supported`}}}};var m=class{fd_allocate(e,t){return 58}fd_close(){return 0}fd_fdstat_get(){return{ret:58,fdstat:null}}fd_fdstat_set_flags(e){return 58}fd_fdstat_set_rights(e,t){return 58}fd_filestat_get(){return{ret:58,filestat:null}}fd_filestat_set_size(e){return 58}fd_filestat_set_times(e,t,n){return 58}fd_pread(e,t){return{ret:58,data:/* @__PURE__ */ new Uint8Array}}fd_prestat_get(){return{ret:58,prestat:null}}fd_pwrite(e,t){return{ret:58,nwritten:0}}fd_read(e){return{ret:58,data:/* @__PURE__ */ new Uint8Array}}fd_readdir_single(e){return{ret:58,dirent:null}}fd_seek(e,t){return{ret:58,offset:0n}}fd_sync(){return 0}fd_tell(){return{ret:58,offset:0n}}fd_write(e){return{ret:58,nwritten:0}}path_create_directory(e){return 58}path_filestat_get(e,t){return{ret:58,filestat:null}}path_filestat_set_times(e,t,n,r,i){return 58}path_link(e,t,n){return 58}path_unlink(e){return{ret:58,inode_obj:null}}path_lookup(e,t){return{ret:58,inode_obj:null}}path_open(e,t,n,r,i,a){return{ret:54,fd_obj:null}}path_readlink(e){return{ret:58,data:null}}path_remove_directory(e){return 58}path_rename(e,t,n){return 58}path_unlink_file(e){return 58}},h=class{},g=class extends m{fd_allocate(e,t){if(!(this.file.size>e+t)){let n=new Uint8Array(Number(e+t));n.set(this.file.data,0),this.file.data=n}return 0}fd_fdstat_get(){return{ret:0,fdstat:new a(4,0)}}fd_filestat_set_size(e){if(this.file.size>e)this.file.data=new Uint8Array(this.file.data.buffer.slice(0,Number(e)));else{let t=new Uint8Array(Number(e));t.set(this.file.data,0),this.file.data=t}return 0}fd_read(e){let t=this.file.data.slice(Number(this.file_pos),Number(this.file_pos+BigInt(e)));return this.file_pos+=BigInt(t.length),{ret:0,data:t}}fd_pread(e,t){return{ret:0,data:this.file.data.slice(Number(t),Number(t+BigInt(e)))}}fd_seek(e,t){let n;switch(t){case 0:n=e;break;case 1:n=this.file_pos+e;break;case 2:n=BigInt(this.file.data.byteLength)+e;break;default:return{ret:28,offset:0n}}return n<0?{ret:28,offset:0n}:(this.file_pos=n,{ret:0,offset:this.file_pos})}fd_tell(){return{ret:0,offset:this.file_pos}}fd_write(e){if(this.file.readonly)return{ret:8,nwritten:0};if(this.file_pos+BigInt(e.byteLength)>this.file.size){let t=this.file.data;this.file.data=new Uint8Array(Number(this.file_pos+BigInt(e.byteLength))),this.file.data.set(t)}return this.file.data.set(e,Number(this.file_pos)),this.file_pos+=BigInt(e.byteLength),{ret:0,nwritten:e.byteLength}}fd_pwrite(e,t){if(this.file.readonly)return{ret:8,nwritten:0};if(t+BigInt(e.byteLength)>this.file.size){let n=this.file.data;this.file.data=new Uint8Array(Number(t+BigInt(e.byteLength))),this.file.data.set(n)}return this.file.data.set(e,Number(t)),{ret:0,nwritten:e.byteLength}}fd_filestat_get(){return{ret:0,filestat:this.file.stat()}}constructor(e){super(),this.file_pos=0n,this.file=e}},_=class extends m{fd_seek(e,t){return{ret:8,offset:0n}}fd_tell(){return{ret:8,offset:0n}}fd_allocate(e,t){return 8}fd_fdstat_get(){return{ret:0,fdstat:new a(3,0)}}fd_readdir_single(e){if(d.enabled&&(d.log(`readdir_single`,e),d.log(e,this.dir.contents.keys())),e==0n)return{ret:0,dirent:new i(1n,`.`,3)};if(e==1n)return{ret:0,dirent:new i(2n,`..`,3)};if(e>=BigInt(this.dir.contents.size)+2n)return{ret:0,dirent:null};let[t,n]=Array.from(this.dir.contents.entries())[Number(e-2n)];return{ret:0,dirent:new i(e+1n,t,n.stat().filetype)}}path_filestat_get(e,t){let{ret:n,path:r}=b.from(t);if(r==null)return{ret:n,filestat:null};let{ret:i,entry:a}=this.dir.get_entry_for_path(r);return a==null?{ret:i,filestat:null}:{ret:0,filestat:a.stat()}}path_lookup(e,t){let{ret:n,path:r}=b.from(e);if(r==null)return{ret:n,inode_obj:null};let{ret:i,entry:a}=this.dir.get_entry_for_path(r);return a==null?{ret:i,inode_obj:null}:{ret:0,inode_obj:a}}path_open(e,t,n,r,i,a){let{ret:o,path:s}=b.from(t);if(s==null)return{ret:o,fd_obj:null};let{ret:c,entry:l}=this.dir.get_entry_for_path(s);if(l==null){if(c!=44)return{ret:c,fd_obj:null};if((n&1)==1){let{ret:e,entry:r}=this.dir.create_entry_for_path(t,(n&2)==2);if(r==null)return{ret:e,fd_obj:null};l=r}else return{ret:44,fd_obj:null}}else if((n&4)==4)return{ret:20,fd_obj:null};return(n&2)==2&&l.stat().filetype!==3?{ret:54,fd_obj:null}:l.path_open(n,r,a)}path_create_directory(e){return this.path_open(0,e,3,0n,0n,0).ret}path_link(e,t,n){let{ret:r,path:i}=b.from(e);if(i==null)return r;if(i.is_dir)return 44;let{ret:a,parent_entry:o,filename:s,entry:c}=this.dir.get_parent_dir_and_entry_for_path(i,!0);if(o==null||s==null)return a;if(c!=null){let e=t.stat().filetype==3,r=c.stat().filetype==3;if(e&&r){if(n&&c instanceof x){if(c.contents.size!=0)return 55}else return 20}else if(e&&!r)return 54;else if(!e&&r)return 31;else if(t.stat().filetype!=4||c.stat().filetype!=4)return 20}return!n&&t.stat().filetype==3?63:(o.contents.set(s,t),0)}path_unlink(e){let{ret:t,path:n}=b.from(e);if(n==null)return{ret:t,inode_obj:null};let{ret:r,parent_entry:i,filename:a,entry:o}=this.dir.get_parent_dir_and_entry_for_path(n,!0);return i==null||a==null?{ret:r,inode_obj:null}:o==null?{ret:44,inode_obj:null}:(i.contents.delete(a),{ret:0,inode_obj:o})}path_unlink_file(e){let{ret:t,path:n}=b.from(e);if(n==null)return t;let{ret:r,parent_entry:i,filename:a,entry:o}=this.dir.get_parent_dir_and_entry_for_path(n,!1);return i==null||a==null||o==null?r:o.stat().filetype===3?31:(i.contents.delete(a),0)}path_remove_directory(e){let{ret:t,path:n}=b.from(e);if(n==null)return t;let{ret:r,parent_entry:i,filename:a,entry:o}=this.dir.get_parent_dir_and_entry_for_path(n,!1);return i==null||a==null||o==null?r:!(o instanceof x)||o.stat().filetype!==3?54:o.contents.size===0?i.contents.delete(a)?0:44:55}fd_filestat_get(){return{ret:0,filestat:this.dir.stat()}}fd_filestat_set_size(e){return 8}fd_read(e){return{ret:8,data:/* @__PURE__ */ new Uint8Array}}fd_pread(e,t){return{ret:8,data:/* @__PURE__ */ new Uint8Array}}fd_write(e){return{ret:8,nwritten:0}}fd_pwrite(e,t){return{ret:8,nwritten:0}}constructor(e){super(),this.dir=e}},v=class extends _{fd_prestat_get(){return{ret:0,prestat:c.dir(this.prestat_name)}}constructor(e,t){super(new x(t)),this.prestat_name=e}},y=class extends h{path_open(e,t,n){if(this.readonly&&(t&BigInt(64))==BigInt(64))return{ret:63,fd_obj:null};if((e&8)==8){if(this.readonly)return{ret:63,fd_obj:null};this.data=new Uint8Array([])}let r=new g(this);return n&1&&r.fd_seek(0n,2),{ret:0,fd_obj:r}}get size(){return BigInt(this.data.byteLength)}stat(){return new o(4,this.size)}constructor(e,t){super(),this.data=new Uint8Array(e),this.readonly=!!t?.readonly}};let b=class e{static from(t){let n=new e;if(n.is_dir=t.endsWith(`/`),t.startsWith(`/`))return{ret:76,path:null};if(t.includes(`\0`))return{ret:28,path:null};for(let e of t.split(`/`))if(e!==``&&e!==`.`){if(e===`..`){if(n.parts.pop()==null)return{ret:76,path:null}}else n.parts.push(e)}return{ret:0,path:n}}to_path_string(){let e=this.parts.join(`/`);return this.is_dir&&(e+=`/`),e}constructor(){this.parts=[],this.is_dir=!1}};var x=class e extends h{path_open(e,t,n){return{ret:0,fd_obj:new _(this)}}stat(){return new o(3,0n)}get_entry_for_path(t){let n=this;for(let r of t.parts){if(!(n instanceof e))return{ret:54,entry:null};let t=n.contents.get(r);if(t!==void 0)n=t;else return d.log(r),{ret:44,entry:null}}return t.is_dir&&n.stat().filetype!=3?{ret:54,entry:null}:{ret:0,entry:n}}get_parent_dir_and_entry_for_path(t,n){let r=t.parts.pop();if(r===void 0)return{ret:28,parent_entry:null,filename:null,entry:null};let{ret:i,entry:a}=this.get_entry_for_path(t);if(a==null)return{ret:i,parent_entry:null,filename:null,entry:null};if(!(a instanceof e))return{ret:54,parent_entry:null,filename:null,entry:null};let o=a.contents.get(r);return o===void 0?n?{ret:0,parent_entry:a,filename:r,entry:null}:{ret:44,parent_entry:null,filename:null,entry:null}:t.is_dir&&o.stat().filetype!=3?{ret:54,parent_entry:null,filename:null,entry:null}:{ret:0,parent_entry:a,filename:r,entry:o}}create_entry_for_path(t,n){let{ret:r,path:i}=b.from(t);if(i==null)return{ret:r,entry:null};let{ret:a,parent_entry:o,filename:s,entry:c}=this.get_parent_dir_and_entry_for_path(i,!0);if(o==null||s==null)return{ret:a,entry:null};if(c!=null)return{ret:20,entry:null};d.log(`create`,i);let l;return l=n?new e(/* @__PURE__ */ new Map):new y(/* @__PURE__ */ new ArrayBuffer(0)),o.contents.set(s,l),c=l,{ret:0,entry:c}}constructor(e){super(),this.contents=e instanceof Array?new Map(e):e}},S=class e extends m{fd_filestat_get(){return{ret:0,filestat:new o(2,BigInt(0))}}fd_fdstat_get(){let e=new a(2,0);return e.fs_rights_base=BigInt(64),{ret:0,fdstat:e}}fd_write(e){return this.write(e),{ret:0,nwritten:e.byteLength}}static lineBuffered(t){let n=new TextDecoder(`utf-8`,{fatal:!1}),r=``;return new e(e=>{r+=n.decode(e,{stream:!0});let i=r.split(`
`);for(let[e,n]of i.entries())e<i.length-1?t(n):r=n})}constructor(e){super(),this.write=e}};let C=1<<20;function w(e){e=Math.max(1,Math.min(24,e|0));let t=null,n={threads:e,workers:[],calls:new Int32Array(typeof SharedArrayBuffer==`function`?new SharedArrayBuffer(8):/* @__PURE__ */ new ArrayBuffer(8)),imports:{threads:()=>t?e:1,run:(r,i,a,o,s)=>(Atomics.add(n.calls,0,1),n.calls[1]=r,t(r,i,a,o,s,e))},async start(r,i,a,{spin:o,timeout:s=3e4}={}){if(e<=1)return n;let c=await WebAssembly.instantiate(i,{env:{memory:r}}),l=c.exports.__data_end.value;if(l>C)throw Error(`kernel module data ends at ${l}, past ${C}`);c.exports.__stack_pointer.value=2621440,c.exports.ant_par_init(),o!=null&&c.exports.ant_par_set_spin(o);let u=0,d=null,f=Promise.all(Array.from({length:e-1},(e,t)=>new Promise((e,o)=>{let s=a(t+1),c=t=>{let n=t?.data??t;n===`ready`?(u++,e()):n?.error&&o(Error(n.error))};s.on?(s.on(`message`,c),s.on(`error`,o)):(s.onmessage=c,s.onerror=e=>o(e.error??Error(e.message))),s.postMessage({module:i,memory:r,sp:C+(t+2)*1572864}),n.workers.push(s)}))),p=new Promise(e=>{d=setTimeout(()=>e(`late`),s)}),m=await Promise.race([f.then(()=>void 0,e=>e instanceof Error?e:Error(String(e?.message??e))),p]).finally(()=>clearTimeout(d));if(m!==void 0){n.warning=m===`late`?`${u} of ${e-1} kernel threads started within ${s/1e3}s; running on one thread`:`a kernel thread failed to start (${m.message}); running on one thread`,console.warn(`ant-web: ${n.warning}`);for(let e of n.workers)e.terminate?.();return n.workers=[],n.threads=1,n}return n.kernel=c,t=c.exports.ant_par_main,n},stop(){n.kernel?.exports.ant_par_stop();for(let e of n.workers)e.terminate?.()}};return n}let T=e=>{try{return WebAssembly.validate(new Uint8Array(e))}catch{return!1}};function E(e){let t=[1,e.length,...e];return[0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,t.length,...t]}let D=[253,12,...Array(16).fill(0)];function O(){let e=globalThis;return{wasm:typeof WebAssembly==`object`,simd128:T(E([0,...D,11])),relaxedSimd:T(E([0,...D,...D,...D,253,147,2,11])),crossOriginIsolated:e.crossOriginIsolated===!0,sharedMemory:typeof SharedArrayBuffer==`function`&&e.crossOriginIsolated===!0,opfs:typeof e.navigator?.storage?.getDirectory==`function`,webgpu:!!e.navigator?.gpu,cores:e.navigator?.hardwareConcurrency??1,deviceMemoryGB:e.navigator?.deviceMemory??null}}let ee=new Uint32Array([0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,961987163,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,310598401,607225278,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0xfc19dc6,604807628,770255983,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x6ca6351,338241895,666307205,773529912,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,275423344,430227734,506948616,659060556,883997877,958139571,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2]);var k=class{constructor(){this.h=new Uint32Array([0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,528734635,0x5be0cd19]),this.w=/* @__PURE__ */ new Uint32Array(64),this.buf=/* @__PURE__ */ new Uint8Array(64),this.fill=0,this.length=0}block(e,t){let n=this.w,r=this.h;for(let r=0;r<16;r++)n[r]=e[t+4*r]<<24|e[t+4*r+1]<<16|e[t+4*r+2]<<8|e[t+4*r+3];for(let e=16;e<64;e++){let t=n[e-15],r=n[e-2],i=(t>>>7|t<<25)^(t>>>18|t<<14)^t>>>3,a=(r>>>17|r<<15)^(r>>>19|r<<13)^r>>>10;n[e]=n[e-16]+i+n[e-7]+a|0}let i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7];for(let e=0;e<64;e++){let t=(c>>>6|c<<26)^(c>>>11|c<<21)^(c>>>25|c<<7),r=d+t+(c&l^~c&u)+ee[e]+n[e]|0,f=((i>>>2|i<<30)^(i>>>13|i<<19)^(i>>>22|i<<10))+(i&a^i&o^a&o)|0;d=u,u=l,l=c,c=s+r|0,s=o,o=a,a=i,i=r+f|0}r[0]+=i,r[1]+=a,r[2]+=o,r[3]+=s,r[4]+=c,r[5]+=l,r[6]+=u,r[7]+=d}update(e){let t=0,n=e.length;if(this.length+=n,this.fill){for(;this.fill<64&&t<n;)this.buf[this.fill++]=e[t++];if(this.fill<64)return this;this.block(this.buf,0),this.fill=0}for(;t+64<=n;t+=64)this.block(e,t);for(;t<n;)this.buf[this.fill++]=e[t++];return this}hex(){let e=this.length*8,t=new Uint8Array((this.fill<56?56:120)-this.fill+8);t[0]=128;let n=new DataView(t.buffer);n.setUint32(t.length-8,Math.floor(e/2**32)),n.setUint32(t.length-4,e>>>0);let r=this.length;return this.update(t),this.length=r,Array.from(this.h,e=>e.toString(16).padStart(8,`0`)).join(``)}},A=class e extends Error{constructor(e,t){super(t),this.name=`AntError`,this.code=e}static from(t){return t instanceof e?t:new e(t?.code??`internal`,String(t?.message??t))}};async function j(){try{return await(await navigator.storage.getDirectory()).getDirectoryHandle(`desert-ant`,{create:!0})}catch{return null}}async function M(e,t,n,r,i){try{await e.getFileHandle(t+`.ok`);let a=await(await e.getFileHandle(t)).createSyncAccessHandle();try{if(a.getSize()!==n)return!1;let e=new Uint8Array(Math.min(4194304,n));for(let t=0;t<n;){let o=a.read(e.subarray(0,Math.min(e.length,n-t)),{at:t});if(o<=0)return!1;r(e.subarray(0,o),t),t+=o,i(t)}return!0}finally{a.close()}}catch{return!1}}var N=class{reason=null;#e=/* @__PURE__ */ new Set;stop(e){if(!this.reason){this.reason=e;for(let t of this.#e)t(e)}}on(e){return this.#e.add(e),()=>this.#e.delete(e)}};async function te(e,{sha256:t,size:n},r,i=()=>{},{cache:a=!0,hfToken:o,stop:s=new N,stallSeconds:c=30}={}){if(s.reason)throw s.reason;let l=a?await j():null;if(l&&await M(l,t,n,r,i))return`cache`;let u=0,d=null,f=null,p,m=new AbortController,h=new Promise((e,t)=>{p=t});h.catch(()=>{});let g=e=>{f||(f=e,m.abort(),p(e))},_=s.on(g);s.reason&&g(s.reason);let v=()=>{clearTimeout(d),Number.isFinite(c)&&(d=setTimeout(()=>g(new A(`network`,`fetching ${e} stalled at ${u} of ${n} bytes for ${c}s`)),c*1e3))},y=e=>Promise.race([e,h]),b=null,x=null;try{v();let a,s=o&&e.startsWith(`https://huggingface.co/`)?{Authorization:`Bearer ${o}`}:void 0;try{a=await y(fetch(e,{signal:m.signal,...s&&{headers:s}}))}catch(t){throw f??new A(`network`,`fetching ${e} failed: ${t.message??t}`)}if(!a.ok)throw new A(`network`,`fetching ${e}: HTTP ${a.status}`);if(l)try{let e=await navigator.storage.estimate?.();(!e||e.quota-e.usage>n*1.1)&&(await l.removeEntry(t+`.ok`).catch(()=>{}),b=await(await l.getFileHandle(t,{create:!0})).createSyncAccessHandle(),b.truncate(0))}catch{b=null}let c=new k;for(x=a.body.getReader();;){let{done:a,value:o}=await y(x.read());if(f)throw f;if(a)break;if(v(),u+o.length>n)throw new A(`integrity`,`${e} is longer than the ${n} bytes expected`);if(c.update(o),r(o,u),b)try{b.write(o,{at:u})}catch{try{b.close()}catch{}b=null,await l.removeEntry(t).catch(()=>{})}u+=o.length,i(u)}if(x=null,u!==n)throw new A(`integrity`,`${e} ended at ${u} of ${n} bytes`);let d=c.hex();if(d!==t)throw new A(`integrity`,`${e} hashes to ${d}, not the pinned ${t}`);if(b)try{b.flush(),b.close(),b=null,await l.getFileHandle(t+`.ok`,{create:!0})}catch{if(b){try{b.close()}catch{}b=null}await l.removeEntry(t).catch(()=>{})}}catch(e){throw f??e}finally{clearTimeout(d),_(),m.abort(),x?.cancel().catch(()=>{}),b&&(b.close(),await l.removeEntry(t).catch(()=>{}))}return`network`}function P(e,t){if(!/^v\d+\.\d+\.\d+$/.test(e))return!1;let n=t.slice(1).split(`.`).map(Number);for(let[t,r]of e.slice(1).split(`.`).map(Number).entries())if(r!==n[t])return r<n[t];return!0}let ne={voz:`a8ad38f4144d12445dce0e32a723859816596c1c667906c062df97c94a81e741`,clips:`756373f1f29cdd140e08a7d2e8d9dd9f29fd09eb9dadf299f65de69eafff7899`,ear:`538d66c747024d4ef2ae33aef273817c7baea21171430fef0c2713a66bb6af18`,eye:`95750930bb7bb00f3233e0fea8aab1ce3392c724e0934206cc1fbd2e98155921`,groove:`48775b6a5c4c68e195304def7f4d31f66b5ea1bbbe9558cb2d934c9e6b009414`,toxic:`db477e6fe2642e0b004808384ae29a0c19c43affa8f216d3ede1dd6cd23f6e2b`,who:`6321db030dcff196a694610c047cb10f632ab95420746dae67723bd46c13c273`};async function re({repo:e,revision:t}){let n=await navigator.storage.getDirectory();for(let t of[`desert-ant-models`,...e.split(`/`)])n=await n.getDirectoryHandle(t);for await(let e of n.keys())if(P(e,t))try{let t=await n.getDirectoryHandle(e),r=await t.getDirectoryHandle(`.dal-meta`),[i,...a]=(await(await(await r.getFileHandle(`manifest`)).getFile()).text()).split(`
`);if(i!==`DAL1`)continue;for(let e of a){let[n,r]=e.split(`	`);if(n!==`F`)continue;let i=r.split(`/`),a=i.pop(),o=t;try{let e=[];for(let t of i)e.push([o,t]),o=await o.getDirectoryHandle(t);await o.removeEntry(a).catch(e=>{if(e.name!==`NotFoundError`)throw e});for(let[t,n]of e.reverse())try{await t.removeEntry(n)}catch(e){if(e.name!==`InvalidModificationError`&&e.name!==`NotFoundError`)throw e}}catch(e){if(e.name!==`NotFoundError`)throw e}}await r.removeEntry(`manifest`),await t.removeEntry(`.dal-meta`),await n.removeEntry(e)}catch{}}async function ie(e,t,n,r){try{let i=await j();if(!i)return;let a=e[t],o=Object.values(r).map(e=>e.sha256);for(let e of o)await i.getFileHandle(e),await i.getFileHandle(e+`.ok`);let s=t+`.`+(n||`default`)+`.`;for(let e of o)await i.getFileHandle(s+a.revision+`.`+e,{create:!0});let c=new Set(Object.values(e).flatMap(e=>[e.files,...Object.values(e.variants??{})]).flatMap(e=>Object.values(e).map(e=>e.sha256)));async function l(e){if(!c.has(e))for(let t of[e,e+`.ok`])try{await i.removeEntry(t)}catch(e){if(e.name!==`NotFoundError`)throw e}}ne[t]&&await l(ne[t]);for await(let e of i.keys()){if(!e.startsWith(s))continue;let t=/^(v\d+\.\d+\.\d+)\.([a-f0-9]{64})$/.exec(e.slice(s.length));if(!t||!P(t[1],a.revision))continue;let[,n,r]=t;n===a.revision&&o.includes(r)||(await l(r),await i.removeEntry(e))}if(t===`voz`&&globalThis.caches)for(let e of await caches.keys())e.startsWith(`desert-ant-voz-`)&&P(e.slice(15),a.revision)&&await caches.delete(e);n||await re(a)}catch{}}let ae={1:`conformer`,2:`vision`,3:`text`,4:`decoder`,5:`vit`,6:`audio`,7:`diarizer`,8:`enhance`,9:`audiocnn`},F=[3,4];function oe(e){if(e.length<24)return null;let t=new DataView(e.buffer,e.byteOffset,e.byteLength);if(t.getUint32(0,!0)!==0x4b544e41)return null;let n=t.getUint32(4,!0),r=t.getUint32(8,!0),i=t.getUint32(12,!0),a=t.getUint32(16,!0),o=[],s=24,c=new TextDecoder;for(let n=0;n<a&&s+2<=e.length;n++){let n=t.getUint16(s,!0);if(s+2+n+16>e.length)break;let r=c.decode(e.subarray(s+2,s+2+n));o.push({name:r,offset:Number(t.getBigUint64(s+2+n,!0)),size:Number(t.getBigUint64(s+10+n,!0))}),s+=2+n+16}return{version:n,family:r,familyName:ae[r]??null,alignment:i,entries:o,complete:o.length===a}}let I={repo:`desert-ant-labs/face`,revision:`v1.1.0`,family:`vision`,sha256:`a8a63dbb3c5286b4b9c18a315eaff1e249f7e798bb4a47c2421ac5a6286b3322`,size:7639325},L={repo:`desert-ant-labs/face`,revision:`v1.1.0`,family:`vision`,sha256:`dcbd69bf6299fa7bba7562e51560733846e0254963c973bb781ae8101faae776`,size:9583808},R={voz:{repo:`desert-ant-labs/voz`,revision:`v0.7.0`,kind:`voz`,core:`voz`,family:`conformer`,files:{"meta.web.json":{sha256:`b90f60764d501830d4689178a2940a43472847bf702234cecd4af0fed6d2ac17`,size:577},"vocab.json":{sha256:`3eb2f73e8853dce5156c2ed97c0b1bb84eb4ebd201eb1761d15977fc1ea31490`,size:78654},"embedding.f16":{sha256:`07163e5f6f8a68f9ffeed7a8ff770c68098c2db216232321912188bd614b9a72`,size:0xa00500},"ant/encoder.antk":{sha256:`7def8b0981dbbfa4ba1c6390d014184f4de27c03a4c0b722920fd0539c8be58f`,size:387874848}}},clips:{repo:`desert-ant-labs/clips`,revision:`v0.2.1`,kind:`binding`,core:`clips`,family:`text`,files:{"clip_tokenizer.bin":{sha256:`f14166c0b746be5e4581954bfbbf0ec04b54c1eae3485f7abd8f62aa28a38fb4`,size:4081378},"ant/clips.antk":{sha256:`7ec1bf2277439e8f1c862cd054e7b3927b772198ed9e8013081c33fc20aef995`,size:297133764}}},title:{repo:`desert-ant-labs/title`,revision:`v0.4.0`,kind:`binding`,core:`title`,family:`decoder`,files:{"ant/title.antk":{sha256:`855ecfede8541f915175b03295f9b5a8e1a97adab07a2f3c07ea58812ebc4c6d`,size:0xeb68004}}},moderator:{repo:`desert-ant-labs/moderator`,revision:`v1.3.0`,kind:`binding`,core:`moderator`,family:`vision`,files:{"ant/moderator.antk":{sha256:`a29b97a99615ed225ba324fa1e3a5cf02255a69018dfe15e753e4d5c20cef03e`,size:9316640}}},align:{repo:`desert-ant-labs/align`,revision:`v1.2.0`,kind:`binding`,core:`align`,family:`audiocnn`,files:{"ant/align.antk":{sha256:`dac3e24c325d620b885a397c274a9507b108a9eb116b6c48ee5eebe6bd5aeb90`,size:970656},"refiner_config.json":{sha256:`78e08e86beed911272cd7f60ce41cc8572ac735e4f1a79d9b6fb35dd16c06e93`,size:388},"mel_filters.bin":{sha256:`7c77b3f1132c3957b39b79b5bef3983465029075b87044d0d274959205ed052a`,size:41120},"calibrator.bin":{sha256:`be95ba25b9963e62b56fa50d5992206b59618ce27a0d9e5021eff9fa8643b039`,size:70220}}},clear:{repo:`desert-ant-labs/clear`,revision:`v0.4.1`,kind:`binding`,core:`clear`,family:`enhance`,files:{"ant/clear-studio.antk":{sha256:`14dc205f5c1c1b82d278f6c63aafe76db1ce2676cc80302db9078a5ce1e8cdab`,size:24200288}}},ear:{repo:`desert-ant-labs/ear`,revision:`v0.2.1`,kind:`binding`,core:`ear`,family:`vit`,files:{"ant/ear.antk":{sha256:`ae8bf7fd096c98735ab168a3a2b33ae434ba14a28da1a263f95b24e5b0786454`,size:0xd57d60},"languages.json":{sha256:`0a08f30dec26ad25730a1fa9375a5d693f5a159032d0cd7818007b7dbc3eae18`,size:628},"ear_meta.json":{sha256:`765ce37471abf2e2d4654f2230b917e5628ccbedc3fbdefc8a77fd108cdba82e`,size:2068},"mel_filters.f32":{sha256:`a3099fcba1a7f30f229b230011146ea0140db8de4f467b44aaa5de70bcc0f325`,size:64328}}},emo:{repo:`desert-ant-labs/emo`,revision:`v0.8.0`,kind:`binding`,core:`emo`,family:`text`,files:{"ant/emo.antk":{sha256:`80018fcb9e891c8e00213975550cbef377a5323d7259f5db8dbc15a57cd0666b`,size:0x9d3020},"emo_meta.json":{sha256:`a3143258ac4099de65367cd4598073f1f5ce94f0eb505a30331762619967d3f6`,size:6280},"emo_tokenizer.bin":{sha256:`f54462a7a2344f15c9430ed4e399c49444f890dd6094c745a0c5391690bf019d`,size:733197}}},eye:{repo:`desert-ant-labs/eye`,revision:`v1.2.0`,kind:`binding`,core:`eye`,family:`vit`,files:{"ant/eye.antk":{sha256:`965d93eca0da175d61569ea88524f847aa54b58f5755b6e80f8be6f5861efe5c`,size:76966368},"eye_meta.json":{sha256:`c63c7c0386436c64d7833ceddd87258f962928f145f8f9cfb2b79f3422191919`,size:280069},"ant/face_detect.antk":I},variants:{faceprints:{"ant/eye.antk":{sha256:`965d93eca0da175d61569ea88524f847aa54b58f5755b6e80f8be6f5861efe5c`,size:76966368},"eye_meta.json":{sha256:`c63c7c0386436c64d7833ceddd87258f962928f145f8f9cfb2b79f3422191919`,size:280069},"ant/face_detect.antk":I,"ant/face.antk":L}}},face:{repo:`desert-ant-labs/face`,revision:`v1.1.0`,kind:`binding`,core:`face`,family:`vision`,files:{"ant/face_detect.antk":{sha256:I.sha256,size:I.size},"ant/face.antk":{sha256:L.sha256,size:L.size}},variants:{detector:{"ant/face_detect.antk":{sha256:I.sha256,size:I.size}}}},gist:{repo:`desert-ant-labs/gist`,revision:`v2.3.0`,kind:`binding`,core:`gist`,family:`text`,files:{"ant/gist.antk":{sha256:`b51a13a6787950ad44af7b157ad46554d28104cf2cd07e042b6f8e1ef092f4f6`,size:74552160},"gist_tokenizer.bin":{sha256:`95081ee4239ab56b27f1df505e159a64156cbd4d700147d7ea7f50ec46cadad3`,size:4625812},"gist_config.json":{sha256:`bcd41c4d9f8ff983792a7fcc5189777e248e3e9156a8517393cd4b448d8f981d`,size:796},"taxonomy.json":{sha256:`ad94b05564ffd4af1e102984fbd54751b699ce7cfce49b9c8854f0feb4157d0a`,size:8018}}},groove:{repo:`desert-ant-labs/groove`,revision:`v1.1.0`,kind:`binding`,core:`groove`,family:`vit`,files:{"ant/groove.antk":{sha256:`e7f6c0fb6634e43a1126d18237e89129c7beb94a4a26f864ead394102eff4da4`,size:3714592},"groove_meta.json":{sha256:`18047a401386058d0c9d0a32be5e3da603f3b6c0c172dc1222ae7628d5379a6f`,size:1599},"mel_filters.f32":{sha256:`133bddc0d94877553e8a161703c0de36e086efb93aef672b3b9f03b1ebf0c6a6`,size:262664}}},redact:{repo:`desert-ant-labs/redact`,revision:`v0.4.3`,kind:`binding`,core:`redact`,family:`text`,files:{"ant/redact.antk":{sha256:`8ddfc24a46cb656ad681313e6accc4433ec330e6b56be743706aaedfd8cb9f34`,size:25073504},"redact_tokenizer.bin":{sha256:`81bc354dc99285e05b8f70edca9df3afbd83dfa4b0cea18d0448ab17ce58aae2`,size:391416},"labels.json":{sha256:`228835734235f85ec4bf31391a296aa6e8a36684e1171e841ac94f7b3f9b430a`,size:3842}}},shapes:{repo:`desert-ant-labs/shapes`,revision:`v2.3.0`,kind:`binding`,core:`shapes`,family:`vit`,files:{"ant/shapes.antk":{sha256:`33618599a8d6a58e592ff6a9e7af3ccb47bcaa037b25bd9f3c79643f9c7c2eed`,size:762656},"shapes_meta.json":{sha256:`cd5f108082d67ffdf6b038c6cd97cf18f10b6b50ec627e562774fab5d421ff20`,size:9343}}},toxic:{repo:`desert-ant-labs/toxic`,revision:`v0.2.3`,kind:`binding`,core:`toxic`,family:`text`,files:{"ant/toxic.antk":{sha256:`44995c948b675569a27341197a173a5e60c55dd0e9d9925cf9998fcb3a6d16c6`,size:94554028},"toxic_meta.json":{sha256:`9d9f2a978cde37801330590ee42f39eea85776e72c17023a7b1305a9b563f7e1`,size:2337},"toxic_tokenizer.bin":{sha256:`11712520c8aa365c2eecf92fa0a719fba84645bc793dafc3aeffcecdad9be80f`,size:9412432}}},uhm:{repo:`desert-ant-labs/uhm`,revision:`v1.2.1`,kind:`binding`,core:`uhm`,family:`audio`,files:{"ant/uhm.antk":{sha256:`3441714ceede0a4c4ec4f3192fb84880f3838f0315df6c333190ff2ed9e5055a`,size:25074976}}},who:{repo:`desert-ant-labs/who`,revision:`v0.3.5`,kind:`binding`,core:`who`,family:`diarizer`,files:{"ant/who.antk":{sha256:`87e9f486fda1da7e166f237aa576f759a209e32c8e706b77526e5d71fa5b1f4d`,size:23838752},"ant/voice.antk":{family:`vision`,sha256:`4533d18cc26b9683cf7f559b88ade80bf2e4782e6d0f5e1b437510eb94f127f9`,size:5355872},"who_meta.json":{sha256:`37b2a3191f5d990c8985bd15bc7f9844fd2dda7d18fd7129f5e4e280af53bac7`,size:4103},"who_mel_banks.f32":{sha256:`730d76d5d2099d964c705c82c4556e2b10792d287666aa97edb0633f88f08ce0`,size:23652},"who_voice_banks.f32":{sha256:`df33ff45ac021f5d014356b4e9ab4b9f91fadd836649962ee6e89eadfcd264e3`,size:82248},"who_embed.f16":{sha256:`2f2cb55e4370c30b3d5f0401bf421e018fcc8633f5d3aef225375704c60a8c1c`,size:2621960}}}};var se=/* @__PURE__ */ t({attn:()=>de,attq:()=>ue,common:()=>z,conv:()=>pe,glu:()=>fe,ln:()=>le,qmm:()=>B,qmmf:()=>V,qmmh:()=>H,qmmp:()=>me,qmmu:()=>W,qmmx:()=>U,quant:()=>ce,quantS:()=>ve,sub0:()=>he,subdw:()=>ge,subflat:()=>_e});let z=`
var<private> KZ: u32;
fn keep(x: f32) -> f32 { return bitcast<f32>(bitcast<u32>(x) ^ KZ); }
const C_INV720 = 0.0013888889225199819;
override SOFT_FMA: bool = false;
fn xsplit(a: f32) -> vec2<f32> {
  let big = abs(a) > bitcast<f32>(0x71800000u);
  let x = keep(select(a, a * bitcast<f32>(0x30800000u), big));
  let c = keep(4097.0 * x);
  let h = keep(c - keep(c - x));
  let l = keep(x - h);
  let u = select(1.0, bitcast<f32>(0x4e800000u), big);
  return vec2<f32>(keep(h * u), keep(l * u));
}
fn two_sum(a: f32, b: f32) -> vec2<f32> {
  let x = keep(a + b);
  let bb = keep(x - a);
  let r = keep(keep(a - keep(x - bb)) + keep(b - bb));
  return vec2<f32>(x, r);
}
fn soft_fma(a: f32, b: f32, c: f32) -> f32 {
  let uh = keep(a * b);
  if (uh == 0.0 || isinf_(uh) || uh != uh || isinf_(c) || c != c) { return uh + c; }
  let k = clamp((i32((bitcast<u32>(a) >> 23u) & 0xffu) - i32((bitcast<u32>(b) >> 23u) & 0xffu)) / 2, -100, 100);
  let a2 = keep(a * bitcast<f32>(u32(127 - k) << 23u));
  let b2 = keep(b * bitcast<f32>(u32(127 + k) << 23u));
  let A = xsplit(a2);
  let B = xsplit(b2);
  let ul = keep(keep(keep(keep(keep(A.x * B.x) - uh) + keep(A.x * B.y)) + keep(A.y * B.x)) + keep(A.y * B.y));
  let t = two_sum(c, uh);
  let v = two_sum(t.y, ul);
  var vh = v.x;
  if (v.y != 0.0 && (bitcast<u32>(vh) & 1u) == 0u) { vh = select(next_down(vh), next_up(vh), v.y > 0.0); }
  return keep(t.x + vh);
}
fn isinf_(x: f32) -> bool { return (bitcast<u32>(x) & 0x7fffffffu) == 0x7f800000u; }
fn xfma(a: f32, b: f32, c: f32) -> f32 { if (SOFT_FMA) { return soft_fma(a, b, c); } return fma(a, b, c); }
fn xfma4(a: vec4<f32>, b: vec4<f32>, c: vec4<f32>) -> vec4<f32> {
  if (SOFT_FMA) { return vec4<f32>(soft_fma(a.x, b.x, c.x), soft_fma(a.y, b.y, c.y), soft_fma(a.z, b.z, c.z), soft_fma(a.w, b.w, c.w)); }
  return fma(a, b, c);
}

fn cbits(u: u32) -> f32 { return bitcast<f32>(u); }
fn next_up(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(1u, b - 1u, q < 0.0), b + 1u, q > 0.0)); }
fn next_down(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(0x80000001u, b + 1u, q < 0.0), b - 1u, q > 0.0)); }
fn fdiv_n(a: f32, b: f32) -> f32 {
  var y = 1.0 / b;
  var e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  var q = a * y;
  var r = xfma(-q, b, a);
  q = xfma(r, y, q);
  r = xfma(-q, b, a);
  if (r == 0.0 || q == 0.0) { return q; }
  let q2 = select(next_down(q), next_up(q), (r > 0.0) == (b > 0.0));
  let r2 = xfma(-q2, b, a);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return q;
}
fn fdiv(a: f32, b: f32) -> f32 {
  if (abs(b) > cbits(0x7b800000u)) { let q = fdiv_n(a, b * cbits(0x2f800000u)); return q * cbits(0x2f800000u); }
  return fdiv_n(a, b);
}
fn frcp1(b: f32) -> f32 {
  if (b > cbits(0x7b800000u)) { return fdiv(1.0, b); }
  var y = 1.0 / b;
  let e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  let r = xfma(-y, b, 1.0);
  if (r == 0.0) { return y; }
  let q2 = select(next_down(y), next_up(y), r > 0.0);
  let r2 = xfma(-q2, b, 1.0);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return y;
}
fn fsqrt(a: f32) -> f32 {
  var c = sqrt(a);
  var r = xfma(-c, c, a);
  c = xfma(r, fdiv(0.5, c), c);
  for (var i = 0; i < 2; i++) {
    r = xfma(-c, c, a);
    if (r > 0.0) {
      let h = (next_up(c) - c) * 0.5;
      if (xfma(-2.0 * c, h, r) > 0.0) { c = next_up(c); }
    } else if (r < 0.0) {
      let h = (c - next_down(c)) * 0.5;
      if (xfma(2.0 * c, h, r) < 0.0) { c = next_down(c); }
    }
  }
  return c;
}
fn vexp(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let t = x * cbits(0x3fb8aa3bu);
  let n = round(t);
  let r0 = xfma(-n, cbits(0x3f317200u), x);
  let r = xfma(-n, cbits(0x35bfbe8eu), r0);
  var p = cbits(0x3ab60b61u);
  p = xfma(p, r, cbits(0x3c088889u));
  p = xfma(p, r, cbits(0x3d2aaaabu));
  p = xfma(p, r, cbits(0x3e2aaaabu));
  p = xfma(p, r, 0.5);
  p = xfma(p, r, 1.0);
  p = xfma(p, r, 1.0);
  let e = bitcast<f32>((i32(n) + 127) << 23u);
  return p * e;
}
fn vexpm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexp(v); }
var<private> EXP_HI: array<u32, 32> = array<u32, 32>(
  0x3f800000u, 0x3f82cd87u, 0x3f85aac3u, 0x3f88980fu, 0x3f8b95c2u, 0x3f8ea43au, 0x3f91c3d3u, 0x3f94f4f0u,
  0x3f9837f0u, 0x3f9b8d3au, 0x3f9ef532u, 0x3fa27043u, 0x3fa5fed7u, 0x3fa9a15bu, 0x3fad583fu, 0x3fb123f6u,
  0x3fb504f3u, 0x3fb8fbafu, 0x3fbd08a4u, 0x3fc12c4du, 0x3fc5672au, 0x3fc9b9beu, 0x3fce248cu, 0x3fd2a81eu,
  0x3fd744fdu, 0x3fdbfbb8u, 0x3fe0ccdfu, 0x3fe5b907u, 0x3feac0c7u, 0x3fefe4bau, 0x3ff5257du, 0x3ffa83b3u);
var<private> EXP_LO: array<u32, 32> = array<u32, 32>(
  0x00000000u, 0xb34ea7a9u, 0x334f9891u, 0xb37eda4bu, 0xb260aba1u, 0xb3697465u, 0x33675624u, 0xb32e0212u,
  0x33231b71u, 0xb30c5563u, 0x33412342u, 0x30c3125au, 0xb32c9d5eu, 0xb3162b08u, 0xb22deaf6u, 0xb37c5aa8u,
  0x32cfe77au, 0x330ec5f7u, 0xb3414fe8u, 0xb2d6663eu, 0x320aa837u, 0xb37323a2u, 0x3228fc24u, 0xb35c1daau,
  0xb2d4a58au, 0xb3504a1cu, 0xb21eab59u, 0xb2441be6u, 0xb24116deu, 0xb348464au, 0x32292436u, 0xb2923758u);
fn vexpcr(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let kx = x * cbits(0x4238aa3bu);
  let k = round(kx);
  let r0 = xfma(-k, cbits(0x3cb17000u), x);
  let p = -k * cbits(0x35860000u);
  let r = keep(r0 + p);
  let rb = keep(r - r0);
  let re = keep(r0 - keep(r - rb)) + keep(p - rb);
  let rl = xfma(-k, cbits(0xae82e308u), re);
  let rr = r * r;
  let c = xfma(xfma(xfma(r, cbits(0x3c088889u), cbits(0x3d2aaaabu)), r, cbits(0x3e2aaaabu)), r, 0.5);
  let q = rr * c;
  let ki = i32(k);
  let th = bitcast<f32>(EXP_HI[ki & 31]);
  let tl = bitcast<f32>(EXP_LO[ki & 31]);
  let s = xfma(th, r, th);
  let se = xfma(th, r, th - s);
  let small = xfma(th, xfma(rl, q, xfma(rl, r, rl)), xfma(th, q, xfma(tl, r, tl)));
  let t = keep(se + small);
  let tb = keep(t - se);
  let te = keep(se - keep(t - tb)) + keep(small - tb);
  var ti = bitcast<i32>(t);
  if (te != 0.0 && (ti & 1) == 0) { ti += select(-1, 1, (te > 0.0) == (t > 0.0)); }
  let y = s + bitcast<f32>(ti);
  let e = bitcast<f32>(((ki >> 5u) + 127) << 23u);
  return y * e;
}
fn vexpcrm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexpcr(v); }
fn mul_sig(x: f32, y: f32) -> f32 {
  let ny = 0.0 - y;
  let d = 1.0 + vexp(ny);
  if (d < cbits(0x7e800000u)) { return x * frcp1(d); }
  let dd = d * cbits(0x00800000u);
  let t = fdiv(8388608.0, dd);
  var m = round(t);
  let r = xfma(-m, dd, 8388608.0);
  let hd = dd * 0.5;
  let odd = (u32(m) & 1u) == 1u;
  if (r > hd || (r == hd && odd)) { m = m + 1.0; } else if (r < -hd || (r == -hd && odd)) { m = m - 1.0; }
  let p = x * m;
  let p1 = p * cbits(0x0d800000u);
  return p1 * cbits(0x27000000u);
}
fn silu_q(x: f32) -> f32 { let nx = 0.0 - x; let d = 1.0 + vexp(nx); return fdiv(x, d); }
fn q8(v: f32, inv: f32) -> i32 { let t = v * inv; return clamp(i32(round(t)), -128, 127); }
fn qinv(amax: f32) -> f32 { if (amax > 0.0) { return fdiv(127.0, amax); } return 0.0; }
fn qscale(amax: f32) -> f32 { return fdiv(amax, 127.0); }
fn pack4(a: i32, b: i32, c: i32, d: i32) -> u32 {
  return (u32(a) & 0xffu) | ((u32(b) & 0xffu) << 8u) | ((u32(c) & 0xffu) << 16u) | ((u32(d) & 0xffu) << 24u);
}
`,ce=z+`
struct P { K: u32, ldx: u32, silu: u32, xoff: u32, z: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> q: array<u32>;
@group(0) @binding(2) var<storage, read_write> s: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
var<workgroup> red: array<f32, 256>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let m = wg.x;
  let e = p.K / 256u;
  let base = p.xoff + m * p.ldx + t * e;
  var v: array<f32, 16>;
  var amax = 0.0;
  for (var i = 0u; i < e; i++) {
    var a = x[base + i];
    if (p.silu != 0u) { a = silu_q(a); }
    v[i] = a;
    amax = max(amax, abs(a));
  }
  red[t] = amax;
  workgroupBarrier();
  for (var st = 128u; st > 0u; st >>= 1u) {
    if (t < st) { red[t] = max(red[t], red[t + st]); }
    workgroupBarrier();
  }
  let am = red[0];
  let inv = qinv(am);
  for (var i = 0u; i < e; i += 4u) {
    q[(m * p.K + t * e + i) / 4u] = pack4(q8(v[i], inv), q8(v[i + 1u], inv), q8(v[i + 2u], inv), q8(v[i + 3u], inv));
  }
  if (t == 0u) { s[m] = qscale(am); }
}
`,B=z+`
struct P { M: u32, N: u32, K: u32, ldy: u32, act: u32, hasbias: u32, z: u32 }
@group(0) @binding(0) var<storage, read> a16: array<vec4<u32>>;
@group(0) @binding(1) var<storage, read> w16: array<vec4<u32>>;
@group(0) @binding(2) var<storage, read> sa: array<f32>;
@group(0) @binding(3) var<storage, read> sw: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> y: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
const BKW = 32u;
const LDV = 9u;
var<workgroup> sa16: array<vec4<u32>, 576>;
var<workgroup> sw16: array<vec4<u32>, 576>;
fn d4(a: vec4<u32>, b: vec4<u32>) -> i32 {
  return dot4I8Packed(a.x, b.x) + dot4I8Packed(a.y, b.y) + dot4I8Packed(a.z, b.z) + dot4I8Packed(a.w, b.w);
}
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let tx = t % 16u;
  let ty = t / 16u;
  let mb0 = wg.x * 64u;
  let nb0 = wg.y * 64u;
  let K4 = p.K / 4u;
  var acc: array<array<i32, 4>, 4>;
  for (var k = 0u; k < K4; k += BKW) {
    workgroupBarrier();
    for (var e = t; e < 64u * 8u; e += 256u) {
      let r = e / 8u;
      let qq = e % 8u;
      sa16[r * LDV + qq] = a16[((mb0 + r) * K4 + k) / 4u + qq];
      sw16[r * LDV + qq] = w16[((nb0 + r) * K4 + k) / 4u + qq];
    }
    workgroupBarrier();
    for (var qq = 0u; qq < 8u; qq++) {
      var av: array<vec4<u32>, 4>;
      var wv: array<vec4<u32>, 4>;
      for (var i = 0u; i < 4u; i++) { av[i] = sa16[(ty + 16u * i) * LDV + qq]; wv[i] = sw16[(tx + 16u * i) * LDV + qq]; }
      for (var i = 0u; i < 4u; i++) {
        for (var j = 0u; j < 4u; j++) { acc[i][j] += d4(av[i], wv[j]); }
      }
    }
  }
  for (var i = 0u; i < 4u; i++) {
    let m = mb0 + ty + 16u * i;
    for (var j = 0u; j < 4u; j++) {
      let n = nb0 + tx + 16u * j;
      let v = f32(acc[i][j]);
      let sc = sw[n] * sa[m];
      var o = xfma(v, sc, select(0.0, bias[n], p.hasbias != 0u));
      if (p.act == 1u) { o = select(0.0, o, o > 0.0); }
      if (m < p.M) { y[m * p.ldy + n] = o; }
    }
  }
}
`,le=z+`
struct P { a: f32, mode: u32, w1: u32, b1: u32, w2: u32, b2: u32, z: u32 }
@group(0) @binding(0) var<storage, read_write> x: array<vec4<f32>>;
@group(0) @binding(1) var<storage, read_write> h: array<vec4<f32>>;
@group(0) @binding(2) var<storage, read> nw: array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> q: array<u32>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<storage, read> nw2: array<vec4<f32>>;
@group(0) @binding(6) var<uniform> p: P;
var<workgroup> rowx: array<vec4<f32>, 1024>;
var<workgroup> lane_s: array<f32, 16>;
var<workgroup> lane_q: array<f32, 16>;
var<workgroup> smean: array<f32, 4>;
var<workgroup> sk: array<f32, 4>;
var<workgroup> samax: array<f32, 4>;
var<workgroup> red: array<f32, 64>;
fn stats(t: u32) {
  if (t < 16u) {
    let rr = t / 4u;
    let l = t % 4u;
    var sm = 0.0;
    var sq = 0.0;
    for (var i = 0u; i < 256u; i++) {
      let v = rowx[rr * 256u + i][l];
      sm = sm + v;
      sq = xfma(v, v, sq);
    }
    lane_s[t] = sm;
    lane_q[t] = sq;
  }
  workgroupBarrier();
  if (t < 4u) {
    let b = t * 4u;
    let S = keep(lane_s[b] + lane_s[b + 1u]) + keep(lane_s[b + 2u] + lane_s[b + 3u]);
    let Q = keep(lane_q[b] + lane_q[b + 1u]) + keep(lane_q[b + 2u] + lane_q[b + 3u]);
    let mn = S * (1.0 / 1024.0);
    let qn = Q * (1.0 / 1024.0);
    let vr = max(xfma(-mn, mn, qn), 0.0);
    let ve = vr + cbits(0x3727c5acu);
    smean[t] = mn;
    sk[t] = fdiv(1.0, fsqrt(ve));
  }
  workgroupBarrier();
}
fn apply(t: u32, second: bool) {
  var am = array<f32, 4>(0.0, 0.0, 0.0, 0.0);
  for (var e = t; e < 1024u; e += 64u) {
    let rr = e / 256u;
    let c = e % 256u;
    let v = rowx[e];
    var w: vec4<f32>;
    var b: vec4<f32>;
    if (second) { w = nw2[p.w2 / 4u + c]; b = nw2[p.b2 / 4u + c]; } else { w = nw[p.w1 / 4u + c]; b = nw[p.b1 / 4u + c]; }
    let d = v - smean[rr];
    let dk = d * sk[rr];
    let yv = xfma4(dk, w, b);
    rowx[e] = yv;
    am[rr] = max(am[rr], max(max(abs(yv.x), abs(yv.y)), max(abs(yv.z), abs(yv.w))));
  }
  for (var rr = 0u; rr < 4u; rr++) {
    red[t] = am[rr];
    workgroupBarrier();
    for (var st = 32u; st > 0u; st >>= 1u) {
      if (t < st) { red[t] = max(red[t], red[t + st]); }
      workgroupBarrier();
    }
    if (t == 0u) { samax[rr] = red[0]; }
    workgroupBarrier();
  }
}
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let r0 = wg.x * 4u;
  let mode = p.mode & 3u;
  for (var e = t; e < 1024u; e += 64u) {
    let at = r0 * 256u + e;
    var v = x[at];
    if (p.a != 0.0) {
      let hv = h[at];
      var ah = hv;
      if (p.a != 1.0) { ah = hv * p.a; }
      v = v + ah;
      if (mode == 0u) { x[at] = v; }
    }
    rowx[e] = v;
  }
  workgroupBarrier();
  stats(t);
  apply(t, false);
  for (var e = t; e < 1024u; e += 64u) { if (mode == 0u) { h[r0 * 256u + e] = rowx[e]; } else { x[r0 * 256u + e] = rowx[e]; } }
  workgroupBarrier();
  if (mode == 1u) {
    stats(t);
    apply(t, true);
    for (var e = t; e < 1024u; e += 64u) { h[r0 * 256u + e] = rowx[e]; }
  }
  for (var e = t; e < 1024u; e += 64u) {
    let rr = e / 256u;
    let inv = qinv(samax[rr]);
    let yv = rowx[e];
    q[r0 * 256u + e] = pack4(q8(yv.x, inv), q8(yv.y, inv), q8(yv.z, inv), q8(yv.w, inv));
    if (e % 256u == 0u) { s[r0 + rr] = qscale(samax[rr]); }
  }
}
`,ue=z+`
struct P { F: u32, frames: u32, KP: u32, heads: u32, T: u32, Tk: u32, z: u32 }
@group(0) @binding(0) var<storage, read> qkv: array<f32>;
@group(0) @binding(1) var<storage, read> u: array<f32>;
@group(0) @binding(2) var<storage, read> vv: array<f32>;
@group(0) @binding(3) var<storage, read> rel: array<f32>;
@group(0) @binding(4) var<storage, read_write> c8: array<u32>;
@group(0) @binding(5) var<storage, read_write> cs: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
@group(0) @binding(7) var<storage, read> wins: array<vec4<u32>>;
const D = 128u;
var<workgroup> red: array<f32, 32>;
@compute @workgroup_size(32)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) l: u32) {
  KZ = p.z;
  let row = wg.x;
  let h = wg.y;
  let W = p.heads * D;
  let win = wins[wg.z];
  let R0 = win.x;
  let T = win.y;
  let Tk = win.z;
  let KP = win.w;
  if (row >= 5u * KP) { return; }
  let base = wg.z * p.heads * 5u * p.KP + h * 5u * KP + row;
  var kind = 0u;
  var live = false;
  var src = 0u;
  if (row < KP) { kind = 0u; live = row < Tk; src = (R0 + row) * 3u * W + W + h * D; }
  else if (row < 3u * KP) { kind = 1u; let c = row - KP; live = c + 1u < T + Tk; src = (p.F - T + c) * W + h * D; }
  else if (row < 4u * KP) { kind = 2u; let i = row - 3u * KP; live = i < T; src = (R0 + i) * 3u * W + h * D; }
  else { kind = 3u; let i = row - 4u * KP; live = i < T; src = (R0 + i) * 3u * W + h * D; }
  var v: array<f32, 4>;
  var amax = 0.0;
  for (var k = 0u; k < 4u; k++) {
    let d = l * 4u + k;
    var xv = 0.0;
    if (live) {
      if (kind == 1u) { xv = rel[src + d]; } else { xv = qkv[src + d]; }
      if (kind == 2u) { xv = xv + u[h * D + d]; }
      if (kind == 3u) { xv = xv + vv[h * D + d]; }
    }
    v[k] = xv;
    amax = max(amax, abs(xv));
  }
  red[l] = amax;
  workgroupBarrier();
  for (var st = 16u; st > 0u; st >>= 1u) {
    if (l < st) { red[l] = max(red[l], red[l + st]); }
    workgroupBarrier();
  }
  let am = red[0];
  let inv = qinv(am);
  if (live) { c8[base * 32u + l] = pack4(q8(v[0], inv), q8(v[1], inv), q8(v[2], inv), q8(v[3], inv)); }
  else { c8[base * 32u + l] = 0u; }
  if (l == 0u) { cs[base * 4u] = select(0.0, qscale(am), live); }
}
`,de=z+`
struct P { frames: u32, scale: f32, KP: u32, heads: u32, T: u32, Tk: u32, z: u32 }
@group(0) @binding(0) var<storage, read> qkv: array<f32>;
@group(0) @binding(1) var<storage, read> c8: array<u32>;
@group(0) @binding(2) var<storage, read> cs: array<f32>;
@group(0) @binding(3) var<storage, read_write> o: array<f32>;
@group(0) @binding(4) var<uniform> p: P;
@group(0) @binding(5) var<storage, read> wins: array<vec4<u32>>;
const D = 128u;
const QB = 16u;
const KMAX = 192u;
var<workgroup> S: array<f32, 3072>;
var<workgroup> qq: array<u32, 1024>;
var<workgroup> red: array<f32, 128>;
var<workgroup> smx: array<f32, 16>;
var<workgroup> stot: array<f32, 16>;
fn score(qrow: u32, kw: ptr<function, array<u32, 32>>, sb: f32, qs: u32) -> f32 {
  var a = 0;
  for (var w = 0u; w < 32u; w++) { a += dot4I8Packed(qq[qrow * 32u + w], (*kw)[w]); }
  let sc = sb * cs[qs * 4u];
  return xfma(f32(a), sc, 0.0);
}
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let i0 = wg.x * QB;
  let h = wg.y;
  let W = p.heads * D;
  let win = wins[wg.z];
  let R0 = win.x;
  let T = win.y;
  let Tk = win.z;
  let KP = win.w;
  if (i0 >= T) { return; }
  let hb = wg.z * p.heads * 5u * p.KP + h * 5u * KP;
  for (var e = t; e < 2u * QB * 32u; e += 256u) {
    let which = e / (QB * 32u);
    let r = (e / 32u) % QB;
    let w = e % 32u;
    qq[e] = c8[(hb + (3u + which) * KP + i0 + r) * 32u + w];
  }
  workgroupBarrier();
  if (t < Tk) {
    let kr = hb + t;
    var kw: array<u32, 32>;
    for (var w = 0u; w < 32u; w++) { kw[w] = c8[kr * 32u + w]; }
    let sk = cs[kr * 4u];
    for (var r = 0u; r < QB; r++) {
      let i = i0 + r;
      if (i >= T) { break; }
      S[r * KMAX + t] = score(r, &kw, sk, hb + 3u * KP + i);
    }
  }
  workgroupBarrier();
  let iend = min(i0 + QB, T);
  let c0 = T - iend;
  let c1 = T - 1u - i0 + Tk;
  for (var c = c0 + t; c < c1; c += 256u) {
    let pr = hb + KP + c;
    var rw: array<u32, 32>;
    for (var w = 0u; w < 32u; w++) { rw[w] = c8[pr * 32u + w]; }
    let sr = cs[pr * 4u];
    for (var r = 0u; r < QB; r++) {
      let i = i0 + r;
      if (i >= T) { break; }
      let j = i32(c) - i32(T - 1u - i);
      if (j < 0 || j >= i32(Tk)) { continue; }
      let pp = score(QB + r, &rw, sr, hb + 4u * KP + i);
      let xv = (S[r * KMAX + u32(j)] + pp) * p.scale;
      S[r * KMAX + u32(j)] = xv;
    }
  }
  workgroupBarrier();
  let JL = Tk & ~3u;
  if (t < QB * 8u) {
    let r = t / 8u;
    let l = t % 8u;
    var mx = bitcast<f32>(0xff800000u | (p.T & 0u));
    for (var j = l; j < Tk; j += 8u) { mx = max(mx, S[r * KMAX + j]); }
    red[t] = mx;
  }
  workgroupBarrier();
  if (t < QB) {
    var mx = red[t * 8u];
    for (var l = 1u; l < 8u; l++) { mx = max(mx, red[t * 8u + l]); }
    smx[t] = mx;
  }
  workgroupBarrier();
  if (t < QB * 8u) {
    let r = t / 8u;
    let l = t % 8u;
    let mx = smx[r];
    var acc = 0.0;
    if (l < 4u) {
      for (var j = l; j < JL; j += 4u) {
        let d = S[r * KMAX + j] - mx;
        let e = vexpm(d);
        S[r * KMAX + j] = e;
        acc = acc + e;
      }
    }
    red[t] = acc;
  }
  workgroupBarrier();
  if (t < QB) {
    let b8 = t * 8u;
    var total = keep(red[b8] + red[b8 + 1u]) + keep(red[b8 + 2u] + red[b8 + 3u]);
    for (var j = JL; j < Tk; j++) {
      let d = S[t * KMAX + j] - smx[t];
      let e = vexpcrm(d);
      S[t * KMAX + j] = e;
      total = total + e;
    }
    stot[t] = total;
  }
  workgroupBarrier();
  for (var e = t; e < QB * KMAX; e += 256u) {
    let r = e / KMAX;
    let j = e % KMAX;
    if (j >= Tk) { continue; }
    let total = stot[r];
    if (j < JL) { let inv = fdiv(1.0, total); S[e] = S[e] * inv; } else { S[e] = fdiv(S[e], total); }
  }
  workgroupBarrier();
  let d = t % D;
  let r0 = t / D;
  var c: array<f32, 8>;
  let vb = R0 * 3u * W + 2u * W + h * D + d;
  for (var j = 0u; j < Tk; j++) {
    let v = qkv[vb + j * 3u * W];
    for (var k = 0u; k < 8u; k++) { c[k] = xfma(S[(r0 + 2u * k) * KMAX + j], v, c[k]); }
  }
  for (var k = 0u; k < 8u; k++) {
    let i = i0 + r0 + 2u * k;
    if (i < T) { o[(R0 + i) * W + h * D + d] = c[k]; }
  }
}
`,fe=z+`
struct P { W: u32, n: u32, z: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> g: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3<u32>, @builtin(num_workgroups) nw: vec3<u32>) {
  KZ = p.z;
  let i = gid.x + gid.y * nw.x * 256u;
  if (i >= p.n) { return; }
  let m = i / p.W;
  let c = i % p.W;
  g[i] = mul_sig(x[m * 2u * p.W + c], x[m * 2u * p.W + p.W + c]);
}
`,pe=z+`
struct P { T: u32, K: u32, z: u32, r0: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> dw: array<f32>;
@group(0) @binding(2) var<storage, read> db: array<f32>;
@group(0) @binding(3) var<storage, read_write> q: array<u32>;
@group(0) @binding(4) var<storage, read_write> s: array<f32>;
@group(0) @binding(5) var<uniform> p: P;
@group(0) @binding(6) var<storage, read> wins: array<vec4<u32>>;
const W = 1024u;
var<workgroup> red: array<f32, 256>;
var<workgroup> codes: array<i32, 1024>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let tt = wg.x;
  let R0 = wins[wg.y].x;
  let T = wins[wg.y].y;
  if (tt >= T) { return; }
  let pad = i32(p.K) / 2;
  var v: array<f32, 4>;
  var amax = 0.0;
  for (var i = 0u; i < 4u; i++) {
    let c = i * 256u + t;
    var acc = db[c];
    if (tt < T) {
      for (var k = 0; k < i32(p.K); k++) {
        let st = i32(tt) + k - pad;
        if (st >= 0 && st < i32(T)) { acc = xfma(dw[u32(k) * W + c], x[(R0 + u32(st)) * W + c], acc); }
      }
    }
    let yv = mul_sig(acc, acc);
    v[i] = select(0.0, yv, tt < T);
    amax = max(amax, abs(v[i]));
  }
  red[t] = amax;
  workgroupBarrier();
  for (var st = 128u; st > 0u; st >>= 1u) {
    if (t < st) { red[t] = max(red[t], red[t + st]); }
    workgroupBarrier();
  }
  let am = red[0];
  let inv = qinv(am);
  for (var i = 0u; i < 4u; i++) { codes[i * 256u + t] = q8(v[i], inv); }
  workgroupBarrier();
  q[(R0 + tt) * 256u + t] = pack4(codes[4u * t], codes[4u * t + 1u], codes[4u * t + 2u], codes[4u * t + 3u]);
  if (t == 0u) { s[R0 + tt] = qscale(am); }
}
`,V=z+`
struct P { M: u32, N: u32, K: u32, ldy: u32, act: u32, hasbias: u32, z: u32 }
@group(0) @binding(0) var<storage, read> a4: array<u32>;
@group(0) @binding(1) var<storage, read> w4: array<u32>;
@group(0) @binding(2) var<storage, read> sa: array<f32>;
@group(0) @binding(3) var<storage, read> sw: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> y: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
const BKW = 8u;
const LDV = 9u;
var<workgroup> saf: array<vec4<f32>, 576>;
var<workgroup> swf: array<vec4<f32>, 576>;
@compute @workgroup_size(256)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let tx = t % 16u;
  let ty = t / 16u;
  let mb0 = wg.x * 64u;
  let nb0 = wg.y * 64u;
  let K4 = p.K / 4u;
  var acc: array<array<i32, 4>, 4>;
  var facc: array<array<f32, 4>, 4>;
  for (var k = 0u; k < K4; k += BKW) {
    workgroupBarrier();
    for (var e = t; e < 64u * BKW; e += 256u) {
      let r = e / BKW;
      let qq = e % BKW;
      saf[r * LDV + qq] = vec4<f32>(unpack4xI8(a4[(mb0 + r) * K4 + k + qq]));
      swf[r * LDV + qq] = vec4<f32>(unpack4xI8(w4[(nb0 + r) * K4 + k + qq]));
    }
    workgroupBarrier();
    for (var qq = 0u; qq < BKW; qq++) {
      var av: array<vec4<f32>, 4>;
      var wv: array<vec4<f32>, 4>;
      for (var i = 0u; i < 4u; i++) { av[i] = saf[(ty + 16u * i) * LDV + qq]; wv[i] = swf[(tx + 16u * i) * LDV + qq]; }
      for (var i = 0u; i < 4u; i++) {
        for (var j = 0u; j < 4u; j++) { facc[i][j] += dot(av[i], wv[j]); }
      }
    }
    if ((k + BKW) % 256u == 0u || k + BKW >= K4) {
      for (var i = 0u; i < 4u; i++) {
        for (var j = 0u; j < 4u; j++) { acc[i][j] += i32(facc[i][j]); facc[i][j] = 0.0; }
      }
    }
  }
  for (var i = 0u; i < 4u; i++) {
    let m = mb0 + ty + 16u * i;
    for (var j = 0u; j < 4u; j++) {
      let n = nb0 + tx + 16u * j;
      let v = f32(acc[i][j]);
      let sc = sw[n] * sa[m];
      var o = xfma(v, sc, select(0.0, bias[n], p.hasbias != 0u));
      if (p.act == 1u) { o = select(0.0, o, o > 0.0); }
      if (m < p.M) { y[m * p.ldy + n] = o; }
    }
  }
}
`;function H(e,t,n,r,i=16){let a=e/n*(t/r);return`enable f16;
struct P { M: u32, N: u32, K: u32, ldy: u32, act: u32, hasbias: u32, z: u32 }
@group(0) @binding(0) var<storage, read> a4: array<u32>;
@group(0) @binding(1) var<storage, read> w4: array<u32>;
@group(0) @binding(2) var<storage, read> sa: array<f32>;
@group(0) @binding(3) var<storage, read> sw: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> y: array<vec4<f32>>;
@group(0) @binding(6) var<uniform> p: P;
const BM = ${e}u; const BN = ${t}u; const TM = ${n}u; const TN = ${r}u; const BK = 16u; const NT = ${a}u;
var<workgroup> As: array<vec4<f16>, ${16*e/4}>;
var<workgroup> Ws: array<vec4<f16>, ${16*t/4}>;
fn h4(w: u32) -> vec4<f16> { return vec4<f16>(unpack4xI8(w)) * f16(0.0078125); }
@compute @workgroup_size(${a})
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  let tn = t % (BN / TN);
  let tm = t / (BN / TN);
  let m0 = wg.x * BM;
  let n0 = wg.y * BN;
  let K4 = p.K / 4u;
  var acc: array<vec4<f32>, ${n*r/4}>;
  for (var k = 0u; k < K4; k += BK / 4u) {
    for (var e = t; e < (BM / 4u) * (BK / 4u); e += NT) {
      let r = (e / (BK / 4u)) * 4u;
      let w = e % (BK / 4u);
      let base = (m0 + r) * K4 + k + w;
      let v0 = h4(a4[base]); let v1 = h4(a4[base + K4]); let v2 = h4(a4[base + 2u * K4]); let v3 = h4(a4[base + 3u * K4]);
      for (var i = 0u; i < 4u; i++) { As[(w * 4u + i) * (BM / 4u) + r / 4u] = vec4<f16>(v0[i], v1[i], v2[i], v3[i]); }
    }
    for (var e = t; e < (BN / 4u) * (BK / 4u); e += NT) {
      let r = (e / (BK / 4u)) * 4u;
      let w = e % (BK / 4u);
      let base = (n0 + r) * K4 + k + w;
      let v0 = h4(w4[base]); let v1 = h4(w4[base + K4]); let v2 = h4(w4[base + 2u * K4]); let v3 = h4(w4[base + 3u * K4]);
      for (var i = 0u; i < 4u; i++) { Ws[(w * 4u + i) * (BN / 4u) + r / 4u] = vec4<f16>(v0[i], v1[i], v2[i], v3[i]); }
    }
    workgroupBarrier();
    var hacc: array<vec4<f16>, ${n*r/4}>;
    for (var kk = 0u; kk < BK; kk++) {
      if (kk % ${i}u == 0u && kk > 0u) {
        for (var i = 0u; i < ${n*r/4}u; i++) { acc[i] += vec4<f32>(hacc[i]); hacc[i] = vec4<f16>(0.0); }
      }
      var av: array<vec4<f16>, ${n/4}>;
      var wv: array<vec4<f16>, ${r/4}>;
      for (var i = 0u; i < TM / 4u; i++) { av[i] = As[kk * (BM / 4u) + tm * (TM / 4u) + i]; }
      for (var j = 0u; j < TN / 4u; j++) { wv[j] = Ws[kk * (BN / 4u) + tn * (TN / 4u) + j]; }
      for (var i = 0u; i < TM; i++) {
        let a = vec4<f16>(av[i / 4u][i % 4u]);
        for (var j = 0u; j < TN / 4u; j++) { hacc[i * (TN / 4u) + j] = fma(a, wv[j], hacc[i * (TN / 4u) + j]); }
      }
    }
    for (var i = 0u; i < ${n*r/4}u; i++) { acc[i] += vec4<f32>(hacc[i]); }
    workgroupBarrier();
  }
  for (var i = 0u; i < TM; i++) {
    let m = m0 + tm * TM + i;
    if (m >= p.M) { break; }
    for (var j = 0u; j < TN / 4u; j++) {
      let n = n0 + tn * TN + j * 4u;
      let sc = vec4<f32>(sw[n], sw[n + 1u], sw[n + 2u], sw[n + 3u]) * (sa[m] * 16384.0);
      var b = vec4<f32>(0.0);
      if (p.hasbias != 0u) { b = vec4<f32>(bias[n], bias[n + 1u], bias[n + 2u], bias[n + 3u]); }
      var o = fma(acc[i * (TN / 4u) + j], sc, b);
      if (p.act == 1u) { o = max(o, vec4<f32>(0.0)); }
      y[(m * p.ldy + n) / 4u] = o;
    }
  }
}`}function U(e,t,n,r,i=!1,a=16,o=!1){let s=e/n*(t/r),c=i?`f16`:`f32`;return(i?`enable f16;
`:``)+`
var<private> KZ: u32;
fn keep(x: f32) -> f32 { return bitcast<f32>(bitcast<u32>(x) ^ KZ); }
const C_INV720 = 0.0013888889225199819;
override SOFT_FMA: bool = false;
fn xsplit(a: f32) -> vec2<f32> {
  let big = abs(a) > bitcast<f32>(0x71800000u);
  let x = keep(select(a, a * bitcast<f32>(0x30800000u), big));
  let c = keep(4097.0 * x);
  let h = keep(c - keep(c - x));
  let l = keep(x - h);
  let u = select(1.0, bitcast<f32>(0x4e800000u), big);
  return vec2<f32>(keep(h * u), keep(l * u));
}
fn two_sum(a: f32, b: f32) -> vec2<f32> {
  let x = keep(a + b);
  let bb = keep(x - a);
  let r = keep(keep(a - keep(x - bb)) + keep(b - bb));
  return vec2<f32>(x, r);
}
fn soft_fma(a: f32, b: f32, c: f32) -> f32 {
  let uh = keep(a * b);
  if (uh == 0.0 || isinf_(uh) || uh != uh || isinf_(c) || c != c) { return uh + c; }
  let k = clamp((i32((bitcast<u32>(a) >> 23u) & 0xffu) - i32((bitcast<u32>(b) >> 23u) & 0xffu)) / 2, -100, 100);
  let a2 = keep(a * bitcast<f32>(u32(127 - k) << 23u));
  let b2 = keep(b * bitcast<f32>(u32(127 + k) << 23u));
  let A = xsplit(a2);
  let B = xsplit(b2);
  let ul = keep(keep(keep(keep(keep(A.x * B.x) - uh) + keep(A.x * B.y)) + keep(A.y * B.x)) + keep(A.y * B.y));
  let t = two_sum(c, uh);
  let v = two_sum(t.y, ul);
  var vh = v.x;
  if (v.y != 0.0 && (bitcast<u32>(vh) & 1u) == 0u) { vh = select(next_down(vh), next_up(vh), v.y > 0.0); }
  return keep(t.x + vh);
}
fn isinf_(x: f32) -> bool { return (bitcast<u32>(x) & 0x7fffffffu) == 0x7f800000u; }
fn xfma(a: f32, b: f32, c: f32) -> f32 { if (SOFT_FMA) { return soft_fma(a, b, c); } return fma(a, b, c); }
fn xfma4(a: vec4<f32>, b: vec4<f32>, c: vec4<f32>) -> vec4<f32> {
  if (SOFT_FMA) { return vec4<f32>(soft_fma(a.x, b.x, c.x), soft_fma(a.y, b.y, c.y), soft_fma(a.z, b.z, c.z), soft_fma(a.w, b.w, c.w)); }
  return fma(a, b, c);
}

fn cbits(u: u32) -> f32 { return bitcast<f32>(u); }
fn next_up(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(1u, b - 1u, q < 0.0), b + 1u, q > 0.0)); }
fn next_down(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(0x80000001u, b + 1u, q < 0.0), b - 1u, q > 0.0)); }
fn fdiv_n(a: f32, b: f32) -> f32 {
  var y = 1.0 / b;
  var e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  var q = a * y;
  var r = xfma(-q, b, a);
  q = xfma(r, y, q);
  r = xfma(-q, b, a);
  if (r == 0.0 || q == 0.0) { return q; }
  let q2 = select(next_down(q), next_up(q), (r > 0.0) == (b > 0.0));
  let r2 = xfma(-q2, b, a);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return q;
}
fn fdiv(a: f32, b: f32) -> f32 {
  if (abs(b) > cbits(0x7b800000u)) { let q = fdiv_n(a, b * cbits(0x2f800000u)); return q * cbits(0x2f800000u); }
  return fdiv_n(a, b);
}
fn frcp1(b: f32) -> f32 {
  if (b > cbits(0x7b800000u)) { return fdiv(1.0, b); }
  var y = 1.0 / b;
  let e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  let r = xfma(-y, b, 1.0);
  if (r == 0.0) { return y; }
  let q2 = select(next_down(y), next_up(y), r > 0.0);
  let r2 = xfma(-q2, b, 1.0);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return y;
}
fn fsqrt(a: f32) -> f32 {
  var c = sqrt(a);
  var r = xfma(-c, c, a);
  c = xfma(r, fdiv(0.5, c), c);
  for (var i = 0; i < 2; i++) {
    r = xfma(-c, c, a);
    if (r > 0.0) {
      let h = (next_up(c) - c) * 0.5;
      if (xfma(-2.0 * c, h, r) > 0.0) { c = next_up(c); }
    } else if (r < 0.0) {
      let h = (c - next_down(c)) * 0.5;
      if (xfma(2.0 * c, h, r) < 0.0) { c = next_down(c); }
    }
  }
  return c;
}
fn vexp(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let t = x * cbits(0x3fb8aa3bu);
  let n = round(t);
  let r0 = xfma(-n, cbits(0x3f317200u), x);
  let r = xfma(-n, cbits(0x35bfbe8eu), r0);
  var p = cbits(0x3ab60b61u);
  p = xfma(p, r, cbits(0x3c088889u));
  p = xfma(p, r, cbits(0x3d2aaaabu));
  p = xfma(p, r, cbits(0x3e2aaaabu));
  p = xfma(p, r, 0.5);
  p = xfma(p, r, 1.0);
  p = xfma(p, r, 1.0);
  let e = bitcast<f32>((i32(n) + 127) << 23u);
  return p * e;
}
fn vexpm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexp(v); }
var<private> EXP_HI: array<u32, 32> = array<u32, 32>(
  0x3f800000u, 0x3f82cd87u, 0x3f85aac3u, 0x3f88980fu, 0x3f8b95c2u, 0x3f8ea43au, 0x3f91c3d3u, 0x3f94f4f0u,
  0x3f9837f0u, 0x3f9b8d3au, 0x3f9ef532u, 0x3fa27043u, 0x3fa5fed7u, 0x3fa9a15bu, 0x3fad583fu, 0x3fb123f6u,
  0x3fb504f3u, 0x3fb8fbafu, 0x3fbd08a4u, 0x3fc12c4du, 0x3fc5672au, 0x3fc9b9beu, 0x3fce248cu, 0x3fd2a81eu,
  0x3fd744fdu, 0x3fdbfbb8u, 0x3fe0ccdfu, 0x3fe5b907u, 0x3feac0c7u, 0x3fefe4bau, 0x3ff5257du, 0x3ffa83b3u);
var<private> EXP_LO: array<u32, 32> = array<u32, 32>(
  0x00000000u, 0xb34ea7a9u, 0x334f9891u, 0xb37eda4bu, 0xb260aba1u, 0xb3697465u, 0x33675624u, 0xb32e0212u,
  0x33231b71u, 0xb30c5563u, 0x33412342u, 0x30c3125au, 0xb32c9d5eu, 0xb3162b08u, 0xb22deaf6u, 0xb37c5aa8u,
  0x32cfe77au, 0x330ec5f7u, 0xb3414fe8u, 0xb2d6663eu, 0x320aa837u, 0xb37323a2u, 0x3228fc24u, 0xb35c1daau,
  0xb2d4a58au, 0xb3504a1cu, 0xb21eab59u, 0xb2441be6u, 0xb24116deu, 0xb348464au, 0x32292436u, 0xb2923758u);
fn vexpcr(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let kx = x * cbits(0x4238aa3bu);
  let k = round(kx);
  let r0 = xfma(-k, cbits(0x3cb17000u), x);
  let p = -k * cbits(0x35860000u);
  let r = keep(r0 + p);
  let rb = keep(r - r0);
  let re = keep(r0 - keep(r - rb)) + keep(p - rb);
  let rl = xfma(-k, cbits(0xae82e308u), re);
  let rr = r * r;
  let c = xfma(xfma(xfma(r, cbits(0x3c088889u), cbits(0x3d2aaaabu)), r, cbits(0x3e2aaaabu)), r, 0.5);
  let q = rr * c;
  let ki = i32(k);
  let th = bitcast<f32>(EXP_HI[ki & 31]);
  let tl = bitcast<f32>(EXP_LO[ki & 31]);
  let s = xfma(th, r, th);
  let se = xfma(th, r, th - s);
  let small = xfma(th, xfma(rl, q, xfma(rl, r, rl)), xfma(th, q, xfma(tl, r, tl)));
  let t = keep(se + small);
  let tb = keep(t - se);
  let te = keep(se - keep(t - tb)) + keep(small - tb);
  var ti = bitcast<i32>(t);
  if (te != 0.0 && (ti & 1) == 0) { ti += select(-1, 1, (te > 0.0) == (t > 0.0)); }
  let y = s + bitcast<f32>(ti);
  let e = bitcast<f32>(((ki >> 5u) + 127) << 23u);
  return y * e;
}
fn vexpcrm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexpcr(v); }
fn mul_sig(x: f32, y: f32) -> f32 {
  let ny = 0.0 - y;
  let d = 1.0 + vexp(ny);
  if (d < cbits(0x7e800000u)) { return x * frcp1(d); }
  let dd = d * cbits(0x00800000u);
  let t = fdiv(8388608.0, dd);
  var m = round(t);
  let r = xfma(-m, dd, 8388608.0);
  let hd = dd * 0.5;
  let odd = (u32(m) & 1u) == 1u;
  if (r > hd || (r == hd && odd)) { m = m + 1.0; } else if (r < -hd || (r == -hd && odd)) { m = m - 1.0; }
  let p = x * m;
  let p1 = p * cbits(0x0d800000u);
  return p1 * cbits(0x27000000u);
}
fn silu_q(x: f32) -> f32 { let nx = 0.0 - x; let d = 1.0 + vexp(nx); return fdiv(x, d); }
fn q8(v: f32, inv: f32) -> i32 { let t = v * inv; return clamp(i32(round(t)), -128, 127); }
fn qinv(amax: f32) -> f32 { if (amax > 0.0) { return fdiv(127.0, amax); } return 0.0; }
fn qscale(amax: f32) -> f32 { return fdiv(amax, 127.0); }
fn pack4(a: i32, b: i32, c: i32, d: i32) -> u32 {
  return (u32(a) & 0xffu) | ((u32(b) & 0xffu) << 8u) | ((u32(c) & 0xffu) << 16u) | ((u32(d) & 0xffu) << 24u);
}

struct P { M: u32, N: u32, K: u32, ldy: u32, act: u32, hasbias: u32, z: u32 }
@group(0) @binding(0) var<storage, read> a4: array<u32>;
@group(0) @binding(1) var<storage, read> w4: array<u32>;
@group(0) @binding(2) var<storage, read> sa: array<f32>;
@group(0) @binding(3) var<storage, read> sw: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> y: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
const BM = ${e}u; const BN = ${t}u; const TM = ${n}u; const TN = ${r}u; const BK = ${a}u; const NT = ${s}u;
var<workgroup> As: array<vec4<${c}>, ${a*e/4}>;
var<workgroup> Ws: array<vec4<${c}>, ${a*t/4}>;
fn c4(w: u32) -> vec4<${c}> { return vec4<${c}>(unpack4xI8(w)); }
@compute @workgroup_size(${s})
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let tn = t % (BN / TN);
  let tm = t / (BN / TN);
  let m0 = wg.x * BM;
  let n0 = wg.y * BN;
  let K4 = p.K / 4u;
  var acc: array<vec4<f32>, ${n*r/4}>;
  ${o?``:`var iacc: array<vec4<i32>, ${n*r/4}>;`}
  for (var k = 0u; k < K4; k += BK / 4u) {
    for (var e = t; e < (BM / 4u) * (BK / 4u); e += NT) {
      let r = (e / (BK / 4u)) * 4u;
      let w = e % (BK / 4u);
      let base = (m0 + r) * K4 + k + w;
      let v0 = c4(a4[base]); let v1 = c4(a4[base + K4]); let v2 = c4(a4[base + 2u * K4]); let v3 = c4(a4[base + 3u * K4]);
      for (var i = 0u; i < 4u; i++) { As[(w * 4u + i) * (BM / 4u) + r / 4u] = vec4<${c}>(v0[i], v1[i], v2[i], v3[i]); }
    }
    for (var e = t; e < (BN / 4u) * (BK / 4u); e += NT) {
      let r = (e / (BK / 4u)) * 4u;
      let w = e % (BK / 4u);
      let base = (n0 + r) * K4 + k + w;
      let v0 = c4(w4[base]); let v1 = c4(w4[base + K4]); let v2 = c4(w4[base + 2u * K4]); let v3 = c4(w4[base + 3u * K4]);
      for (var i = 0u; i < 4u; i++) { Ws[(w * 4u + i) * (BN / 4u) + r / 4u] = vec4<${c}>(v0[i], v1[i], v2[i], v3[i]); }
    }
    workgroupBarrier();
    for (var kk = 0u; kk < BK; kk++) {
      var av: array<vec4<f32>, ${n/4}>;
      var wv: array<vec4<f32>, ${r/4}>;
      for (var i = 0u; i < TM / 4u; i++) { av[i] = vec4<f32>(As[kk * (BM / 4u) + tm * (TM / 4u) + i]); }
      for (var j = 0u; j < TN / 4u; j++) { wv[j] = vec4<f32>(Ws[kk * (BN / 4u) + tn * (TN / 4u) + j]); }
      for (var i = 0u; i < TM; i++) {
        let a = vec4<f32>(av[i / 4u][i % 4u]);
        for (var j = 0u; j < TN / 4u; j++) { acc[i * (TN / 4u) + j] = fma(a, wv[j], acc[i * (TN / 4u) + j]); }
      }
    }
    workgroupBarrier();
    ${o?``:`if ((k + BK / 4u) % 256u == 0u || k + BK / 4u >= K4) {
      for (var i = 0u; i < ${n*r/4}u; i++) { iacc[i] += vec4<i32>(acc[i]); acc[i] = vec4<f32>(0.0); }
    }`}
  }
  for (var i = 0u; i < TM; i++) {
    let m = m0 + tm * TM + i;
    if (m >= p.M) { break; }
    for (var j = 0u; j < TN; j++) {
      let n = n0 + tn * TN + j;
      let v = ${o?`acc`:`f32(iacc`}[i * (TN / 4u) + j / 4u][j % 4u]${o?``:`)`};
      let sc = sw[n] * sa[m];
      var o = xfma(v, sc, select(0.0, bias[n], p.hasbias != 0u));
      if (p.act == 1u) { o = select(0.0, o, o > 0.0); }
      y[m * p.ldy + n] = o;
    }
  }
}`}function W(e,t,n,r,i=!1,a=16,o=!1){let s=e/n*(t/r),c=i?`f16`:`f32`,l=n,u=r/4,d=(e,t)=>`${e}_${t}`,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++)for(let t=0;t<u;t++)f.push(`var c${d(e,t)} = vec4<f32>(0.0); var d${d(e,t)} = vec4<i32>(0);`),p.push(`d${d(e,t)} += vec4<i32>(c${d(e,t)}); c${d(e,t)} = vec4<f32>(0.0);`);let g=e/4*(a/4)/s,_=t/4*(a/4)/s;if(!Number.isInteger(g)||!Number.isInteger(_)||g<1||_<1)throw Error(`qmmu ${e}x${t}x${n}x${r} BK ${a}: the tile's words don't divide over ${s} invocations`);let v=[],y=[],b=[],x=[];for(let[e,t,n,r,i]of[[`A`,g,`a4`,`m0`,`As`],[`W`,_,`w4`,`n0`,`Ws`]]){let a=e===`A`?`BM`:`BN`;for(let o=0;o<t;o++){let t=`(t + ${o}u * NT)`,s=`((${t} / (BK / 4u)) * 4u)`,l=`(${t} % (BK / 4u))`,u=`((${r} + ${s}) * K4 + k + ${l})`;v.push(`var f${e}${o}: vec4<u32>;`),y.push(`f${e}${o} = vec4<u32>(${n}[${u}], ${n}[${u} + K4], ${n}[${u} + 2u * K4], ${n}[${u} + 3u * K4]);`);let d=e=>`{ let v0 = c4(${e}.x); let v1 = c4(${e}.y); let v2 = c4(${e}.z); let v3 = c4(${e}.w);
      for (var i = 0u; i < 4u; i++) { ${i}[(${l} * 4u + i) * (${a} / 4u) + ${s} / 4u] = vec4<${c}>(v0[i], v1[i], v2[i], v3[i]); } }`;b.push(d(`f${e}${o}`)),x.push(`{ let g = vec4<u32>(${n}[${u}], ${n}[${u} + K4], ${n}[${u} + 2u * K4], ${n}[${u} + 3u * K4]); ${d(`g`)} }`)}}for(let e=0;e<l/4;e++)m.push(`let a${e} = vec4<f32>(As[kk * (BM / 4u) + tm * ${l/4}u + ${e}u]);`);for(let e=0;e<u;e++)m.push(`let w${e} = vec4<f32>(Ws[kk * (BN / 4u) + tn * ${u}u + ${e}u]);`);for(let e=0;e<l;e++)for(let t=0;t<u;t++)m.push(`c${d(e,t)} = fma(vec4<f32>(a${e>>2}[${e&3}]), w${t}, c${d(e,t)});`);for(let e=0;e<l;e++){h.push(`{ let m = m0 + tm * TM + ${e}u; if (m < p.M) {`);for(let t=0;t<u;t++)for(let n=0;n<4;n++)h.push(`{ let n = n0 + tn * TN + ${4*t+n}u; var o = xfma(f32(d${d(e,t)}[${n}]), sw[n] * sa[m], select(0.0, bias[n], p.hasbias != 0u));
        if (p.act == 1u) { o = select(0.0, o, o > 0.0); } y[m * p.ldy + n] = o; }`);h.push(`} }`)}return(i?`enable f16;
`:``)+`
var<private> KZ: u32;
fn keep(x: f32) -> f32 { return bitcast<f32>(bitcast<u32>(x) ^ KZ); }
const C_INV720 = 0.0013888889225199819;
override SOFT_FMA: bool = false;
fn xsplit(a: f32) -> vec2<f32> {
  let big = abs(a) > bitcast<f32>(0x71800000u);
  let x = keep(select(a, a * bitcast<f32>(0x30800000u), big));
  let c = keep(4097.0 * x);
  let h = keep(c - keep(c - x));
  let l = keep(x - h);
  let u = select(1.0, bitcast<f32>(0x4e800000u), big);
  return vec2<f32>(keep(h * u), keep(l * u));
}
fn two_sum(a: f32, b: f32) -> vec2<f32> {
  let x = keep(a + b);
  let bb = keep(x - a);
  let r = keep(keep(a - keep(x - bb)) + keep(b - bb));
  return vec2<f32>(x, r);
}
fn soft_fma(a: f32, b: f32, c: f32) -> f32 {
  let uh = keep(a * b);
  if (uh == 0.0 || isinf_(uh) || uh != uh || isinf_(c) || c != c) { return uh + c; }
  let k = clamp((i32((bitcast<u32>(a) >> 23u) & 0xffu) - i32((bitcast<u32>(b) >> 23u) & 0xffu)) / 2, -100, 100);
  let a2 = keep(a * bitcast<f32>(u32(127 - k) << 23u));
  let b2 = keep(b * bitcast<f32>(u32(127 + k) << 23u));
  let A = xsplit(a2);
  let B = xsplit(b2);
  let ul = keep(keep(keep(keep(keep(A.x * B.x) - uh) + keep(A.x * B.y)) + keep(A.y * B.x)) + keep(A.y * B.y));
  let t = two_sum(c, uh);
  let v = two_sum(t.y, ul);
  var vh = v.x;
  if (v.y != 0.0 && (bitcast<u32>(vh) & 1u) == 0u) { vh = select(next_down(vh), next_up(vh), v.y > 0.0); }
  return keep(t.x + vh);
}
fn isinf_(x: f32) -> bool { return (bitcast<u32>(x) & 0x7fffffffu) == 0x7f800000u; }
fn xfma(a: f32, b: f32, c: f32) -> f32 { if (SOFT_FMA) { return soft_fma(a, b, c); } return fma(a, b, c); }
fn xfma4(a: vec4<f32>, b: vec4<f32>, c: vec4<f32>) -> vec4<f32> {
  if (SOFT_FMA) { return vec4<f32>(soft_fma(a.x, b.x, c.x), soft_fma(a.y, b.y, c.y), soft_fma(a.z, b.z, c.z), soft_fma(a.w, b.w, c.w)); }
  return fma(a, b, c);
}

fn cbits(u: u32) -> f32 { return bitcast<f32>(u); }
fn next_up(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(1u, b - 1u, q < 0.0), b + 1u, q > 0.0)); }
fn next_down(q: f32) -> f32 { let b = bitcast<u32>(q); return bitcast<f32>(select(select(0x80000001u, b + 1u, q < 0.0), b - 1u, q > 0.0)); }
fn fdiv_n(a: f32, b: f32) -> f32 {
  var y = 1.0 / b;
  var e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  var q = a * y;
  var r = xfma(-q, b, a);
  q = xfma(r, y, q);
  r = xfma(-q, b, a);
  if (r == 0.0 || q == 0.0) { return q; }
  let q2 = select(next_down(q), next_up(q), (r > 0.0) == (b > 0.0));
  let r2 = xfma(-q2, b, a);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return q;
}
fn fdiv(a: f32, b: f32) -> f32 {
  if (abs(b) > cbits(0x7b800000u)) { let q = fdiv_n(a, b * cbits(0x2f800000u)); return q * cbits(0x2f800000u); }
  return fdiv_n(a, b);
}
fn frcp1(b: f32) -> f32 {
  if (b > cbits(0x7b800000u)) { return fdiv(1.0, b); }
  var y = 1.0 / b;
  let e = xfma(-b, y, 1.0);
  y = xfma(e, y, y);
  let r = xfma(-y, b, 1.0);
  if (r == 0.0) { return y; }
  let q2 = select(next_down(y), next_up(y), r > 0.0);
  let r2 = xfma(-q2, b, 1.0);
  if (abs(r2) < abs(r) || (abs(r2) == abs(r) && (bitcast<u32>(q2) & 1u) == 0u)) { return q2; }
  return y;
}
fn fsqrt(a: f32) -> f32 {
  var c = sqrt(a);
  var r = xfma(-c, c, a);
  c = xfma(r, fdiv(0.5, c), c);
  for (var i = 0; i < 2; i++) {
    r = xfma(-c, c, a);
    if (r > 0.0) {
      let h = (next_up(c) - c) * 0.5;
      if (xfma(-2.0 * c, h, r) > 0.0) { c = next_up(c); }
    } else if (r < 0.0) {
      let h = (c - next_down(c)) * 0.5;
      if (xfma(2.0 * c, h, r) < 0.0) { c = next_down(c); }
    }
  }
  return c;
}
fn vexp(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let t = x * cbits(0x3fb8aa3bu);
  let n = round(t);
  let r0 = xfma(-n, cbits(0x3f317200u), x);
  let r = xfma(-n, cbits(0x35bfbe8eu), r0);
  var p = cbits(0x3ab60b61u);
  p = xfma(p, r, cbits(0x3c088889u));
  p = xfma(p, r, cbits(0x3d2aaaabu));
  p = xfma(p, r, cbits(0x3e2aaaabu));
  p = xfma(p, r, 0.5);
  p = xfma(p, r, 1.0);
  p = xfma(p, r, 1.0);
  let e = bitcast<f32>((i32(n) + 127) << 23u);
  return p * e;
}
fn vexpm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexp(v); }
var<private> EXP_HI: array<u32, 32> = array<u32, 32>(
  0x3f800000u, 0x3f82cd87u, 0x3f85aac3u, 0x3f88980fu, 0x3f8b95c2u, 0x3f8ea43au, 0x3f91c3d3u, 0x3f94f4f0u,
  0x3f9837f0u, 0x3f9b8d3au, 0x3f9ef532u, 0x3fa27043u, 0x3fa5fed7u, 0x3fa9a15bu, 0x3fad583fu, 0x3fb123f6u,
  0x3fb504f3u, 0x3fb8fbafu, 0x3fbd08a4u, 0x3fc12c4du, 0x3fc5672au, 0x3fc9b9beu, 0x3fce248cu, 0x3fd2a81eu,
  0x3fd744fdu, 0x3fdbfbb8u, 0x3fe0ccdfu, 0x3fe5b907u, 0x3feac0c7u, 0x3fefe4bau, 0x3ff5257du, 0x3ffa83b3u);
var<private> EXP_LO: array<u32, 32> = array<u32, 32>(
  0x00000000u, 0xb34ea7a9u, 0x334f9891u, 0xb37eda4bu, 0xb260aba1u, 0xb3697465u, 0x33675624u, 0xb32e0212u,
  0x33231b71u, 0xb30c5563u, 0x33412342u, 0x30c3125au, 0xb32c9d5eu, 0xb3162b08u, 0xb22deaf6u, 0xb37c5aa8u,
  0x32cfe77au, 0x330ec5f7u, 0xb3414fe8u, 0xb2d6663eu, 0x320aa837u, 0xb37323a2u, 0x3228fc24u, 0xb35c1daau,
  0xb2d4a58au, 0xb3504a1cu, 0xb21eab59u, 0xb2441be6u, 0xb24116deu, 0xb348464au, 0x32292436u, 0xb2923758u);
fn vexpcr(v: f32) -> f32 {
  let x = min(max(v, -87.0), 88.0);
  let kx = x * cbits(0x4238aa3bu);
  let k = round(kx);
  let r0 = xfma(-k, cbits(0x3cb17000u), x);
  let p = -k * cbits(0x35860000u);
  let r = keep(r0 + p);
  let rb = keep(r - r0);
  let re = keep(r0 - keep(r - rb)) + keep(p - rb);
  let rl = xfma(-k, cbits(0xae82e308u), re);
  let rr = r * r;
  let c = xfma(xfma(xfma(r, cbits(0x3c088889u), cbits(0x3d2aaaabu)), r, cbits(0x3e2aaaabu)), r, 0.5);
  let q = rr * c;
  let ki = i32(k);
  let th = bitcast<f32>(EXP_HI[ki & 31]);
  let tl = bitcast<f32>(EXP_LO[ki & 31]);
  let s = xfma(th, r, th);
  let se = xfma(th, r, th - s);
  let small = xfma(th, xfma(rl, q, xfma(rl, r, rl)), xfma(th, q, xfma(tl, r, tl)));
  let t = keep(se + small);
  let tb = keep(t - se);
  let te = keep(se - keep(t - tb)) + keep(small - tb);
  var ti = bitcast<i32>(t);
  if (te != 0.0 && (ti & 1) == 0) { ti += select(-1, 1, (te > 0.0) == (t > 0.0)); }
  let y = s + bitcast<f32>(ti);
  let e = bitcast<f32>(((ki >> 5u) + 127) << 23u);
  return y * e;
}
fn vexpcrm(v: f32) -> f32 { if (v < -87.0) { return 0.0; } return vexpcr(v); }
fn mul_sig(x: f32, y: f32) -> f32 {
  let ny = 0.0 - y;
  let d = 1.0 + vexp(ny);
  if (d < cbits(0x7e800000u)) { return x * frcp1(d); }
  let dd = d * cbits(0x00800000u);
  let t = fdiv(8388608.0, dd);
  var m = round(t);
  let r = xfma(-m, dd, 8388608.0);
  let hd = dd * 0.5;
  let odd = (u32(m) & 1u) == 1u;
  if (r > hd || (r == hd && odd)) { m = m + 1.0; } else if (r < -hd || (r == -hd && odd)) { m = m - 1.0; }
  let p = x * m;
  let p1 = p * cbits(0x0d800000u);
  return p1 * cbits(0x27000000u);
}
fn silu_q(x: f32) -> f32 { let nx = 0.0 - x; let d = 1.0 + vexp(nx); return fdiv(x, d); }
fn q8(v: f32, inv: f32) -> i32 { let t = v * inv; return clamp(i32(round(t)), -128, 127); }
fn qinv(amax: f32) -> f32 { if (amax > 0.0) { return fdiv(127.0, amax); } return 0.0; }
fn qscale(amax: f32) -> f32 { return fdiv(amax, 127.0); }
fn pack4(a: i32, b: i32, c: i32, d: i32) -> u32 {
  return (u32(a) & 0xffu) | ((u32(b) & 0xffu) << 8u) | ((u32(c) & 0xffu) << 16u) | ((u32(d) & 0xffu) << 24u);
}

struct P { M: u32, N: u32, K: u32, ldy: u32, act: u32, hasbias: u32, z: u32 }
@group(0) @binding(0) var<storage, read> a4: array<u32>;
@group(0) @binding(1) var<storage, read> w4: array<u32>;
@group(0) @binding(2) var<storage, read> sa: array<f32>;
@group(0) @binding(3) var<storage, read> sw: array<f32>;
@group(0) @binding(4) var<storage, read> bias: array<f32>;
@group(0) @binding(5) var<storage, read_write> y: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
const BM = ${e}u; const BN = ${t}u; const TM = ${n}u; const TN = ${r}u; const BK = ${a}u; const NT = ${s}u;
var<workgroup> As: array<vec4<${c}>, ${a*e/4}>;
var<workgroup> Ws: array<vec4<${c}>, ${a*t/4}>;
fn c4(w: u32) -> vec4<${c}> { return vec4<${c}>(unpack4xI8(w)); }
@compute @workgroup_size(${s})
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let tn = t % (BN / TN);
  let tm = t / (BN / TN);
  let m0 = wg.x * BM;
  let n0 = wg.y * BN;
  let K4 = p.K / 4u;
  ${f.join(`
  `)}
  ${o?v.join(`
  `)+`
  { let k = 0u;
  `+y.join(`
  `)+`
  }`:``}
  for (var k = 0u; k < K4; k += BK / 4u) {
${o?b.join(`
    `):x.join(`
    `)}
    workgroupBarrier();
    ${o?`if (k + BK / 4u < K4) {
      `+y.map(e=>e.replace(/\bk\b/g,`(k + BK / 4u)`)).join(`
      `)+`
    }`:``}
    for (var kk = 0u; kk < BK; kk++) {
      ${m.join(`
      `)}
    }
    workgroupBarrier();
    if ((k + BK / 4u) % 256u == 0u || k + BK / 4u >= K4) {
      ${p.join(`
      `)}
    }
  }
  ${h.join(`
  `)}
}`}function me(e,t,n,r,i=16,a=!1){let o=W(e,t,n,r,!1,i,a),s=(e,t)=>{if(!o.includes(e))throw Error(`qmmp: no "${e}" in qmmu`);o=o.split(e).join(t)};return s(`var<workgroup> As: array<vec4<f32>, `,`var<workgroup> As: array<u32, `),s(`var<workgroup> Ws: array<vec4<f32>, `,`var<workgroup> Ws: array<u32, `),s(`fn c4(w: u32) -> vec4<f32> { return vec4<f32>(unpack4xI8(w)); }`,`fn c4(w: u32) -> vec4<i32> { return unpack4xI8(w); }`),s(`= vec4<f32>(v0[i], v1[i], v2[i], v3[i]);`,`= pack4xI8(vec4<i32>(v0[i], v1[i], v2[i], v3[i]));`),o=o.replace(/vec4<f32>\((As|Ws)\[([^\]]*)\]\)/g,`vec4<f32>(unpack4xI8($1[$2]))`),o}let he=z+`
struct P { n: u32, mels: u32, C: u32, inOff: u32, outRow: u32, m2: u32, m1: u32, n1: u32, z: u32 }
@group(0) @binding(0) var<storage, read> mel: array<f32>;
@group(0) @binding(1) var<storage, read> w0: array<f32>;
@group(0) @binding(2) var<storage, read> b0: array<f32>;
@group(0) @binding(3) var<storage, read> wd: array<f32>;
@group(0) @binding(4) var<storage, read> bd: array<f32>;
@group(0) @binding(5) var<storage, read_write> o: array<f32>;
@group(0) @binding(6) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) l: u32) {
  KZ = p.z;
  let r = wg.x;
  let t2 = i32(r / p.m2);
  let f2 = i32(r % p.m2);
  let c = wg.y * 64u + l;
  if (c >= p.C) { return; }
  var acc = bd[c];
  for (var kt = 0; kt < 3; kt++) {
    let st = 2 * t2 + kt - 1;
    if (st < 0 || st >= i32(p.n1)) { continue; }
    for (var kf = 0; kf < 3; kf++) {
      let sf = 2 * f2 + kf - 1;
      if (sf < 0 || sf >= i32(p.m1)) { continue; }
      var a = b0[c];
      for (var k = 0; k < 9; k++) {
        let mt = 2 * st + k / 3 - 1;
        let mf = 2 * sf + k % 3 - 1;
        var v = 0.0;
        if (mt >= 0 && mt < i32(p.n) && mf >= 0 && mf < i32(p.mels)) { v = mel[p.inOff + u32(mt) * p.mels + u32(mf)]; }
        a = xfma(w0[u32(k) * p.C + c], v, a);
      }
      a = select(0.0, a, a > 0.0);
      acc = xfma(wd[u32(kt * 3 + kf) * p.C + c], a, acc);
    }
  }
  o[(p.outRow + r) * p.C + c] = acc;
}
`,ge=z+`
struct P { T: u32, F: u32, C: u32, inRow: u32, outRow: u32, F2: u32, z: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read> w: array<f32>;
@group(0) @binding(2) var<storage, read> b: array<f32>;
@group(0) @binding(3) var<storage, read_write> o: array<f32>;
@group(0) @binding(4) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) l: u32) {
  KZ = p.z;
  let r = wg.x;
  let t = i32(r / p.F2);
  let f = i32(r % p.F2);
  let c = wg.y * 64u + l;
  if (c >= p.C) { return; }
  var acc = b[c];
  for (var kt = 0; kt < 3; kt++) {
    let st = 2 * t + kt - 1;
    if (st < 0 || st >= i32(p.T)) { continue; }
    for (var kf = 0; kf < 3; kf++) {
      let sf = 2 * f + kf - 1;
      if (sf < 0 || sf >= i32(p.F)) { continue; }
      acc = xfma(w[u32(kt * 3 + kf) * p.C + c], x[(p.inRow + u32(st) * p.F + u32(sf)) * p.C + c], acc);
    }
  }
  o[(p.outRow + r) * p.C + c] = acc;
}
`,_e=`
struct P { C: u32, m3: u32, inRow: u32, outRow: u32, z: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> o: array<f32>;
@group(0) @binding(2) var<uniform> p: P;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) l: u32) {
  let t = wg.x;
  let i = wg.y * 64u + l;
  if (i >= p.C * p.m3) { return; }
  let c = i / p.m3;
  let fr = i % p.m3;
  o[(p.outRow + t) * p.C * p.m3 + i] = x[(p.inRow + t * p.m3 + fr) * p.C + c];
}
`,ve=z+`
struct P { K: u32, ldx: u32, silu: u32, xoff: u32, z: u32, rows: u32 }
@group(0) @binding(0) var<storage, read> x: array<f32>;
@group(0) @binding(1) var<storage, read_write> q: array<u32>;
@group(0) @binding(2) var<storage, read_write> s: array<f32>;
@group(0) @binding(3) var<uniform> p: P;
var<workgroup> red: array<f32, 64>;
@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) wg: vec3<u32>, @builtin(local_invocation_index) t: u32) {
  KZ = p.z;
  let m = wg.y * 65535u + wg.x;
  if (m >= p.rows) { return; }
  let e = p.K / 64u;
  let base = p.xoff + m * p.ldx + t * e;
  var v: array<f32, 16>;
  var amax = 0.0;
  for (var i = 0u; i < e; i++) {
    var a = x[base + i];
    if (p.silu != 0u) { a = silu_q(a); }
    v[i] = a;
    amax = max(amax, abs(a));
  }
  red[t] = amax;
  workgroupBarrier();
  for (var st = 32u; st > 0u; st >>= 1u) {
    if (t < st) { red[t] = max(red[t], red[t + st]); }
    workgroupBarrier();
  }
  let am = red[0];
  let inv = qinv(am);
  for (var i = 0u; i < e; i += 4u) {
    q[(m * p.K + t * e + i) / 4u] = pack4(q8(v[i], inv), q8(v[i + 1u], inv), q8(v[i + 2u], inv), q8(v[i + 3u], inv));
  }
  if (t == 0u) { s[m] = qscale(am); }
}
`,G=e=>new Uint32Array(new Float32Array([e]).buffer)[0];function ye(e){let t=e?.info??{};return t.isFallbackAdapter||e?.isFallbackAdapter?!0:/swiftshader|llvmpipe|lavapipe|softpipe|microsoft basic render/i.test([t.vendor,t.architecture,t.device,t.description].filter(Boolean).join(` `))}async function be(e,t,{maxFrames:n=1504,windows:r=8,powerPreference:i=`high-performance`,product:a,mix:o,exact:s,fma:c,software:l=!1}={}){if(!globalThis.navigator?.gpu)return{reason:`this browser has no WebGPU`};let u=JSON.parse(e.antGpuPlan()||`null`);if(!u)return{reason:`no Voz model loaded`};if(u.width!==1024||u.width/u.heads!==128)return{reason:`the kernels take width 1024 and head width 128, not ${u.width}/${u.heads}`};let d=null;for(let e=0;e<10&&!d;e++)d=await navigator.gpu.requestAdapter({powerPreference:i}),d||await new Promise(e=>setTimeout(e,300));if(!d)return{reason:`no WebGPU adapter`};if(ye(d)&&!l)return{reason:`the only WebGPU adapter is a software one, which the CPU kernels outrun`};let f=d.features.has(`shader-f16`),p=d.limits,m=await d.requestDevice({requiredFeatures:f?[`shader-f16`]:[],requiredLimits:{maxStorageBufferBindingSize:p.maxStorageBufferBindingSize,maxBufferSize:p.maxBufferSize,maxComputeWorkgroupStorageSize:p.maxComputeWorkgroupStorageSize,maxStorageBuffersPerShaderStage:p.maxStorageBuffersPerShaderStage}}),h=null;m.lost.then(e=>{h=e.message||e.reason||`device lost`});let g;try{if(g=new xe(m,e,t,u,{f16:f,batchFrames:n,windows:r}),a===`qmmf`&&(g.product=`qmmf`),g.exact=s,g.fmaMode=c,o)for(let e of o.split(`;`)){let[t,n]=e.split(`=`);if(t===`step`&&(g.step=+n),t===`layers`){let[e,t]=n.split(`-`).map(Number);g.hLayers=[e,t??e]}t===`mats`&&(g.hMats=new Set(n.split(`,`)))}if(await g.build(),g.failed)throw Error(`the GPU reported an error while the encoder was set up: ${g.failed}`)}catch(e){throw m.destroy(),e}return g.adapter=d.info?.description||`${d.info?.vendor??``} ${d.info?.architecture??``}`.trim(),g.lost=()=>h,{encoder:g}}var xe=class{constructor(e,t,n,r,{f16:i,batchFrames:a,windows:o}){Object.assign(this,{device:e,exports:t,memory:n,plan:r,f16:i,product:i?`qmmh`:`qmmf`});let s=r.width,c=r.ff,l=r.heads,u=r.maxFrames;this.W=s,this.FF=c,this.H=l,this.F=u,this.KS=r.kernel,this.cap=Math.ceil(a/64)*64;let d=Math.ceil(u/16)*16;this.KPmax=d,this.maxWindows=Math.max(1,o);let f=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC,{maxBufferSize:p,maxStorageBufferBindingSize:m}=e.limits,h=t=>{let n=Math.max(16,Math.ceil(t/16)*16);if(n>p||n>m)throw Error(`a ${Math.ceil(n/1048576)}MB buffer is past this GPU's limits (maxBufferSize ${p}, maxStorageBufferBindingSize ${m})`);return e.createBuffer({size:n,usage:f})},g=this.cap;this.x=h(g*s*4),this.h=h(g*s*4),this.big=h(g*Math.max(c,3*s)*4),this.att=h(g*s*4),this.q8=h(g*c),this.qs=h(g*4),this.c8=h(this.maxWindows*l*5*d*128),this.cs=h(this.maxWindows*l*5*d*16),this.zero=h(16),this.failed=null,e.addEventListener?.(`uncapturederror`,e=>{this.failed??=e.error?.message??`a WebGPU error`}),this.reads=[],this.readBytes=g*s*4,this.buf=h}async build(){let{device:e}=this,t=e.createComputePipeline({layout:`auto`,compute:{module:e.createShaderModule({code:`@group(0) @binding(0) var<storage, read_write> o: array<f32>;
@compute @workgroup_size(1) fn main() { let a = o[1] + bitcast<f32>(0x3f800001u); o[0] = fma(a, a, -(a * a)); }`}),entryPoint:`main`}}),n=this.buf(16),r=e.createBuffer({size:16,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),i=e.createCommandEncoder(),a=i.beginComputePass();a.setPipeline(t),a.setBindGroup(0,e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:n}}]})),a.dispatchWorkgroups(1),a.end(),i.copyBufferToBuffer(n,0,r,0,16),e.queue.submit([i.finish()]),await r.mapAsync(GPUMapMode.READ),this.softFma=new Float32Array(r.getMappedRange())[0]===0,r.unmap(),this.fmaMode===`hw`&&(this.softFma=!1),this.pipes={};for(let t of[`quant`,`qmm`,`qmmh`,`ln`,`attq`,`attn`,`glu`,`conv`]){if(t===`qmmh`&&this.product!==`qmmh`)continue;let n=t===`qmmh`,r=this.exact===`qmmf`?V:U(64,64,4,8,this.f16,32),i=e.createShaderModule({code:n?H(64,64,8,4,this.step??16):t===`qmm`?r:se[t]}),a=(await i.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(a.length)throw Error(`${t}: ${a.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`; `)}`);this.pipes[t]=await e.createComputePipelineAsync({layout:`auto`,compute:{module:i,entryPoint:`main`,constants:n?{}:{SOFT_FMA:+!!this.softFma}}})}let{W:o,KS:s,F:c}=this;this.L=[];for(let t=0;t<this.plan.layers;t++){let n=JSON.parse(this.exports.antGpuLayer(t)),r=Object.fromEntries(n.map(e=>[e.name,e])),i=t=>{let n=this.buf(t.bytes);return e.queue.writeBuffer(n,0,this.memory.buffer,t.ptr,Math.ceil(t.bytes/4)*4),n},a={};for(let e of[`ff1Up`,`ff1Down`,`qkv`,`o`,`pw1`,`pw2`,`ff2Up`,`ff2Down`]){let[,t,n]=r[e+`.w8`].type.split(` `).map(Number);a[e]={name:e,w:i(r[e+`.w8`]),s:i(r[e+`.s`]),rows:t,cols:n}}a.norms={};for(let t of[`nFF1`,`nAtt`,`nConv`,`nFF2`,`nOut`]){let n=this.buf(2*o*4);e.queue.writeBuffer(n,0,this.memory.buffer,r[t+`.w`].ptr,o*4),e.queue.writeBuffer(n,o*4,this.memory.buffer,r[t+`.b`].ptr,o*4),a.norms[t]=n}if(a.u=i(r.u),a.v=i(r.v),a.rel=i(r.rel),a.dw=i(r[`dw.w`]),a.db=i(r[`dw.b`]),r.rel.bytes!==(2*c-1)*o*4||r[`dw.w`].bytes!==s*o*4)throw Error(`unexpected layer tensor sizes`);this.exports.antGpuRelease(),this.L.push(a)}this.product===`qmmh`&&!await this.halfAgrees()&&(this.product=`qmmf`,this.f16Refused=!0),await this.pickExact(),this.exports.antGpuSub&&this.plan.channels&&await this.buildSub(),await e.queue.onSubmittedWorkDone()}async halfAgrees(){let{device:e}=this,t=1024;try{let n=7,r=()=>(n=n*0x41c64e6d+12345>>>0,n>>>24),i=new Uint8Array(64*t).map(r),a=new Uint8Array(256*t).map(r),o=this.buf(64*t),s=this.buf(256*t),c=this.buf(256),l=this.buf(1024);e.queue.writeBuffer(o,0,i),e.queue.writeBuffer(s,0,a),e.queue.writeBuffer(c,0,(/* @__PURE__ */ new Float32Array(64)).fill(1/127)),e.queue.writeBuffer(l,0,(/* @__PURE__ */ new Float32Array(256)).fill(1/127));let u=this.uni([64,256,t,256,0,0,0]),d=async t=>{let n=this.buf(65536),r=e.createBuffer({size:65536,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),i=e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[o,s,c,l,this.zero,n,u].map((e,t)=>({binding:t,resource:{buffer:e}}))}),a=e.createCommandEncoder(),d=a.beginComputePass();d.setPipeline(t),d.setBindGroup(0,i),d.dispatchWorkgroups(1,4,1),d.end(),a.copyBufferToBuffer(n,0,r,0,65536),e.queue.submit([a.finish()]),await r.mapAsync(GPUMapMode.READ);let f=new Float32Array(r.getMappedRange()).slice();return r.unmap(),r.destroy(),n.destroy(),f},f=await d(this.pipes.qmmh),p=await d(this.pipes.qmm);for(let e of[o,s,c,l,u])e.destroy();let m=0,h=0,g=0;for(let e=0;e<f.length;e++)m+=f[e]*p[e],h+=f[e]*f[e],g+=p[e]*p[e];return this.f16Cosine=m/Math.sqrt(h*g),this.f16Cosine>.9999}catch{return!1}}async pickExact(){let{device:e}=this,t=null;if(this.product!==`qmmh`&&!this.exact)try{let n=e.createShaderModule({code:B});(await n.getCompilationInfo()).messages.some(e=>e.type===`error`)||(t=await e.createComputePipelineAsync({layout:`auto`,compute:{module:n,entryPoint:`main`,constants:{SOFT_FMA:+!!this.softFma}}}))}catch{t=null}let n=Math.max(1,Math.min(this.maxWindows,Math.floor(this.cap/188),4)),r=Array(n).fill(188),i=r,a=async t=>{t&&(this.pipes.qmm=t);let n=this.record(this.L[0],r,i,0),a=async t=>{for(let r=0;r<t;r++){let t=e.createCommandEncoder(),r=t.beginComputePass();for(let[e,t,i]of n)r.setPipeline(e),r.setBindGroup(0,t),r.dispatchWorkgroups(...i);r.end(),e.queue.submit([t.finish()])}await e.queue.onSubmittedWorkDone()};await a(1);let o=performance.now();return await a(4),(performance.now()-o)/4},o=this.pipes.qmm;if(!t){this.layerMs=await a(null),this.layerWindows=n;return}let s=await a(o),c=await a(t),l=await a(o),u=Math.min(s,l);this.exactTimes={qmmx:+u.toFixed(2),qmm:+c.toFixed(2)},this.layerMs=Math.min(u,c),this.layerWindows=n,this.pipes.qmm=c<u*.9?t:o,c<u*.9&&(this.exact=`qmm`)}async buildSub(){let{device:e,plan:t}=this,n=t.channels,r=t.mels,i=this.W;if(n%256||n>1024||r%8)return;for(let t of[`sub0`,`subdw`,`subflat`,`quantS`]){let n=e.createShaderModule({code:se[t]}),r=(await n.getCompilationInfo()).messages.filter(e=>e.type===`error`);if(r.length)throw Error(`${t}: ${r.map(e=>`${e.lineNum}:${e.linePos} ${e.message}`).join(`; `)}`);this.pipes[t]=await e.createComputePipelineAsync({layout:`auto`,compute:{module:n,entryPoint:`main`,constants:t===`subflat`?{}:{SOFT_FMA:+!!this.softFma}}})}let a=JSON.parse(this.exports.antGpuSub()),o=Object.fromEntries(a.map(e=>[e.name,e])),s=t=>{let n=this.buf(t.bytes);return e.queue.writeBuffer(n,0,this.memory.buffer,t.ptr,Math.ceil(t.bytes/4)*4),n},c={};for(let e of[`pw1`,`pw2`,`linear`,`out`]){if(!o[e+`.w8`]){this.exports.antGpuRelease();return}let[,t,n]=o[e+`.w8`].type.split(` `).map(Number);c[e]={name:e,w:s(o[e+`.w8`]),s:s(o[e+`.s`]),b:s(o[e+`.b`]),rows:t,cols:n}}for(let e of[`conv0.w`,`conv0.b`,`dw1.w`,`dw1.b`,`dw2.w`,`dw2.b`])c[e]=s(o[e]);this.exports.antGpuRelease();let l=e=>(e-1>>1)+1,u=l(r),d=l(u),f=l(d);if(c.linear.cols!==n*f||c.pw1.cols!==n||c.linear.rows!==i||c.out.cols!==i||n*f>4096||n*f%1024||i%1024)return;let p=this.F*8,m=(p-1>>1>>1)+1,h=this.maxWindows*m*d;this.sub={C:n,mels:r,m1:u,m2:d,m3:f,nMax:p,S:c,outW:c.out.rows},this.mel=this.buf(this.maxWindows*p*r*4),this.sA=this.buf(Math.ceil(h/64)*64*n*4),this.sB=this.buf(Math.ceil(h/64)*64*n*4),this.sq8=this.buf(Math.ceil(h/64)*64*n),this.sqs=this.buf(Math.ceil(h/64)*64*4),this.proj=this.buf(this.cap*this.sub.outW*4),this.readBytes=Math.max(this.readBytes,this.cap*this.sub.outW*4)}recordSub(e){let{device:t,pipes:n,W:r}=this,{C:i,mels:a,m1:o,m2:s,m3:c,nMax:l,S:u}=this.sub,d=(e,n)=>t.createBindGroup({layout:e.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e.buffer?e:{buffer:e}}))}),f=e=>(e-1>>1)+1,p=[],m=[],h=e.map(e=>{let t=f(e),n=f(t);return{n:e,n1:t,n2:n,n3:f(n)}}),g=0,_=0,v=0;for(let e of h)e.r2=g,e.r3=_,e.fr=v,g+=e.n2*s,_+=e.n3*c,v+=e.n3;let y=v,b=(e,t,r,i,a,o,s)=>e.push([n.qmm,d(n.qmm,[t,i.w,r,i.s,i.b,a,this.uni([o,i.rows,i.cols,i.rows,s,1,0])]),[Math.ceil(o/64),i.rows/64,1]]);h.forEach((e,t)=>p.push([n.sub0,d(n.sub0,[this.mel,u[`conv0.w`],u[`conv0.b`],u[`dw1.w`],u[`dw1.b`],this.sA,this.uni([e.n,a,i,t*l*a,e.r2,s,o,e.n1,0])]),[e.n2*s,i/64,1]]));let x=e=>[Math.min(e,65535),Math.ceil(e/65535),1];p.push([n.quantS,d(n.quantS,[this.sA,this.sq8,this.sqs,this.uni([i,i,0,0,0,g])]),x(g)]),b(p,this.sq8,this.sqs,u.pw1,this.sB,g,1),h.forEach(e=>p.push([n.subdw,d(n.subdw,[this.sB,u[`dw2.w`],u[`dw2.b`],this.sA,this.uni([e.n2,s,i,e.r2,e.r3,c,0])]),[e.n3*c,i/64,1]])),p.push([n.quantS,d(n.quantS,[this.sA,this.sq8,this.sqs,this.uni([i,i,0,0,0,_])]),x(_)]),b(p,this.sq8,this.sqs,u.pw2,this.sB,_,1),h.forEach(e=>p.push([n.subflat,d(n.subflat,[this.sB,this.sA,this.uni([i,c,e.r3,e.fr,0])]),[e.n3,i*c/64,1]])),p.push([n.quant,d(n.quant,[this.sA,this.q8,this.qs,this.uni([i*c,i*c,0,0,0])]),[y,1,1]]),b(p,this.q8,this.qs,u.linear,this.x,y,0),m.push([n.quant,d(n.quant,[this.x,this.q8,this.qs,this.uni([r,r,0,0,0])]),[y,1,1]]),b(m,this.q8,this.qs,u.out,this.proj,y,0);let S=this.device.limits.maxComputeWorkgroupsPerDimension;for(let[,,e]of[...p,...m])if(e.some(e=>e>S))throw Error(`a dispatch of ${e} workgroups is past this device's ${S}`);return{pre:p,post:m,counts:h.map(e=>e.n3)}}async encodeMel(e,t,n,r){let{device:i}=this,{mels:a,nMax:o,outW:s}=this.sub;if(this.failed)throw Error(`the GPU reported an error earlier: ${this.failed}`);if(t.length>this.maxWindows||t.some(e=>e<1||e>o))throw Error(`windows of ${t} mel frames don't fit the GPU buffers`);let c,l,u,d=this.guard(()=>{for(let n=0;n<t.length;n++)i.queue.writeBuffer(this.mel,n*o*a*4,this.memory.buffer,e[n],t[n]*a*4);let r=t.join(`,`);this.subKey!==r&&(this.subOps=this.recordSub(t),this.subKey=r);let{pre:d,post:f}=this.subOps;if(u=this.subOps.counts,l=u.reduce((e,t)=>e+t,0),l>this.cap)throw Error(`a batch of ${l} frames is past the GPU buffers' ${this.cap}`);let p=n.map((e,t)=>Math.min(Math.max(e,1),u[t])),m=u.join(`,`)+`/`+p.join(`,`);this.cacheKey!==m&&(this.cached=this.L.map((e,t)=>this.record(e,u,p,t)),this.cacheKey=m),c=this.reads.pop()??i.createBuffer({size:this.readBytes,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.submit([d,...this.cached,f],u.length,e=>e.copyBufferToBuffer(this.proj,0,c,0,l*s*4))});d.catch(()=>{});let f=l*s*4;try{await c.mapAsync(GPUMapMode.READ,0,f),await d,new Float32Array(this.memory.buffer,r,l*s).set(new Float32Array(c.getMappedRange(0,f))),c.unmap(),this.reads.push(c)}catch(e){throw c.destroy(),e}return u}guard(e){let{device:t}=this;t.pushErrorScope(`validation`),t.pushErrorScope(`out-of-memory`);let n=null;try{e()}catch(e){n=e}let r=Promise.all([t.popErrorScope(),t.popErrorScope()]);if(n)throw r.catch(()=>{}),n;return r.then(e=>{let t=e.find(Boolean);if(t)throw this.failed??=t.message,Error(`the GPU refused the work: ${t.message}`)})}submit(e,t,n){let{device:r}=this,i=this.layerMs&&this.layerWindows?this.layerMs*t/this.layerWindows:0,a=i>0?Math.max(1,Math.floor(200/i)):e.length;for(let t=0;t<e.length;t+=a){let i=r.createCommandEncoder(),o=i.beginComputePass();for(let n of e.slice(t,t+a))for(let[e,t,r]of n)o.setPipeline(e),o.setBindGroup(0,t),o.dispatchWorkgroups(...r);o.end(),t+a>=e.length&&n(i),r.queue.submit([i.finish()])}}uni(e){let t=this.device.createBuffer({size:Math.ceil(Math.max(e.length,4)*4/16)*16,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(t,0,new Uint32Array(e)),t}record(e,t,n,r){let{device:i,pipes:a,W:o,FF:s,H:c,F:l,KS:u}=this,d=t.reduce((e,t)=>e+t,0),f=Math.ceil(d/64)*64,p=[],m=(e,t)=>i.createBindGroup({layout:e.getBindGroupLayout(0),entries:t.map((e,t)=>({binding:t,resource:e.buffer?e:{buffer:e}}))}),h=(e,t,n)=>p.push([a.quant,m(a.quant,[e,this.q8,this.qs,this.uni([t,t,n,0,0])]),[d,1,1]]),g=e=>this.product===`qmmh`&&(!this.hLayers||r>=this.hLayers[0]&&r<=this.hLayers[1])&&(!this.hMats||this.hMats.has(e)),_=(e,t)=>p.push([g(e.name)?a.qmmh:a.qmm,m(g(e.name)?a.qmmh:a.qmm,[this.q8,e.w,this.qs,e.s,this.zero,t,this.uni([d,e.rows,e.cols,e.rows,0,0,0])]),[f/64,e.rows/64,1]]),v=(e,t,n)=>p.push([a.ln,m(a.ln,[this.x,this.h,n,this.q8,this.qs,n,this.uni([G(e),t,0,o,0,o,0])]),[Math.ceil(d/4),1,1]]);if(v(0,0,e.norms.nFF1),_(e.ff1Up,this.big),h(this.big,s,1),_(e.ff1Down,this.h),v(.5,0,e.norms.nAtt),_(e.qkv,this.big),t.length>this.maxWindows)throw Error(`${t.length} windows in a batch, past ${this.maxWindows}`);let y=new Uint32Array(t.length*4),b=0;for(let e=0;e<t.length;e++)y.set([b,t[e],n[e],Math.ceil(t[e]/16)*16],e*4),b+=t[e];let x=i.createBuffer({size:y.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});i.queue.writeBuffer(x,0,y);let S=Math.max(...t.map(e=>Math.ceil(e/16)*16)),C=Math.max(...t);return p.push([a.attq,m(a.attq,[this.big,e.u,e.v,e.rel,this.c8,this.cs,this.uni([l,0,this.KPmax,c,0,0,0]),x]),[5*S,c,t.length]]),p.push([a.attn,m(a.attn,[this.big,this.c8,this.cs,this.att,this.uni([0,G(1/Math.fround(Math.sqrt(o/c))),this.KPmax,c,0,0,0]),x]),[Math.ceil(C/16),c,t.length]]),h(this.att,o,0),_(e.o,this.h),v(1,0,e.norms.nConv),_(e.pw1,this.big),p.push([a.glu,m(a.glu,[this.big,this.h,this.uni([o,d*o,0])]),[Math.ceil(d*o/256),1,1]]),p.push([a.conv,m(a.conv,[this.h,e.dw,e.db,this.q8,this.qs,this.uni([0,u,0,0]),x]),[C,t.length,1]]),_(e.pw2,this.h),v(1,0,e.norms.nFF2),_(e.ff2Up,this.big),h(this.big,s,1),_(e.ff2Down,this.h),v(.5,2,e.norms.nOut),p}async layers(e,t,n,r){let{device:i,W:a}=this;if(this.failed)throw Error(`the GPU reported an error earlier: ${this.failed}`);if(t>this.cap)throw Error(`a batch of ${t} frames is past the GPU buffers' ${this.cap}`);let o=t*a*4,s,c=this.guard(()=>{i.queue.writeBuffer(this.x,0,this.memory.buffer,e,o);let t=n.join(`,`)+`/`+r.join(`,`);this.cacheKey!==t&&(this.cached=this.L.map((e,t)=>this.record(e,n,r,t)),this.cacheKey=t),s=this.reads.pop()??i.createBuffer({size:this.readBytes,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.submit(this.cached,n.length,e=>e.copyBufferToBuffer(this.x,0,s,0,o))});c.catch(()=>{});try{await s.mapAsync(GPUMapMode.READ,0,o),await c,new Float32Array(this.memory.buffer,e,t*a).set(new Float32Array(s.getMappedRange(0,o))),s.unmap(),this.reads.push(s)}catch(e){throw s.destroy(),e}}};let K=null,q=null,J=[];function Se(e,t){let n=e,r=e=>{let t=[];do{let n=e&127;e>>>=7,e&&(n|=128),t.push(n)}while(e);return t},i=8,a=()=>{let e=0,t=0,r;do r=n[i++],e|=(r&127)<<t,t+=7;while(r&128);return e>>>0};for(;i<n.length;){let e=i,o=n[i++],s=a(),c=i+s;if(o===5){a();let o=n[i++],s=a();if(!!(o&2)===t)return n;let l=t?[1,3,...r(s),...r(65535)]:[1,0,...r(s)],u=[5,...r(l.length),...l],d=new Uint8Array(e+u.length+(n.length-c));return d.set(n.subarray(0,e)),d.set(u,e),d.set(n.subarray(c),e+u.length),d}i=c}throw new A(`internal`,`the core has no memory section`)}async function Ce(e,{stop:t=new N,stallSeconds:n=30}={}){if(t.reason)throw t.reason;let r=0,i=null,a=null,o,s=new AbortController,c=new Promise((e,t)=>{o=t});c.catch(()=>{});let l=e=>{a||(a=e,s.abort(),o(e))},u=t.on(l);t.reason&&l(t.reason);let d=()=>{clearTimeout(i),Number.isFinite(n)&&(i=setTimeout(()=>l(new A(`network`,`fetching ${e} stalled at ${r} bytes for ${n}s`)),n*1e3))},f=e=>Promise.race([e,c]),p=null;try{d();let t;try{t=await f(fetch(e,{signal:s.signal}))}catch(t){throw a??new A(`network`,`fetching ${e} failed: ${t.message??t}`)}if(!t.ok)throw new A(`network`,`fetching ${e}: HTTP ${t.status}`);if(!t.body)return new Uint8Array(await f(t.arrayBuffer()));let n=[];for(p=t.body.getReader();;){let{done:e,value:t}=await f(p.read());if(a)throw a;if(e)break;d(),n.push(t),r+=t.length}p=null;let i=new Uint8Array(r),o=0;for(let e of n)i.set(e,o),o+=e.length;return i}catch(e){throw a??e}finally{if(clearTimeout(i),u(),p)try{await p.cancel()}catch{}}}let Y=null,X=null;function we(){K&&X&&(typeof X.apiKey==`string`&&K.exports.configure?.(X.apiKey),K.exports.configureDeviceIdSecret?.(X.deviceIdSecret??null))}async function Te({apiKey:e,deviceIdSecret:t}){return X={apiKey:e,deviceIdSecret:t},we(),!0}async function Ee(){return K?await K.exports.flushLicenses?.()??!0:!0}async function De({build:e=`auto`,threads:t=0,gpu:n=!1,mel:r,split:i,gpuSlots:a,cpuThreads:o,gpuSub:s,fma:c,lowMemory:l,memoryMB:u=0,assetsUrl:d,diagnose:f,host:p}){d&&(Z=new URL(`builds/`,d)),p&&Oe(p),r&&(globalThis.__antMel=r),a&&(globalThis.__antGpuSlots=a),globalThis.__antDeferPack=(!!n||!!l)&&!i,globalThis.__antLowMemory=!!l,i&&(globalThis.__antSplit=+i||3,globalThis.__antYield=()=>new Promise(e=>setTimeout(e,0)));let m=O();if(!m.wasm||!m.simd128)throw new A(`unsupported`,`this browser has no WebAssembly SIMD, which the Ant Kernels need (Chrome 91, Safari 16.4, Firefox 114 or later)`);if(e===`auto`&&(e=m.relaxedSimd?`relaxed`:`simd128`),e===`relaxed`&&!m.relaxedSimd)throw new A(`unsupported`,`this browser has no relaxed SIMD; use build "simd128" or "auto"`);m.sharedMemory||(t=1);let h=Math.max(1,Math.min(24,t|0||1));return ke(m,u),Y={build:e,threads:h,features:m,gpu:n,mel:r,split:i,gpuSlots:a,cpuThreads:o,gpuSub:s,fma:c,lowMemory:l,diagnose:f,host:p},{build:e,threads:h,lowMemory:!!l,gpu:!1,gpuAsked:n,gpuReason:n?`the WebGPU encoder starts once Voz loads`:null,features:m}}function Oe({appId:e,licenseEndpoint:t,store:n}){e&&(globalThis.__dalAppId=e),t&&(globalThis.__dalLicenseEndpoint=t);let r=new Map(Object.entries(n??{}));globalThis.__dalUsageStore={getItem:e=>r.get(e)??null,setItem:(e,t)=>{r.set(e,String(t)),self.postMessage({store:[e,String(t)]})}}}function ke(e,t){if(t>0){if(e.deviceMemoryGB!=null&&e.deviceMemoryGB*1024<t*2)throw new A(`memory`,`this model needs ${t}MB and the device has ${e.deviceMemoryGB}GB; use a device with more memory`);try{new WebAssembly.Memory({initial:Math.ceil(t*16),maximum:Math.ceil(t*16)})}catch{throw new A(`memory`,`this browser would not give the runtime ${t}MB of memory; close other tabs, or use a device with more memory`)}}}let Ae=self.location.href,Z=new URL(
/* webpackIgnore: true */
/* turbopackIgnore: true */
`../builds/`,Ae),je=e=>import(
/* webpackIgnore: true */
/* @vite-ignore */
/* turbopackIgnore: true */
e);async function Me(e,t,{stop:n=new N,stallSeconds:r=30}={}){if(n.reason)throw n.reason;let i=null,a=null,o,s=new Promise((e,t)=>{o=t});s.catch(()=>{});let c=e=>{a||(a=e,o(e))},l=n.on(c);n.reason&&c(n.reason),Number.isFinite(r)&&(i=setTimeout(()=>c(new A(`network`,`fetching ${t} stalled for ${r}s`)),r*1e3));try{return await Promise.race([e,s])}catch(e){throw a??e}finally{clearTimeout(i),l()}}async function Ne(e){let t=new URL(`cores.js`,Z).href;try{return(await Me(je(t),t,e)).default}catch(e){throw e instanceof A?e:new A(`network`,`ant-web's cores aren't served at ${Z.href}; if a bundler moved this package's files, serve the package's directory and pass its URL as assetsUrl`)}}async function Pe(e,t){let{build:n,threads:r}=Y,i=await Ne(t);if(!i[n]?.includes(e)){let t=Object.keys(i).filter(t=>t!==n&&i[t].includes(e));throw new A(`unsupported`,`this package's ${n} build has no ${e} core`+(t.length?`; the ${t.join(` and `)} build has one, for browsers that run it`:``))}let a=new URL(`${n}/`,Z),o=performance.now(),s=new URL(`${e}.js`,a).href,[{instantiate:c},l]=await Promise.all([Me(je(s),s,t),Ce(new URL(`${e}.wasm`,a),t)]),u=performance.now(),d;try{d=await WebAssembly.compile(Se(l,r>1))}catch(e){throw new A(`unsupported`,`the ${n} core does not compile here: ${e.message}`)}let f=performance.now(),m=new p([`ant`],[],[new g(new y([])),S.lineBuffered(e=>J.push(e)),S.lineBuffered(e=>J.push(e)),new v(`/`,/* @__PURE__ */ new Map)],{debug:!1});m.setInstance=e=>{m.inst=e};let h=w(r),_=()=>{throw new A(`internal`,`the core asked for a JS model host`)},b;try{b=await c({module:d,wasi:m,getImports:()=>({}),addToCoreImports:e=>{e.antpar=h.imports;for(let t of Object.keys(e.JSHost??{}))e.JSHost[t]=_}})}catch(e){throw new A(`memory`,`the core could not start: ${e.message}`)}let x=b.instance.exports.memory;if(r>1)try{let e=await WebAssembly.compile(await Ce(new URL(`antpar.wasm`,a),t));await h.start(x,e,()=>new Worker(new URL(
/* @vite-ignore */
new URL(`antpar-worker-CSi6x0bE.js`,self.location.href).href,``+self.location.href)))}catch(e){throw h.stop(),e}return h.warning&&(J.push(h.warning),Y.threads=1,Y.warning=h.warning),h.kernel&&Y.diagnose&&self.postMessage({id:0,diag:{buffer:x.buffer,job:h.kernel.exports.ant_par_job(),where:h.kernel.exports.ant_par_where(),calls:h.calls.buffer,threads:r}}),K={exports:b.exports,memory:x,par:h,name:e},we(),{fetch:(u-o)/1e3,compile:(f-u)/1e3,start:(performance.now()-f)/1e3}}async function Fe(e,t){if(!Y)throw new A(`state`,`init the runtime first`);if(K)throw new A(`state`,`this runtime holds ${q} already; load each model into its own runtime`);try{return await Le(e,t)}catch(e){throw Ie(),e}}function Ie(){K?.par.stop(),K=null,q=null,delete globalThis.__antGpu,delete globalThis.__antCpu}async function Le({name:e,baseUrl:t,customBase:n=!1,variant:r=null,batch:i=1,lanes:a=1,cache:o=!0,memoryMB:s=0,hfToken:c,hfRepoSuffix:l,gpuChoice:u,stallSeconds:d=30,fetchSeconds:f=1800},p){for(let[e,t]of[[`batch`,i],[`lanes`,a]])if(!Number.isInteger(t)||t<1||t>8)throw new A(`options`,`${e} takes 1-8 windows, not ${t}`);for(let[e,t]of[[`stallSeconds`,d],[`fetchSeconds`,f]])if(typeof t!=`number`||!(t>0)||t!==1/0&&t*1e3>2**31-1)throw new A(`options`,`${e} takes seconds above 0 (Infinity for no limit), not ${t}`);let m=R[e];if(!m)throw new A(`unknown-model`,`no model "${e}" in this runtime (it knows ${Object.keys(R).join(`, `)})`);let h=r?m.variants?.[r]:m.files;if(!h)throw new A(`options`,`${e} has no variant "${r}"`);ke(Y.features,s);let g=Object.entries(h),_=g.reduce((e,[,t])=>e+t.size,0),v=/* @__PURE__ */ new Map,y={},b=(e,t)=>{v.set(e,t),p({kind:`download`,loaded:[...v.values()].reduce((e,t)=>e+t,0),total:_})},x=new N,S=f===1/0?null:setTimeout(()=>x.stop(new A(`network`,`fetching ${e}'s files took over ${f}s (${[...v.values()].reduce((e,t)=>e+t,0)} of ${_} bytes)`)),f*1e3),C={},w=[],T,E,D;try{T=await Pe(m.core,{stop:x,stallSeconds:d}),E=performance.now();let e={cache:o,hfToken:c,stop:x,stallSeconds:d};D=await Promise.allSettled(g.map(async([t,n])=>{try{await ee(t,n,e)}catch(e){throw x.stop(e),e}}))}finally{clearTimeout(S)}let O=D.find(e=>e.status===`rejected`);if(O)throw x.reason??O.reason;async function ee(e,r,i){let a=typeof l==`string`?l:typeof globalThis.__dalHfRepoSuffix==`string`?globalThis.__dalHfRepoSuffix:``,o=!n&&r.repo&&r.revision?`https://huggingface.co/${r.repo}${a}/resolve/${r.revision}/`:t,s=new URL(e,o).href;if(e.endsWith(`.antk`)){let t=0;try{t=K.exports.antAlloc(r.size)}catch{}if(!t)throw new A(`memory`,`no room for ${e} (${r.size>>20}MB) in the runtime's memory`);y[e]=await te(s,r,(e,n)=>new Uint8Array(K.memory.buffer,t+n,e.length).set(e),t=>b(e,t),i);let n=oe(new Uint8Array(K.memory.buffer,t,Math.min(r.size,65536)).slice());if(!n)throw new A(`format`,`${e} is not an Ant Kernels file`);let a=r.family??m.family;if(n.familyName!==a)throw new A(`format`,`${e} holds a ${n.familyName??`family `+n.family} model, not ${a}`);if(!F.includes(n.version)){let t=`this runtime reads versions ${F[0]}-${F.at(-1)}`;throw n.version>F.at(-1)?new A(`newer`,`${e} is version ${n.version}; ${t}. Update the package.`):new A(`format`,`${e} is version ${n.version}; ${t}. Serve the model files this package pins.`)}w.push({file:e,at:t,size:r.size,header:n})}else{let t=new Uint8Array(r.size);y[e]=await te(s,r,(e,n)=>t.set(e,n),t=>b(e,t),i),C[e]=t}}let k=performance.now();try{if(m.kind===`voz`){let e=w[0];K.exports.loadAnt(C[`meta.web.json`],C[`vocab.json`],C[`embedding.f16`],e.at,e.size,i,a)}else{for(let e of w)K.exports.antRegister(e.file,e.at,e.size);if(K.handle=r?K.exports.createSelfHostedVariant(r,C):K.exports.createSelfHosted(C),!K.handle)throw Error(`the core made no model`)}}catch(t){throw t instanceof RangeError||/memory/i.test(String(t?.message))?new A(`memory`,`the device ran out of memory loading ${e}: ${t.message??t}`):new A(`format`,`the model did not load: ${t.message??t}`)}q=e;let j={gpu:!1,gpuReason:Y.gpu?null:void 0},M=Y.gpu===!0&&u?u:null;if(M&&!M.useGpu)j={gpu:!1,gpuReason:`${M.reason} (this page's first Voz load chose the CPU kernels)`,gpuMode:`cpu`,...M.adapter?{gpuAdapter:M.adapter}:{},...M.probe?{gpuProbe:{...M.probe,pinned:!0}}:{}};else if(Y.gpu&&m.kind===`voz`){let e=null;try{let t=await be(K.exports,K.memory,{maxFrames:Math.max(1,i)*188,windows:Math.max(1,i),product:Y.gpu===`f16`||Y.gpu?.mix?void 0:`qmmf`,mix:Y.gpu?.mix,exact:Y.gpu?.exact,fma:Y.fma,software:Y.gpu===`force`});if(t.encoder){let n=e=t.encoder;globalThis.__antGpu={layers:(e,t,r,i)=>n.layers(e,t,[...r],[...i])},n.sub&&Y.gpuSub!==!1&&(globalThis.__antGpu.encodeMel=(e,t,r,i)=>n.encodeMel([...e],[...t],[...r],i).then(e=>e.length));let r=n.product===`qmmh`?`qmmh`:n.exact===`qmmf`?`qmmf`:n.exact===`qmm`?`qmm`:`qmmx`;if(j={gpu:!0,gpuReason:null,gpuAdapter:n.adapter,gpuProduct:r,gpuExactTimes:n.exactTimes,gpuF16:n.f16Refused?`refused, cosine ${n.f16Cosine?.toFixed(4)}`:n.f16Cosine,gpuSub:!!globalThis.__antGpu.encodeMel,softFma:n.softFma},K.exports.antPackTransient?.(!0),j.gpuMode=`gpu`,j.gpuReason=Y.gpu===`force`?`gpu: "force" keeps the GPU`:null,Y.gpu!==`force`&&!n.sub)throw Error(`the GPU encoder can't run the subsampler, so the probe can't check its output`);if(Y.gpu!==`force`){let e=M?.probe?{...M.probe,pinned:!0}:await He(n,Math.max(1,i));j.gpuProbe=e,j.gpuMode=e.mode,j.gpuReason=e.useGpu?`${e.mode===`split`?`the GPU and the CPU kernels both encode`:`the GPU encodes`}: a window took ${e.gpuMs}ms on the GPU and ${e.cpuMs}ms on the CPU kernels${e.exact?`, with the same output bit for bit`:`, on the f16 product`}${e.pinned?` (this page's first Voz load chose it)`:``}`:null,e.mode===`split`&&!Y.split&&(globalThis.__antSplit=3,globalThis.__antYield=()=>new Promise(e=>setTimeout(e,0)),Y.gpuSlots||(globalThis.__antGpuSlots=1),j.split=!0),e.useGpu||(delete globalThis.__antGpu,n.device.destroy?.(),j={gpu:!1,gpuMode:`cpu`,gpuReason:e.lost?`the GPU was lost during a run on this device (${e.lost}); it is tried again a day later`:e.exact===!1?`the GPU's encoder output differs from the CPU kernels' on this device (${e.differ} of ${e.values} values in a window); gpu: "force" runs it anyway`:`the CPU kernels are faster on this device (a window: GPU ${e.gpuMs}ms, CPU ${e.cpuMs}ms)`,gpuAdapter:n.adapter,gpuProbe:e})}}else j={gpu:!1,gpuMode:`cpu`,gpuReason:M?`the GPU this page's first Voz load chose is gone (${t.reason})`:t.reason}}catch(t){delete globalThis.__antGpu,e?.device.destroy?.(),K.exports.antGpuRelease?.(),j={gpu:!1,gpuMode:`cpu`,gpuReason:`the GPU encoder did not start: ${t.message??t}`,...e?{gpuAdapter:e.adapter}:{}}}}if(j.gpu||(Y.lowMemory?K.exports.antPackTransient?.(!0):K.exports.antPackNow?.()),j.gpu&&Y.split&&Y.cpuThreads>0)try{await Ue({name:e,baseUrl:t,cache:o,hfToken:c,stallSeconds:d,fetchSeconds:f}),j.cpuHelper=Y.cpuThreads}catch(e){j.cpuHelper=`no helper: ${e.message??e}`,delete globalThis.__antCpu}return o&&!n&&await ie(R,e,r,h),{...j,build:Y.build,threads:Y.threads,...Y.warning?{warning:Y.warning}:{},lowMemory:!!Y.lowMemory,sources:y,family:w[0].header.familyName,version:w[0].header.version,timing:{...T,files:(k-E)/1e3,load:(performance.now()-k)/1e3},memoryMB:K.memory.buffer.byteLength/1048576}}let Q=null,Re=!1,ze=`ant-gpu-probe.json`;async function Be(){try{let e=await navigator.storage.getDirectory();return JSON.parse(await(await(await e.getFileHandle(ze)).getFile()).text())}catch{return{}}}async function Ve(e){if(Q)try{let t=await Be();t[Q]=e;let n=await(await(await navigator.storage.getDirectory()).getFileHandle(ze,{create:!0})).createWritable();await n.write(JSON.stringify(t)),await n.close()}catch{}}async function He(e,t){let n=Q=[`v3`,e.adapter,navigator.userAgent,Y.build,Y.threads,t,Y.fma??``].join(`|`),r=(await Be())[n];if(r?.mode&&(!r.lost||Date.now()-r.at<864e5))return{...r,cached:!0};let i=1500;K.probeIn||(K.probeIn=K.exports.antAlloc(i*128*4),K.probeOut=K.exports.antAlloc(t*188*640*4*2));let a=new Float32Array(K.memory.buffer,K.probeIn,i*128),o=12345;for(let e=0;e<a.length;e++)o=o*0x41c64e6d+12345>>>0,a[e]=o/4294967296*2-1;let s=Array(t).fill(K.probeIn),c=Array(t).fill(i),l=Array(t).fill(188);await e.encodeMel(s,c,l,K.probeOut);let u=performance.now(),d=await e.encodeMel(s,c,l,K.probeOut),f=Math.round((performance.now()-u)/t),p=(e,t)=>new Uint32Array(K.memory.buffer,K.probeOut,e*t).slice(),m=e.sub?.outW??640,h=p(d?.[0]??0,m);K.exports.antEncodeWindow(K.probeIn,i,188,K.probeOut),u=performance.now();let[g,_]=String(K.exports.antEncodeWindow(K.probeIn,i,188,K.probeOut)).split(` `).map(Number),v=Math.round(performance.now()-u),y=null,b=0,x=0;if(e.product!==`qmmh`){let e=p(g,_);if(x=e.length,_!==m||h.length!==e.length)b=x;else for(let t=0;t<x;t++)h[t]!==e[t]&&b++;y=b===0}let S=y===!1?`cpu`:f<v*.5?`gpu`:f<v*3?`split`:`cpu`,C={gpuMs:f,cpuMs:v,mode:S,useGpu:S!==`cpu`,exact:y,...y===!1?{differ:b,values:x}:{}};return await Ve(C),C}async function Ue({name:e,baseUrl:t,cache:n,hfToken:r,stallSeconds:i,fetchSeconds:a}){let o=new Worker(new URL(Ae),{type:`module`}),s=/* @__PURE__ */ new Map,c=0,l=null,u={encode:async(e,t,n,r)=>{let i=new Float32Array(K.memory.buffer,e,t*128).slice(),a=await f(`encodeWindow`,{feats:i,n:t,keys:n},[i.buffer]);return new Float32Array(K.memory.buffer,r,a.data.length).set(a.data),a.frames}},d=e=>{if(!l){l=Error(e),o.terminate(),globalThis.__antCpu===u&&delete globalThis.__antCpu,globalThis.__antCpuLost=e;for(let e of s.values())e.reject(l);s.clear()}};o.onerror=e=>d(`the CPU helper stopped: ${e.message??`unknown error`}`),o.onmessage=e=>{if(e.data?.fatal)return d(`the CPU helper failed: ${e.data.fatal}`);let{id:t,result:n,error:r}=e.data??{},i=s.get(t);i&&(n!==void 0||r)&&(s.delete(t),r?i.reject(Error(r.message)):i.resolve(n))};let f=(e,t,n=[])=>l?Promise.reject(l):new Promise((r,i)=>{let a=++c;s.set(a,{resolve:r,reject:i}),o.postMessage({id:a,op:e,args:t},n)});try{await f(`init`,{build:Y.build,threads:Y.cpuThreads,host:Y.host}),await f(`loadModel`,{name:e,baseUrl:t,batch:1,lanes:1,cache:n,hfToken:r,stallSeconds:i,fetchSeconds:a})}catch(e){throw d(`the CPU helper did not start: ${e.message??e}`),delete globalThis.__antCpuLost,e}globalThis.__antCpu=u}async function We({feats:e,n:t,keys:n}){if(!K)throw new A(`state`,`load a model first`);K.encIn||(K.encIn=K.exports.antAlloc(770048),K.encOut=K.exports.antAlloc(481280)),new Float32Array(K.memory.buffer,K.encIn,e.length).set(e);let r=K.exports.antEncodeWindow(K.encIn,t,n,K.encOut);if(!r)throw new A(`internal`,`the helper refused a window of ${t} mel frames`);let[i,a]=r.split(` `).map(Number);if(i*a>120320)throw new A(`internal`,`the helper made ${i}x${a}, past its buffer`);return{frames:i,data:new Float32Array(K.memory.buffer,K.encOut,i*a).slice()}}async function Ge({input:e,options:t,deviceId:n=null}){if(!K?.handle)throw new A(`state`,`load a model first`);let r=performance.now(),i;try{i=await K.exports.run(K.handle,e,t??null,null,n)}catch(e){throw new A(`internal`,`${q} failed: ${e.message??e}`)}return{bytes:i,seconds:(performance.now()-r)/1e3,memoryMB:K.memory.buffer.byteLength/1048576}}async function Ke({samples:e,stream:t,deviceId:n=null},r){if(q!==`voz`)throw new A(`state`,`load Voz first`);let i=performance.now(),a=K.exports.antTimes?.().split(` `).map(Number),o=e=>r({kind:`transcribe`,fraction:e}),s,c=e?.length??0;try{s=t?await K.exports.transcribeStream(t.seconds,t.totalSamples??0,e=>r({kind:`pull`,count:e}).then(e=>(c+=e.length,e)),o,n):await K.exports.transcribe(e,o,n)}catch(e){throw new A(`internal`,`transcription failed: ${e.message??e}`)}let l=(performance.now()-i)/1e3,u=globalThis.__antGpuLost,d=globalThis.__antCpuLost;return u&&!Re&&(Re=!0,await Ve({mode:`cpu`,useGpu:!1,lost:u,at:Date.now()})),{gpuLost:u,...d?{cpuHelperLost:d}:{},text:s.text,words:s.words.map(e=>({text:e.text,start:e.start,end:e.end})),duration:c/16e3,processingTime:l,memoryMB:K.memory.buffer.byteLength/1048576,trace:K.exports.antTrace?.(),stages:a&&(()=>{let e=K.exports.antTimes().split(` `).map(Number);return{mel:e[0]-a[0],encoder:e[1]-a[1],decode:e[2]-a[2],gpu:e[5]-a[5],windows:e[3]-a[3],cpuWindows:(e[6]??0)-(a[6]??0)}})()}}let qe={init:De,configure:Te,flushLicenses:Ee,loadModel:Fe,transcribe:Ke,run:Ge,encodeWindow:We,features:async()=>O(),log:async()=>J.splice(0)};self.addEventListener(`unhandledrejection`,e=>{let t=e.reason;self.postMessage({id:0,fatal:`${t?.name??`Error`}: ${t?.message??t}${t?.stack?`\n${t.stack}`:``}`})});let Je=Promise.resolve(),Ye=0,$=/* @__PURE__ */ new Map;self.onmessage=e=>{if(e.data.stop){Ie(),self.postMessage({stopped:!0});return}if(e.data.pulled){let t=$.get(e.data.pulled);$.delete(e.data.pulled),e.data.error?t?.reject(new A(`input`,e.data.error)):t?.resolve(e.data.samples??/* @__PURE__ */ new Float32Array);return}let{id:t,op:n,args:r}=e.data;n===`where`?self.postMessage({id:t,result:{core:K?.exports.antWhere?.()??null,log:J.slice(-20)}}):Je=Je.then(async()=>{try{if(!qe[n])throw new A(`internal`,`no op ${n}`);let e=await qe[n](r??{},e=>{if(e.kind!==`pull`){self.postMessage({id:t,progress:e});return}let n=++Ye;return new Promise((r,i)=>{$.set(n,{resolve:r,reject:i}),self.postMessage({id:t,pull:n,count:e.count})})});self.postMessage({id:t,result:e})}catch(e){let n=A.from(e);self.postMessage({id:t,error:{code:n.code,message:n.message}})}})}})();